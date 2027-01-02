"""Checks the profession cards without calling a model: the choice on example messages, the shape of each card, the public list. Run: python3 tests/professions.py"""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
os.environ["TASKOUTFIT_HISTORY"] = str(Path(tempfile.mkdtemp()) / "history.jsonl")  # never the list of the person who runs the tests
os.environ["TASKOUTFIT_HOME"] = tempfile.mkdtemp()
from fields import HERE, HOW, PROFESSIONS, check_part, method, methods, profession, public_list, ready, scheme

# Everyday messages that belong to no profession: a card here would only waste tokens.
NOTHING = """привет, как дела | спасибо, всё отлично | сделай короче | поменяй цвет кнопки на синий | сколько будет 15% от 340
найди файл с отчётом на рабочем столе | удали старые скриншоты | почини баг в скрипте на python | что ты умеешь | продолжай
сделай сайт для барбершопа чтоб дизайн был топ | собери таблицу расходов в excel | объясни, что такое кредит | как дела с проектом | запусти тесты
сделай слайды про фотосинтез | напиши код для калькулятора | который час в токио | сравни две версии файла | сделай то же самое для второй папки
hi, how are you | thanks, that works | make it shorter | change the button colour to blue | what is a mortgage
find the report on my desktop | delete old screenshots | fix this bug in my python script | run the tests | rename these files
continue | what can you do | sort this list by date | explain photosynthesis | make the text bigger
сделай резервную копию папки | какая погода завтра | напиши привет на трёх языках | сделай сайт для кафе с меню | удали дубликаты фото в папке | как установить python
переименуй файлы по дате | сравни эти два варианта и выбери лучший | что нового в мире | исправь ошибку на странице входа | кто написал войну и мир | сделай фон темнее
добавь кнопку выхода | напиши функцию, которая считает среднее | открой вчерашний документ | как дела у команды | do it again but faster | what time is it in Tokyo
add a dark mode | convert this video to mp4 | make a folder for my photos | who won the match yesterday | write a function that sorts a list | fix the typo in the header
undo the last change | why did the build take so long | create an html page with my name | how tall is Everest | move these files to the desktop | which file is bigger
check my changes | update the readme | summarize this file | remind me what we did"""

bad = []
seen = set()
rows = [l.split(" | ") for l in (ROOT / "tests/professions.txt").read_text(encoding="utf-8").splitlines() if l.strip()]
for name, *messages in rows:
    seen.add(name)
    for m in messages:
        got = profession(m)
        if not got or got["name"] != name:
            bad.append(f"{m!r}: expected {name}, got {got['name'] if got else 'nothing'}")
# The maker of the thing, not the trade it is made for.
for name, *messages in [l.split(" | ") for l in """graphic-designer | logo for a bakery | a poster for a dental clinic | design a menu for my restaurant | обложка для подкаста | афиша для концерта
copywriter | slogan for a bakery | напиши слоган для автосервиса | реклама для стоматологии | придумай название для кофейни
photographer | plan a photo shoot for a restaurant | фото для меню ресторана
video-editor | video for a real estate agency
musician | music for a game trailer
restaurant-owner | business plan for a bakery | menu prices for a cafe
teacher | write a lesson plan for a nurse course
cleaner | schedule for a cleaning company""".splitlines()]:
    for m in messages:
        got = profession(m)
        if not got or got["name"] != name:
            bad.append(f"{m!r}: expected {name}, got {got['name'] if got else 'nothing'}")
quiet = [m.strip() for l in NOTHING.splitlines() for m in l.split(" | ")]
for m in quiet:
    got = profession(m)
    if got:
        bad.append(f"{m!r}: expected nothing, got {got['name']}")
names = {p["name"] for p in PROFESSIONS}
bad += [f"{n}: no example messages" for n in names - seen]
files = {f.stem for f in (HERE / "professions").glob("*.md")}
bad += [f"{n}: a card without a line in professions.json, or the reverse" for n in files ^ names]
for p in PROFESSIONS:
    if p["name"] not in files:
        continue
    t = (HERE / p["file"]).read_text(encoding="utf-8")
    text, _, sources = t.partition("## Sources")
    for problem, found in {
        "fewer than three checks": check_part(t).count("\n| ") < 3,
        "longer than 2500 characters": len(t) > 2500,
        "no kind of approach, or an unknown one": (re.search(r"(?m)^## Approach: (.+)$", t) or [0, ""])[1] not in HOW,
        "fewer than two places to look": len(re.findall(r"(?m)^- \[[^\]]+\]\(https://\S+\): \S", t.partition("## Where to look")[2].partition("\n## ")[0])) < 2,
        "a reference without a source, or the reverse": set(re.findall(r"\[(\d+)\]", text)) != set(re.findall(r"(?m)^(\d+)\. ", sources)),
        "a personal path or address": bool(re.search(r"/Users/|/home/|@\w+\.\w+", re.sub(r"https://\S+", "", t))),
    }.items():
        if found:
            bad.append(f"{p['file']}: {problem}")
AREAS = {n: a for f in (HERE / "areas").glob("*.json") for n, a in json.loads(f.read_text(encoding="utf-8")).items()}
# Methods: three for each profession, short, and the fitting one is chosen by the words of the request.
bad += [f"methods/{n}.md: a file without a profession, or the reverse" for n in {f.stem for f in (HERE / "methods").glob("*.md")} ^ names]
for p in PROFESSIONS:
    text = (HERE / f"methods/{p['name']}.md").read_text(encoding="utf-8")
    found = methods(p["name"])
    if len(found) != 3 or text.count("\n## ") != 3 or any(not stems or not 120 < len(steps) < 700 for _, stems, steps in found):
        bad.append(f"methods/{p['name']}.md: not three methods with words and a short text")
    if re.search(r"[а-яё]", re.sub(r"<!--.*?-->", "", text), re.I) or re.search(r"/Users/|/home/|@\w+\.\w+", text):
        bad.append(f"methods/{p['name']}.md: text outside English, or personal data")
    longest = max(len(ready(p["name"], stems[0]).replace(str(HERE), "")) for _, stems, _ in found)
    spec, words = AREAS.get(p["name"], {}), scheme(p["name"], 3).replace(str(HERE), "")
    if not 5 <= len(spec.get("steps", {})) <= 9 or len(spec["errors"]) < 3 or not 3 <= len(spec["accept"]) <= 7 or not all(spec.get(k) for k in ("against", "deep", "short", "rounds")) or words.count("- Strong: ") != 2 or words.count("- Weak: ") != 2:
        bad.append(f"{p['name']}: the order of work or the examples are incomplete")
    if re.search(r"[а-яё]", words, re.I) or re.search(r"/Users/|/home/|@\w+\.\w+", words):
        bad.append(f"{p['name']}, order of work or examples: text outside English, or personal data")
    if "- Strong: " in scheme(p["name"], 2) or "DO, in this order" in scheme(p["name"], 1) or "USUAL MISTAKES" not in scheme(p["name"], 1) or len(words) > 4500:
        bad.append(f"{p['name']}: the order of work does not follow the level, or is too long")
    if longest > 4300:
        bad.append(f"{p['name']}: a request would receive {longest} characters")
packs = json.loads((ROOT / "tools/packs.json").read_text(encoding="utf-8"))["packs"]
for k in packs:
    if not set(k["professions"]) <= names or not k["professions"] or not (k["tokens"] > 0 and k["skills"] > 0 and k["licence"] and k["seen"]) or not re.fullmatch(r"claude plugin marketplace add [\w.-]+/[\w.-]+ && claude plugin install [\w.-]+@[\w.-]+", k["install"]):
        bad.append(f"packs.json, {k['name']}: an unknown profession or an incomplete entry")
chosen = 0
for line in (ROOT / "tests/methods.txt").read_text(encoding="utf-8").splitlines():
    name, start, *messages = line.split(" | ")
    for m in messages:
        card, best = profession(m), method(name, m)
        chosen += 1
        if not card or card["name"] != name or not best or not best[0].startswith(start):
            bad.append(f"{m!r}: expected {name}, {start}; got {card and card['name']}, {best and best[0]}")
# Short words must not match inside other words.
import fields
hit = lambda word, text: bool(re.search(fields.stem(word), text))
assert hit("ad", "an ad campaign") and hit("ad", "two ads") and not hit("ad", "add my address") and not hit("cat", "the category") and not hit("то", "только это")
assert hit("plan", "planning a move") and hit("3d", "a 3d model") and hit("b/у", "куплю b/у стол") and method("plumber", "zzz") is None
assert set(AREAS) == names | {"design", "cover"} and len({json.dumps(a["steps"]) for a in AREAS.values()}) == len(names) + 2, "every profession has an order of work of its own"
got = ready("plumber", "the kitchen tap is leaking")
assert "Sources" not in got and "[1]" not in got and "USUAL MISTAKES: " in got and "LOOK AGAIN AT: " in got and "in silence" in got
assert not re.search(r"history\.py|METHOD, |ORDER OF WORK|https://|/Users/|HONESTY", ready("teacher", "zzz", 2) + got), "an answer gets no paperwork"
whole = ready("plumber", "the kitchen tap is leaking", 3)
assert "METHOD, " in whole and "Checks:" in whole and "Other methods, open only" in whole and "METHOD, " not in ready("plumber", "zzz", 3)
note = lambda *a: subprocess.run([sys.executable, "-B", str(HERE / "design/history.py"), *a], capture_output=True, text=True, encoding="utf-8", check=True).stdout
assert "Already used" not in ready("photographer", "zzz") and "history.py" not in ready("accountant", "zzz"), "only work that may differ keeps a list"
note("add", "design", "Mill Café", "flour dust, wide serif"), note("add", "photographer", "Harbour", "hard side light")
with open(os.environ["TASKOUTFIT_HISTORY"], "a") as f:
    f.write("damaged line\n")
assert "Mill Café: flour dust, wide serif" in ready("illustrator", "zzz") and "Harbour" not in ready("illustrator", "zzz") and "Harbour: hard side light" in ready("photographer", "zzz")
assert "Mill" not in note("last", "design", "--not", "mill café") and "forgotten: 1" in note("forget", "Mill Café") and "Mill" not in ready("illustrator", "zzz")
import taskoutfit
note("add", "design", "Mill Café", "flour dust, wide serif")
draft = taskoutfit.orders(3, "T", {"websites"})
assert f'"{HERE}/craft.py" plan design --level 3' in draft and "{fields}" not in draft and "AFTER THE PAGE WORKS" in draft, "whoever draws the page chooses the direction"
assert "craft.py" not in taskoutfit.orders(3, "T", {"data"})
# The design area: who it is for, what was used before, and repeats that are not allowed even once
craft = lambda *a: subprocess.run([sys.executable, "-B", str(HERE / "craft.py"), *a], capture_output=True, text=True, encoding="utf-8", check=True).stdout
plan = craft("plan", "design", "--level", "3", "--project", "Dock", "--subject", "food")
assert "FOR WHOM is unknown" in plan and "Mill Café: flour dust" in plan and "{" not in plan and "comparison" in plan.partition("SKIPPED")[0]
assert "FOR WHOM" not in craft("plan", "design", "--level", "3", "--project", "Dock", "--for", "client") and "FOR WHOM" not in craft("plan", "nurse", "--level", "3", "--project", "x")
with tempfile.TemporaryDirectory() as t:
    f = Path(t) / "traits.json"
    look = lambda fonts, idea, *more: (f.write_text(json.dumps({"palette": ["#112233"], "fonts": fonts, "layout": [1, 2, 3, 4], "effects": ["still"], "idea": idea})), craft("work", "check", "design", "--project", *more, "--traits", str(f), "--save"))[1]
    assert "no repeats" in look(["Syne"], "flour dust", "First")
    again = look(["Syne"], "flour dust", "Second")
    assert "TOO CLOSE" in again and 'CHANGE fonts: already used in "First"' in again
    note("forget", "first")
    assert '"First"' not in (Path(os.environ["TASKOUTFIT_HOME"]) / "works.jsonl").read_text(encoding="utf-8")
for f in [*(HERE / "design").rglob("*")]:
    if f.is_file() and f.suffix != ".pyc" and re.search(r"[а-яё]|/Users/\w|/home/\w", f.read_text(encoding="utf-8"), re.I):
        bad.append(f"design/{f.name}: text outside English, or a personal path")
if (ROOT / "docs/PROFESSIONS.md").read_text(encoding="utf-8") != public_list():
    bad.append("docs/PROFESSIONS.md is behind the cards: python3 scripts/fields.py --page")
# next to another pipeline: no levels and no model, the card still comes, once; what the person's own tools cover stays out
def beside(message, sid="a"):
    env = {**os.environ, "TASKOUTFIT_STATE": os.environ["TASKOUTFIT_HOME"], "TASKOUTFIT_CLAUDE": "/nothing"}
    said = subprocess.run([sys.executable, str(ROOT / "scripts/taskoutfit.py")], input=json.dumps({"hook_event_name": "UserPromptSubmit", "session_id": sid, "prompt": message, "cwd": "/"}), env=env, capture_output=True, text=True, encoding="utf-8")
    assert not said.returncode and not said.stderr, said.stderr
    return json.loads(said.stdout)["hookSpecificOutput"]["additionalContext"] if said.stdout else ""
subprocess.run([sys.executable, str(ROOT / "scripts/setup.py"), "apply", "--off", "pipeline,backup,skills", "--own", "websites,texts,graphic-designer"], check=True, capture_output=True)
plan = "make a meal plan for a client with diabetes"
assert "FIELD RULES, Dietitian" in beside(plan) and not beside(plan) and beside(plan, "b"), "a card once in a chat"
assert not beside("build a website for a dental clinic") and not beside("logo for a bakery") and not beside("thanks, that works") and not beside("yes, go on please")
assert "fields/data.md" in beside("clean the data in this csv and build a chart of sales") or "FIELD RULES" in beside("clean the data in this csv and build a chart of sales", "c")
assert subprocess.run([sys.executable, str(ROOT / "scripts/setup.py"), "apply", "--own", "nobody"], capture_output=True).returncode
print("\n".join("WRONG: " + b for b in bad))
print(f"professions: {len(PROFESSIONS)} cards, {2 * len(rows)} messages, {len(quiet)} everyday messages, {chosen} messages on methods, errors: {len(bad)}")
sys.exit(bool(bad))
