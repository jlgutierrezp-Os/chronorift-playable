#!/usr/bin/env python3
"""Preflight static validation for the standalone MOD360 HTML artifact."""
from __future__ import annotations
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODULE = ROOT / "projects/numeric-visualizations/mod360-spiral-3d"
APP = MODULE / "Rueda de cribado MOD360 estudio de primos y referencias v 1.5.html"

def main() -> int:
    html = APP.read_text(encoding="utf-8")
    ids = re.findall(r'\\bid=["\\']([^"\\']+)["\\']', html)
    duplicates = sorted({item for item in ids if ids.count(item) > 1})
    if duplicates:
        raise SystemExit("Duplicate HTML IDs: " + ", ".join(duplicates))

    scripts = re.findall(r"<script\\b([^>]*)>([\\s\\S]*?)</script>", html, re.I)
    inline = [body for attrs, body in scripts if not re.search(r"\\bsrc\\s*=", attrs, re.I)]
    if len(inline) < 4:
        raise SystemExit(f"Expected at least 4 inline scripts; found {len(inline)}")

    for index, source in enumerate(inline, 1):
        with tempfile.NamedTemporaryFile("w", suffix=f"-{index}.js", encoding="utf-8") as handle:
            handle.write(source)
            handle.flush()
            result = subprocess.run(["node", "--check", handle.name], capture_output=True, text=True)
        if result.returncode:
            raise SystemExit(f"Inline script {index} syntax failure:\\n{result.stderr}")

    id_set = set(ids)
    refs = set(re.findall(r"\\$\\([\\'\\"]([^\\'\\"]+)[\\'\\"]\\)", "\\n".join(inline)))
    missing = sorted(refs - id_set)
    if missing:
        raise SystemExit("Static DOM references without matching IDs: " + ", ".join(missing))

    if re.search(r"}catch\\s*\\([^)]*\\)\\s*}\\s*\\\\nwindow\\.addEventListener", html):
        raise SystemExit("The v1.4 escaped-newline initialization defect is still present.")
    required = ["refnav", "refsys", "mod360Help", "mod360Version", "m360HelpDialog", "m360VersionDialog",
                "m360FeedbackDialog", "m360Capture", "m360PrepareIssue", "m360IssueFallback"]
    missing_required = [item for item in required if item not in id_set]
    if missing_required:
        raise SystemExit("Missing required controls: " + ", ".join(missing_required))

    print(f"PASS: {len(inline)} inline scripts compile; {len(ids)} IDs unique; {len(refs)} static DOM refs resolve.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
