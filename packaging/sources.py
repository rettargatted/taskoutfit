#!/usr/bin/env python3
"""Opens every address named in fields/ and lists those that are gone. Changes nothing: what to put in their place is decided by a person.

python3 packaging/sources.py        all addresses, a few minutes
Exit code 1: at least one address is gone (404, 410, or the site does not exist)."""
import re, socket, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HIDES = ("https://consumer.ftc.gov/", "https://www.fda.gov/")  # answer 404 to programs (the second only to some servers) and open otherwise, seen on 1 January 2027: listed for a look by hand


def look(url):
    ask = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; link-check)"})
    for last in (False, True):
        try:
            with urllib.request.urlopen(ask, timeout=25) as r:
                return url, r.status
        except urllib.error.HTTPError as e:
            return url, e.code
        except (urllib.error.URLError, OSError, ValueError) as e:
            if last:
                return url, "no such site" if isinstance(getattr(e, "reason", e), socket.gaierror) else "no answer"


def main():
    where = {}
    for f in sorted((ROOT / "fields").rglob("*.md")):
        for url in re.findall(r"https?://[^\s<>\"'`|)\]]+", f.read_text(encoding="utf-8")):
            where.setdefault(url.rstrip(".,;:"), []).append(str(f.relative_to(ROOT)))
    with ThreadPoolExecutor(12) as pool:
        got = dict(pool.map(look, where))
    gone = [u for u, s in got.items() if s in (404, 410, "no such site") and not u.startswith(HIDES)]
    unsure = [u for u, s in got.items() if u not in gone and s != 200]
    print(f"{len(where)} addresses: {len(where) - len(gone) - len(unsure)} open, {len(unsure)} refuse programs or gave no answer, {len(gone)} gone")
    for title, urls in (("Gone", gone), ("To look at by hand", unsure)):
        if urls:
            print(f"\n## {title}\n")
            print(*(f"- {got[u]}: {u} ({', '.join(where[u][:3])})" for u in urls), sep="\n")
    return bool(gone)


if __name__ == "__main__":
    sys.exit(main())
