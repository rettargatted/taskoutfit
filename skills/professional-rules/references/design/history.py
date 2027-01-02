#!/usr/bin/env python3
"""Directions already used, so that two clients do not get the same look, tone or sound.

  history.py add  <area> <project> <direction in 5 to 12 words>
  history.py last <area> [--not <project>] [--only <project>] [-n 12]
  history.py forget <project>

area: design, text, photo, video, music, interior... any single word.
The list stays on this computer: ~/.claude/taskoutfit/history.jsonl, or the file in TASKOUTFIT_HISTORY, or --file <path>.
Python 3.9+, no packages, no network.
"""
import argparse, datetime, json, os, sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[1]))


def place():
    """The folder of the person's data as the rest of taskoutfit sees it."""
    if os.environ.get("TASKOUTFIT_HISTORY"):
        return Path(os.environ["TASKOUTFIT_HISTORY"]).expanduser()
    import craft
    return craft.HOME / "history.jsonl"


def same(a, b):
    return " ".join(a.split()).casefold() == " ".join(b.split()).casefold()


def load(f):
    rows = []
    if f.exists():
        for line in f.read_text("utf-8").splitlines():
            try:
                r = json.loads(line)
                if all(isinstance(r.get(k), str) for k in ("area", "project", "direction", "date")):
                    rows.append(r)
            except (ValueError, AttributeError):
                pass  # a damaged line must not stop the work
    return rows


def line(r):
    return json.dumps(r, ensure_ascii=False) + "\n"


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--file", default=str(place()))
    s = p.add_subparsers(dest="do", required=True)
    a = s.add_parser("add"); a.add_argument("area"); a.add_argument("project"); a.add_argument("direction", nargs="+")
    l = s.add_parser("last"); l.add_argument("area"); l.add_argument("--not", dest="skip", default=""); l.add_argument("--only", default=""); l.add_argument("-n", type=int, default=12)
    g = s.add_parser("forget"); g.add_argument("project")
    o = p.parse_args(argv)
    f = Path(o.file).expanduser()
    rows = load(f)
    if o.do == "add":
        r = {"date": datetime.date.today().isoformat(), "area": o.area.strip().casefold(), "project": " ".join(o.project.split()), "direction": " ".join(" ".join(o.direction).split())[:240]}
        if not (r["area"] and r["project"] and r["direction"]):
            p.error("area, project and direction must not be empty")
        if any(x["area"] == r["area"] and same(x["project"], r["project"]) and same(x["direction"], r["direction"]) for x in rows):
            print("already recorded"); return 0
        f.parent.mkdir(parents=True, exist_ok=True)
        broken = f.exists() and f.stat().st_size and not f.read_bytes().endswith(b"\n")
        with f.open("a", encoding="utf-8") as h:  # append: two chats may write at once
            h.write(("\n" if broken else "") + line(r))
        print("recorded: " + r["project"] + ": " + r["direction"])
    elif o.do == "last":
        rows = [r for r in rows if same(r["area"], o.area) and not (o.skip and same(r["project"], o.skip)) and not (o.only and not same(r["project"], o.only))]
        for r in rows[-max(1, o.n):][::-1]:
            print(f'{r["date"]}  {r["project"]}: {r["direction"]}')
        if not rows:
            print("nothing recorded yet")
    else:
        keep = [r for r in rows if not same(r["project"], o.project)]
        if len(keep) < len(rows):
            t = f.with_name(f.name + ".new"); t.write_text("".join(map(line, keep)), "utf-8"); os.replace(t, f)
        import craft
        kept = craft.HOME / "works.jsonl"  # colours, fonts and the picture of its pages
        works = craft.rows(kept)
        gone = [r for r in works if same(str(r.get("project", "")), o.project)]
        if gone:
            t = kept.with_name(kept.name + ".new"); t.write_text("".join(line(r) for r in works if r not in gone), "utf-8"); os.replace(t, kept)
            for r in gone:
                if r.get("picture") and Path(r["picture"]).parent == craft.HOME / "works":
                    Path(r["picture"]).unlink(missing_ok=True)
        print(f"forgotten: {len(rows) - len(keep) + len(gone)}")
    return 0


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")
    sys.exit(main())
