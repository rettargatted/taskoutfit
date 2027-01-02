"""Which profession a longer message gets: by its words alone and by the model that chooses. Calls the least expensive model once a message, about $0.03 for the 40 here.
python3 tests/choice.py [a file with lines "profession,also right | message"]"""
import concurrent.futures, json, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import fields, intake, taskoutfit

place = Path(tempfile.mkdtemp())
ask = lambda system, text, model, seconds: intake.ask_model(text, place, model, ROOT / "prompts" / system, 60, place)
rows = [line.split(" | ", 1) for line in Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "tests/long.txt").read_text(encoding="utf-8").splitlines() if line.strip()]


def both(row):
    words = fields.profession(row[1])
    return words["name"] if words else "none", taskoutfit.whose_work(row[1], ask) or "no answer"


with concurrent.futures.ThreadPoolExecutor(6) as pool:
    got = list(pool.map(both, rows))
right = [[g[i] in r[0].split(",") for r, g in zip(rows, got)] for i in (0, 1)]
for r, g, ok in zip(rows, got, right[1]):
    if not ok:
        print(f"expected {r[0]}, got {g[1]}: {r[1][:80]}")
cost = sum(json.loads(x)["usd"] or 0 for x in (place / "cost.jsonl").read_text(encoding="utf-8").splitlines()) if (place / "cost.jsonl").exists() else 0
print(f"{len(rows)} messages; right by the words: {sum(right[0])}, by the model: {sum(right[1])}; ${cost:.3f}")
