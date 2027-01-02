#!/usr/bin/env python3
"""Decides which steps a piece of work deserves, remembers taste, notices repeats. Knows no profession: areas/<group>.json does.

  craft.py plan <area> --level 1..4 --project P [--for me|client] [--change new|restyle|fix] [--subject S] [--idea] [--left PERCENT]
  craft.py taste add <area> --who me|<client> (--yes|--no) --project P "<what and why>"      taste show <area> --who me|<client>
  craft.py work check <area> --project P --traits file.json [--save] [--picture file]         traits: {"palette": ["#112233"], "fonts": ["Inter"], ...}
  craft.py areas

Settings are read from areas/ beside this file, or from --areas <folder> (before the command), or TASKOUTFIT_AREAS. Unknown fields are ignored.
Level: 1 small, 2 wrong is costly, 3 a whole thing, 4 costly and large. It comes from whoever gave the task; nothing chooses it a second time here.
Data stays on this computer, in the taskoutfit folder of the Claude settings (or TASKOUTFIT_HOME). Python 3.9+, no packages, no network, no model.
"""
import argparse, datetime, json, os, re, shlex, shutil, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
try:  # the folder the rest of taskoutfit uses
    sys.path.insert(0, str(HERE.parent / "scripts"))
    import home
    USUAL = home.HOME
except ImportError:  # no scripts beside it: the same rule as in scripts/home.py
    home, USUAL, ALONE = None, Path(os.environ.get("CLAUDE_CONFIG_DIR") or "~/.claude").expanduser() / "taskoutfit", Path("~/.taskoutfit/data").expanduser()
    if not os.environ.get("CLAUDE_CONFIG_DIR") and not (USUAL / "setup.json").exists() and ((ALONE / "setup.json").exists() or not USUAL.parent.is_dir()):
        USUAL = ALONE
finally:
    sys.path.pop(0)
HOME = Path(os.environ.get("TASKOUTFIT_HOME") or USUAL).expanduser()
HISTORY = Path(os.environ.get("TASKOUTFIT_HISTORY") or HOME / "history.jsonl").expanduser()
AREAS = [Path(os.environ.get("TASKOUTFIT_AREAS") or HERE / "areas").expanduser()]
LOW = 20  # percent of the limit left: below it only the main steps stay
norm = lambda s: " ".join(str(s).split()).casefold()


def rows(f):
    out = []
    if f.exists():
        for x in f.read_text("utf-8").splitlines():
            try:
                r = json.loads(x)
                if isinstance(r, dict):
                    out.append(r)
            except ValueError:
                pass  # a damaged line must not stop the work
    return out


def add(f, r):
    f.parent.mkdir(parents=True, exist_ok=True)
    broken = f.exists() and f.stat().st_size and not f.read_bytes().endswith(b"\n")
    with f.open("a", encoding="utf-8") as h:
        h.write(("\n" if broken else "") + json.dumps({"date": datetime.date.today().isoformat(), **r}, ensure_ascii=False) + "\n")


def area(name):
    """One file holds a group of professions: {name: setting}."""
    every = {n: a for f in sorted(AREAS[0].glob("*.json")) for n, a in json.loads(f.read_text("utf-8")).items()}
    if norm(name) not in every:
        sys.exit(f'no setting for "{name}"; there are: ' + ", ".join(sorted(every)))
    return every[norm(name)]


# ---- taste ----
def taste(a, who):
    return [r for r in rows(HOME / "taste.jsonl") if norm(r.get("area", "")) == norm(a) and norm(r.get("who", "")) == norm(who)]


def show_taste(a, who):
    got = taste(a, who)
    return [("  liked: " if r.get("yes") else "  refused: ") + f'{r.get("what", "")} ({r.get("project", "")}, {r["date"]})' for r in got[-12:]]


# ---- repeats ----
def rgb(h):
    return [int(h[i:i + 2], 16) for i in (1, 3, 5)]


def alike(a, b):
    """0..1 for two values of one trait: colours by distance, numbers by correlation, words by shared words."""
    if not a or not b:
        return None
    a, b = ([x] if isinstance(x, (str, int, float)) else list(x) for x in (a, b))
    if all(re.fullmatch(r"#[0-9a-fA-F]{6}", str(x)) for x in a + b):
        near = lambda x, ys: max(0.0, 1 - min(sum((p - q) ** 2 for p, q in zip(rgb(x), rgb(y))) ** 0.5 for y in ys) / 90)
        return (sum(near(x, b) for x in a) / len(a) + sum(near(y, a) for y in b) / len(b)) / 2
    if all(isinstance(x, (int, float)) for x in a + b):
        if len(a) != len(b):
            return 0.0
        ma, mb = sum(a) / len(a), sum(b) / len(b)
        top = sum((x - ma) * (y - mb) for x, y in zip(a, b))
        low = (sum((x - ma) ** 2 for x in a) * sum((y - mb) ** 2 for y in b)) ** 0.5
        return max(0.0, top / low) if low else float(a == b)
    words = lambda v: {w[:6] for x in v for w in re.findall(r"\w{3,}", norm(x))}
    x, y = words(a), words(b)
    return len(x & y) / len(x | y) if x and y else None


SAME = {"palette": .6, "layout": .75}  # everything else: half of the words


def work(o):
    spec, mine, f = area(o.area), json.loads(Path(o.traits).read_text("utf-8")), HOME / "works.jsonl"
    keys = spec.get("unlike", [])
    if not keys:
        print("repeats are not a fault in this area"); return
    bad, seen, twice = [], {}, {}
    for r in rows(f):
        if norm(r.get("area", "")) == norm(o.area) and norm(r.get("project", "")) != norm(o.project):
            seen[norm(r["project"])] = r
    for r in list(seen.values())[-20:]:
        got = {k: alike(mine.get(k), r.get("traits", {}).get(k)) for k in keys}
        same = [k for k, v in got.items() if v is not None and v >= SAME.get(k, .5)]
        for k in spec.get("never_twice", []):
            if k in same:
                twice.setdefault(k, r["project"])
        if len(same) >= 2:
            bad.append((len(same), r, same))
    bad.sort(key=lambda x: -x[0])
    for n, r, same in bad[:3]:
        print(f'{"TOO CLOSE" if n >= 3 else "partly alike"} to "{r["project"]}": same {", ".join(same)}' + (f'; look: {r["picture"]}' if r.get("picture") else ""))
    for k, name in twice.items():
        print(f'CHANGE {k}: already used in "{name}", even if the rest is different')
    if not bad and not twice:
        print(f"no repeats among {len(seen)} earlier works")
    elif bad and bad[0][0] >= 3:
        print(f"change until fewer than 3 of {len(keys)} are the same: start with the idea and the layout, not with the shade")
    if o.save:
        pic = ""
        if o.picture and Path(o.picture).exists():
            (HOME / "works").mkdir(parents=True, exist_ok=True)
            pic = str(shutil.copy(o.picture, HOME / "works" / (re.sub(r"\W+", "-", norm(o.project)) + Path(o.picture).suffix)))
        add(f, {"area": norm(o.area), "project": " ".join(o.project.split()), "traits": {k: mine.get(k) for k in keys}, "picture": pic})
        print("saved")


# ---- which steps ----
def plan(o):
    spec, who = area(o.area), {"me": "me", "client": o.project}.get(o.who)
    fill = {"here": HERE, "subject": o.subject or "best", "project": o.project, "folder": "<new empty temporary folder, outside the project>", "result": "<result>"}
    put = lambda t, quote=False: re.sub(r"\{(\w+)\}", lambda m: (str(fill.get(m[1], m[0]))), t)
    facts = {o.change, o.who, *(["idea"] if o.idea else [])}
    cached = put(spec.get("cached", "")).replace("~", str(Path.home()), 1).replace("$HOME_DATA", str(HOME))
    if cached and Path(cached).exists() and time.time() - Path(cached).stat().st_mtime < 8 * 86400:
        facts.add("cached")
    low, on, off = o.left is not None and o.left < LOW, [], []
    if not o.who and o.change != "fix" and (spec.get("unlike") or "taste" in spec["steps"]):
        print("FOR WHOM is unknown. Ask one short question first: is this for yourself or for a client? The request says it: do not ask. Nobody can answer: treat it as a client's.")
    for name, s in spec["steps"].items():
        need, first = set(s.get("when", [])), s.get("from_level", 1)
        free = s.get("cost", "model") == "free"
        if "cached" in facts and s.get("from_level_cached"):
            first = s["from_level_cached"]
        why = ("starts at level %d" % first if o.level < first else "only for: " + ", ".join(sorted(need - facts)) if need - facts
               else f"{o.left}% of the limit is left" if low and not free and not s.get("keep_when_low") else "")
        (off if why else on).append((name, s, why))
    if who and any(n == "taste" for n, _, _ in on):
        t = show_taste(o.area, who)
        if t:
            print("TASTE of " + ("the person" if who == "me" else who) + " (wins over general rules; the latest word wins):\n" + "\n".join(t))
    if spec.get("unlike") and o.change != "fix":
        h = [r for r in rows(HISTORY) if norm(r.get("area", "")) == norm(o.area)]
        own, other = [r for r in h if norm(r.get("project", "")) == norm(o.project)], [r for r in h if norm(r.get("project", "")) != norm(o.project)]
        if own:
            print("THIS PROJECT already has a look, keep it: " + str(own[-1].get("direction")))
        if other:
            print("ALREADY USED by others, do not repeat:\n" + "\n".join(f'  {r.get("project")}: {r.get("direction")}' for r in other[-10:][::-1]))
    if o.subject and o.level > 1 and home and home.has("news"):  # the weekly search keeps ready only what is really used
        try:
            add(HOME / "samples/used.jsonl", {"area": norm(o.area), "subject": norm(o.subject)})
        except OSError:
            pass  # inside a sandbox: only the weekly renewal loses a hint, the plan must come out
    full = o.level >= 3 and not low
    for k, title in (("short" if not full else "deep", "FULL CYCLE fits" if full else "SHORT CHECK is enough"),):
        if spec.get(k):
            print(f"{title} when: {spec[k]}. Otherwise say so and take the other way.")
    print("DO, in this order (silently: never retell this plan to the person):")
    for i, (n, s, _) in enumerate([x for x in on if x[0] != "taste"], 1):
        print(f"{i}. {n}: {put(s['do'])}" + (f"\n   {put(s['run'])}" if s.get("run") else "")
              + (f"\n   ONLY IF {put(s['if'])}" if s.get("if") else "") + (f"\n   STOP HERE until: {put(s['hold'])}. Not met: do none of the steps after it, say what is missing" if s.get("hold") else ""))
    if spec.get("errors"):
        print("USUAL MISTAKES: " + "; ".join(spec["errors"]))
    if full and spec.get("examples"):
        print("WORKED EXAMPLES, open now: " + put(spec["examples"]))
    print("ACCEPTED when: " + "; ".join(spec["accept"]))
    print("COMPARED WITH: " + spec["against"])
    print(f"ROUNDS of corrections: at most {0 if low and o.level < 4 else spec.get('rounds', {}).get(str(o.level), 1)}. Stop earlier: {spec.get('stop', 'nothing important is left')}")
    print("HONESTY: a step you did not carry out is not called checked; name it. The person's idea stays the first version: mend its weak place, do not pass judgement on it.")
    if off:
        print("SKIPPED: " + "; ".join(f"{n} ({w})" for n, _, w in off))
    if low:
        print("Tell the person in one line: little of the limit is left, so only the main steps were done.")


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--areas", help="folder with settings of areas")
    s = p.add_subparsers(dest="cmd", required=True)
    a = s.add_parser("plan"); a.add_argument("area"); a.add_argument("--level", type=int, choices=(1, 2, 3, 4), required=True); a.add_argument("--project", required=True)
    a.add_argument("--for", dest="who", choices=("me", "client")); a.add_argument("--change", choices=("new", "restyle", "fix"), default="new")
    a.add_argument("--subject", default=""); a.add_argument("--idea", action="store_true"); a.add_argument("--left", type=float)
    t = s.add_parser("taste"); t.add_argument("do", choices=("add", "show")); t.add_argument("area"); t.add_argument("what", nargs="*"); t.add_argument("--who", required=True)
    g = t.add_mutually_exclusive_group(); g.add_argument("--yes", action="store_true"); g.add_argument("--no", action="store_true"); t.add_argument("--project", default="")
    w = s.add_parser("work"); w.add_argument("do", choices=("check",)); w.add_argument("area"); w.add_argument("--project", required=True); w.add_argument("--traits", required=True)
    w.add_argument("--save", action="store_true"); w.add_argument("--picture", default="")
    s.add_parser("areas")
    o = p.parse_args(argv)
    if o.areas:
        AREAS[0] = Path(o.areas).expanduser()
    if o.cmd == "plan":
        plan(o)
    elif o.cmd == "work":
        work(o)
    elif o.cmd == "areas":
        for f in sorted(AREAS[0].glob("*.json")):
            for n, a in json.loads(f.read_text("utf-8")).items():
                print(n + ": against " + a["against"])
    elif o.do == "show":
        print("\n".join(show_taste(o.area, o.who)) or "nothing recorded yet")
    else:
        what = " ".join(" ".join(o.what).split())[:300]
        if not what or o.yes == o.no:
            p.error("say what and why, and --yes or --no")
        add(HOME / "taste.jsonl", {"area": norm(o.area), "who": norm(o.who), "yes": o.yes, "project": o.project, "what": what})
        print("recorded")


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")
    main()
