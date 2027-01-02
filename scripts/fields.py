#!/usr/bin/env python3
"""Picks the professional rules that fit a message by its words. No network, no model.

python3 fields.py "make a landing page with 3D"   names and paths: up to two sets and one profession card
python3 fields.py --list                          all sets and cards
python3 fields.py --page                          rewrites docs/PROFESSIONS.md after a card, method or skill set changed
Nothing fits: no output, exit code 1."""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent / "fields"
if not HERE.is_dir():  # in the plugins for other programs the rules are part of a skill
    HERE = HERE.parent / "skills/professional-rules/references"
INDEX = json.loads((HERE / "fields.json").read_text(encoding="utf-8"))
FIELDS = INDEX["fields"]
PROFESSIONS = [{**p, "file": f"professions/{p['name']}.md"}
               for p in json.loads((HERE / "professions.json").read_text(encoding="utf-8"))["professions"]]
MAKERS = {"graphic-designer", "illustrator", "photographer", "video-editor", "copywriter", "musician", "interior-designer", "social-media", "email-marketer", "paid-ads"}
BUILT = {"websites", "3d", "apps", "code"}
LONG = 100  # a longer message names things and people on the way, so its words alone pick the wrong profession more often than the right one


def menu():
    """The names and the work of all professions, for a model that chooses."""
    return "\n".join(f"{p['name']}: {p['about']}" for p in PROFESSIONS)


def named(answer):
    """The profession a model named, "none", or "" if it named nothing known. A longer answer ends with its conclusion."""
    found = re.findall(r"(?<![\w-])(" + "|".join(sorted((re.escape(p["name"]) for p in PROFESSIONS), key=len, reverse=True)) + r"|none)(?![\w-])", answer.lower())
    return found[-1] if found else ""


def chosen(message, name):
    """The sets and the card when the profession is already known. A site or a program only mentioned in work of another kind brings no rules for building it."""
    card = next((p for p in PROFESSIONS if p["name"] == name), None)
    other = card and card["group"] not in ("Software and IT", "Design and media")
    return [f for f in pick(message) if not (other and f["name"] in BUILT)] + ([card] if card else [])


def plain(message):
    return message[:4000].strip().lower().replace("ё", "е")


def profession(message):
    """The one card whose words match best (more different words, then longer ones, then earlier), or None."""
    msg = plain(message)
    if re.search(INDEX["none"], msg):
        return None
    # "A website for a barber shop" is work of a web designer: the customer named after "for" does not count.
    # The same with a logo or a slogan: whoever makes it is asked, not the bakery it is for.
    product = {f["name"] for f in pick(message)} & (BUILT | {"presentations"})
    customer = [m.end() for m in re.finditer(r"\b(для|for)\s+(an? |the |my |our |моей |моего |нашей |нашего )?", msg)]
    if not product and not any(re.search(p["words"], msg[:customer[0]] if customer else "") for p in PROFESSIONS if p["name"] in MAKERS):
        customer = []
    found = []
    for order, p in enumerate(PROFESSIONS):
        hits = {m[0]: m.start() for m in reversed(list(re.finditer(p["words"], msg)))
                if not any(0 <= m.start() - c <= 15 for c in customer)}
        if hits and not (p["not"] and re.search(p["not"], msg)):
            found.append((-len(hits), -sum(map(len, hits)), min(hits.values()), order))
    return PROFESSIONS[min(found)[3]] if found else None


def pick(message, limit=2):
    """The detailed sets for the kind of result."""
    msg = plain(message)
    if re.search(INDEX["none"], msg):
        return []
    found = []
    for order, f in enumerate(FIELDS):
        if f["not"] and re.search(f["not"], msg):
            continue
        hits = [m.start() for m in (re.search(w, msg) for w in f["words"]) if m]
        if hits:
            found.append((-len(hits), min(hits), order, f))
    # Pictures and video have no rules here; rules apply only if a thing from the list is asked for before them.
    first = min((m.start() for m in (re.search(o, msg) for o in INDEX["other"].values()) if m), default=None)
    if first is not None and all(f[1] > first for f in found):
        return []
    chosen = [f[3] for f in sorted(found, key=lambda f: f[:3])]
    for f in list(chosen):  # an addition comes right after its base
        if f.get("with"):
            base = next(x for x in FIELDS if x["name"] == f["with"])
            chosen = [base, f] + [x for x in chosen if x not in (base, f)]
    return chosen[:limit]


def every(message):
    """Sets for the kind of result, then the card of the profession."""
    card = profession(message)
    return pick(message) + ([card] if card else [])


def methods(name):
    """The working methods of a profession: [(title, stems, steps)]."""
    path = HERE / "methods" / f"{name}.md"
    if not path.is_file():
        return []
    return [(m[1].strip(), [plain(w) for w in m[2].split(",") if w.strip()], m[3].strip()) for m in
            re.finditer(r"(?ms)^## ([^\n]+)\n<!-- words: ([^\n]+?) -->\n(.+?)(?=^## |\Z)", path.read_text(encoding="utf-8"))]


def method(name, message):
    """The one method whose stems fit the message best (heavier sum, then longer, then earlier), or None.
    A stem that already names the profession ("newsletter" for an email marketer) tells little about the task: half the weight."""
    msg, found = plain(message), []
    own = next(p["words"] for p in PROFESSIONS if p["name"] == name)
    for order, (title, stems, steps) in enumerate(methods(name)):
        hits = [w for w in stems if re.search(stem(w), msg)]
        if hits:
            found.append((-sum(1 if re.search(own, w) else 2 for w in hits), -sum(map(len, hits)), order, title, steps))
    return min(found)[3:] if found else None


def stem(word):
    """A stem matches at the start of a word. A short one would catch strangers ("ad" in "address"), so it needs the whole word."""
    if len(word) <= 4 and word.isascii():
        return rf"\b{re.escape(word)}(s|es|\w?ed|\w?ing|\w?er)?\b"
    return rf"\b{re.escape(word)}" + (r"\b" if len(word) <= 2 else "")


# What the kind of an approach asks for. Only work that may differ is told to differ: a report or a dose gains nothing from novelty.
HOW = {"differs by client": "find what is particular to this client or reader, choose the direction from it and say in one line why; a direction that would suit any other client is the wrong one",
       "by the case": "say in one line which one fits here and why",
       "by the case, within the rules": "say in one line which one fits; the form is set by rules, do not vary it for novelty"}


DESIGN = {"graphic-designer", "ux-designer", "illustrator", "websites", "3d", "presentations"}  # one list of directions for everything people look at


def earlier(name):
    """For work that differs by client: what other clients already got, and how to record this one. Read here, so that no step is spent on it."""
    area, script = "design" if name in DESIGN else name, HERE / "design/history.py"
    try:
        sys.path.insert(0, str(script.parent))
        import history
        rows = [r for r in history.load(history.place()) if r["area"] == area][-5:]
    except (ImportError, OSError, ValueError):
        return ""
    finally:
        sys.path.remove(str(script.parent))
    out = f"\nBefore drawing read {HERE / 'design/direction.md'}; for a picture also pictures.md beside it. For the cover of a video: python3 \"{HERE / 'craft.py'}\" plan cover --level 2 --project \"<video>\" --subject \"<words a viewer types>\"" if name in ("graphic-designer", "illustrator") else ""
    if rows:
        out += "\nAlready used for others, choose a clearly different one (for the same client keep its own): " + "; ".join(f'{r["project"]}: {r["direction"]}' for r in rows)
    return out + f'\nWhen the work for a client or project is finished, record it: python3 "{script}" add {area} "<client>" "<direction in 5 to 12 words>"'


def slug(group):
    return re.sub(r"\W+", "-", group.lower())


def taste(name, spec):
    """What the person accepted and refused before, and how to record the next word; only where taste decides."""
    if "taste" not in spec["steps"]:
        return ""
    sys.path.insert(0, str(HERE))
    try:
        import craft
        area, out = "design" if name in DESIGN else name, ""
        liked = craft.show_taste(area, "me")
        if liked:
            out += "\nTASTE of the person, only if the work is for themselves (the latest word wins):\n" + "\n".join(liked)
        return out + f'\nWhen the person or a client accepts or refuses a look, record it: python3 "{HERE / "craft.py"}" taste add {area} --who me|"<client>" --yes|--no --project "<project>" "<what and why>"'
    except (Exception, SystemExit):
        return ""
    finally:
        sys.path.remove(str(HERE))


def scheme(name, level):
    """The order of work of this profession for this level. A small job gets only what stops it, the usual mistakes and the sign of readiness; worked examples come from level 3."""
    group = slug(next(p["group"] for p in PROFESSIONS if p["name"] == name))
    sys.path.insert(0, str(HERE))
    try:
        import contextlib
        import io
        import craft
        spec = craft.area(name)
        with contextlib.redirect_stdout(io.StringIO()) as said:
            craft.main(["plan", name, "--level", str(min(4, max(1, level))), "--project", "this task"])
        lines = said.getvalue().strip().splitlines()
        if level < 2:
            lines = [x for x in lines if "Stop:" in x or "ONLY IF" in x and "Stop:" in lines[lines.index(x) - 1] or x.startswith(("USUAL MISTAKES", "ACCEPTED", "HONESTY"))]
        out = "\n".join(re.sub(r"^(\d+\.) \d+: ", r"\1 ", x) for x in lines)
        out += taste(name, spec)
        if level > 2:
            best = (HERE / f"best/{group}.md").read_text(encoding="utf-8").partition(f"\n## {spec['title']}\n")[2].partition("\n## ")[0]
            out += "\n\nWEAK AND STRONG WORK (invented cases: take the reason, not the words or numbers):\n" + re.sub(r"\n{2,}", "\n", re.sub(r"\[([^\]]+)\]\((\S+?)\)", r"\1 \2", best)).strip()
        if level > 3:
            out += f"\n\nThe reviewer who did not make the work compares it with the best by {HERE / 'compare.md'}"
        return out
    except (Exception, SystemExit):  # the order only helps: without it the card still works
        return ""
    finally:
        sys.path.remove(str(HERE))


def order(name):
    """The order of work as a section for programs that read the methods from a file."""
    import json
    group = slug(next(p["group"] for p in PROFESSIONS if p["name"] == name))
    spec = json.loads((HERE / f"areas/{group}.json").read_text(encoding="utf-8"))[name]
    steps = [f"{x['do']} (only if {x['if']})" if x.get("if") else x["do"] for k, x in spec["steps"].items() if k != "taste"]
    if "taste" in spec["steps"]:
        steps.insert(0, "Is the work for the person or for a client? Ask once if it is unclear. The person's taste counts only for their own work; for a client, the client's task and taste.")
    return ("\n## Order of work\n\nA small job needs only the steps with \"Stop\", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.\n\n"
            + "\n".join(f"{i}. {x}" for i, x in enumerate(steps, 1))
            + f"\n\nCompare with: {spec['against']}.\n\nUsual mistakes: {'; '.join(spec['errors'])}.\n\nReady when: {'; '.join(spec['accept'])}. A step not carried out is named, not called checked.\n")


def ready(name, message, level=1):
    """The card and one method as text: inserted into the request, so the model spends no step on opening files.
    Sources stay in the file; other methods are only named."""
    path = HERE / "professions" / f"{name}.md"
    card = re.sub(r" ?\[\d+\]", "", path.read_text(encoding="utf-8").partition("\n## Sources")[0]).strip()
    card = re.sub(r"(?m)^## Approach: (.+)$", lambda m: f"Choose the approach: {HOW[m[1]]}.", card)
    card, _, look = card.partition("\n## Where to look\n")
    title, _, body = card[2:].partition("\n")
    if level < 3:
        return brief(name, title, body, message, level)
    out = f"FIELD RULES, {title} ({path}):\n" + re.sub(r"\n{2,}", "\n", body.replace("## Checks", "Checks:")).strip()
    if "## Approach: differs by client" in path.read_text(encoding="utf-8"):
        out += earlier(name)
    if look:
        out += "\nReferences as they are today, open one or two if the task needs them; take the principle, not the text, code or pictures; if a page does not open, search by its name:\n" + re.sub(r"\[([^\]]+)\]\((\S+?)\)", r"\1 \2", look).strip()
    steps = scheme(name, level)
    if steps:
        out += f"\n\nORDER OF WORK:\n{steps}"
    best = method(name, message)
    if best:
        out += f"\n\nMETHOD, {best[0]}:\n{best[1]}"
    rest = [t for t, _, _ in methods(name) if not best or t != best[0]]
    if rest:
        out += f"\n\n{'Other methods' if best else 'Methods'}, open only if the task needs one: {'; '.join(rest)} ({HERE / 'methods' / (name + '.md')})"
    return out


SILENT = """Use this as an expert's memory, in silence. In blind trials a retelling of such rules gave worse answers than no rules, so:
1. First work out the answer from this person's own facts, numbers, plan and fears. What is particular to them gets the space; their idea stays and is made to work.
2. Then go through the list for what you missed: a danger, a duty, a wrong sum, a step nobody has time for, a piece they still have to write themselves. Mend only that. What changes nothing for this person stays out, however correct.
3. Hand over the finished pieces they need today: the text to send, the times, the amounts, the fallback if the first way fails. What they planned to do themselves and can do safely stays theirs.
4. Nothing of this note shows in the answer: no rules, steps, checks, records or what you did not run. An unconfirmed fact is marked where it stands."""


def brief(name, title, body, message, level):
    """For an answer or one small thing: what an expert would not forget, without the paperwork of a project."""
    rules = re.sub(r"\n{2,}", "\n", re.sub(r"(?m)^Choose the approach:.*\n?", "", body.partition("## Checks")[0])).strip()
    checks = [f"{a} ({b})" for a, b in re.findall(r"(?m)^\| ([^|]+?) \| ([^|]+?) \|$", body.partition("## Checks")[2]) if a != "What" and set(a) != {"-"}]
    file = HERE / f"areas/{slug(next(p['group'] for p in PROFESSIONS if p['name'] == name))}.json"
    if file.exists():
        spec = json.loads(file.read_text(encoding="utf-8"))[name]
    else:  # the plugins for other programs carry the order of work at the end of the methods
        text = (HERE / "methods" / f"{name}.md").read_text(encoding="utf-8")
        part = lambda start, end: [(text.partition(start)[2].partition(end)[0]).strip()]
        spec = {"steps": {}, "errors": part("\nUsual mistakes: ", ".\n"), "accept": part("\nReady when: ", ". A step not")}
    best = method(name, message)
    out = f"FIELD RULES, {title}\n{SILENT}\n\nWHAT A GOOD {title.upper()} KEEPS IN MIND:\n{rules}"
    if best and level > 1:
        out += f"\n- {best[0]}: {best[1]}"
    out += "\nUSUAL MISTAKES: " + "; ".join(spec["errors"])
    out += "\nLOOK AGAIN AT: " + "; ".join(checks)
    out += "\nREADY WHEN: " + "; ".join(spec["accept"])
    if name not in DESIGN and next(p["group"] for p in PROFESSIONS if p["name"] == name) != "Design and media":
        return out
    return out + earlier(name) + (taste(name, spec) if level > 1 else "")


def by_group(line, head="## {}\n"):
    """The cards as text, group by group: line is a template with the keys of a card."""
    out, group = [], ""
    for p in PROFESSIONS:
        if p["group"] != group:
            group = p["group"]
            out.append(("\n" if out else "") + head.format(group))
        out.append(line.format(**p))
    return "\n".join(out)


def public_list():
    """docs/PROFESSIONS.md, made from professions.json."""
    packs = json.loads((HERE.parent / "tools/packs.json").read_text(encoding="utf-8"))["packs"]
    rows = by_group("| [{title}](../fields/{file}) | {ru} | {about} | @{name}@ | ={name}= |", "## {}\n\n| Profession | По-русски | Covers | Methods | Skill sets |\n|---|---|---|---|---|")
    rows = re.sub(r"@([a-z0-9-]+)@", lambda m: f"[{'; '.join(t for t, _, _ in methods(m[1]))}](../fields/methods/{m[1]}.md)", rows)
    rows = re.sub(r"=([a-z0-9-]+)=", lambda m: ", ".join(f"[{k['name']}](#{k['name']})" for k in packs if m[1] in k["professions"]) or "–", rows)
    sets = "\n".join(f"| <a id=\"{k['name']}\"></a>[{k['name']}]({k['source']}) | {k['gives']} | {k['skills']} | {k['tokens']} | {k['licence']} | `{k['install'].split(' && ')[0]}`<br>`{k['install'].split(' && ')[1]}` |" for k in packs)
    return f"""# Professions and tasks

{len(PROFESSIONS)} cards and {sum(len(methods(p["name"])) for p in PROFESSIONS)} working methods. Each holds working rules, the approaches used in the field and when each fits, a table of checks, places with current examples and the sources. A card is chosen automatically: by the wording of a short request, and by the least expensive model, which reads this list, for a longer one. The {len(FIELDS)} detailed rule sets for kinds of result (websites, code, data, documents and others) are in [fields](../fields) and apply alongside a card.

Cards for health, law, finance and building give general working rules. They do not replace a licensed specialist.

## What a request receives

The card of the profession and the one method that fits the request, in a short form for an answer and in full for a large task, where the other methods are named with the path to their file. A request that belongs to no profession receives nothing.

""" + rows + f"""

## Skill sets by other authors

Optional. The descriptions of installed skills are loaded into every chat, so a set is worth installing for work done almost every day. The column "Tokens" is an estimate of that constant load. The sets were read and their installation was tested; the skills themselves were not used. Nothing is installed without your consent.

| Set | Covers | Skills | Tokens in every chat | Licence | Installation |
|---|---|---|---|---|---|
{sets}""" + "\n"


def check_part(text):
    table = text.partition("## Checks")[2].split("\n## ")[0].strip()
    return table + ("\n| Made for this client | With another client's name it no longer fits |" if "\n## Approach: differs by client" in text else "")


if __name__ == "__main__":
    if sys.argv[1:2] == ["--page"]:
        (HERE.parent / "docs/PROFESSIONS.md").write_text(public_list(), encoding="utf-8")
        sys.exit()
    if sys.argv[1:2] == ["--list"]:
        chosen = FIELDS + PROFESSIONS
    elif sys.argv[1:]:
        chosen = every(" ".join(sys.argv[1:]))
    else:
        sys.exit(__doc__)
    for f in chosen:
        print(f"{f['name']}: {f['about']} · {HERE / f['file']}")
    sys.exit(0 if chosen else 1)
