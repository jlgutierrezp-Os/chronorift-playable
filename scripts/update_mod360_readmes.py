#!/usr/bin/env python3
"""Idempotently regenerate MOD360 version links in the three public READMEs."""
from __future__ import annotations
import argparse
import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
MODULE = Path("projects/numeric-visualizations/mod360-spiral-3d")
BASE = "https://jlgutierrezp-os.github.io/chronorift-playable/"
TARGETS = [Path("README.md"), Path("projects/numeric-visualizations/README.md"), MODULE / "README.md"]
START = "<!-- MOD360_AUTO_VERSIONS_START -->"
END = "<!-- MOD360_AUTO_VERSIONS_END -->"
VERSION_RE = re.compile(r"v\s*(\d+)\.(\d+)(?:\.(\d+))?\.html$", re.I)

def discover():
    found = []
    for path in (ROOT / MODULE).glob("*.html"):
        match = VERSION_RE.search(path.name)
        if not match:
            continue
        version = tuple(int(x or 0) for x in match.groups())
        rel = path.relative_to(ROOT).as_posix()
        label = f"v{version[0]}.{version[1]}" + (f".{version[2]}" if version[2] else "")
        found.append((version, label, BASE + quote(rel, safe="/")))
    return sorted(found, key=lambda item: item[0], reverse=True)

def render(items):
    if not items:
        raise SystemExit("No se encontraron artefactos MOD360 versionados.")
    latest = items[0]
    lines = [START, f"**Última versión: [Ejecutar MOD360 {latest[1]}]({latest[2]})**", "", "| Versión | Abrir aplicación |", "|---|---|"]
    lines.extend(f"| {label} | [Ejecutar {label}]({url}) |" for _, label, url in items)
    lines.append(END)
    return "\n".join(lines)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Falla si los README no están sincronizados.")
    args = parser.parse_args()
    block = render(discover())
    failed = False
    for rel in TARGETS:
        path = ROOT / rel
        text = path.read_text(encoding="utf-8")
        pattern = re.compile(re.escape(START) + r".*?" + re.escape(END), re.S)
        if not pattern.search(text):
            raise SystemExit(f"Faltan marcadores de versiones en {rel}")
        updated = pattern.sub(block, text, count=1)
        if updated != text:
            if args.check:
                print(f"OUT_OF_DATE {rel}")
                failed = True
            else:
                path.write_text(updated, encoding="utf-8")
                print(f"UPDATED {rel}")
        else:
            print(f"OK {rel}")
    return 1 if failed else 0

if __name__ == "__main__":
    raise SystemExit(main())
