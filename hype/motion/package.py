"""Bundle only the reviewed skill files. A fixed timestamp keeps local builds reproducible."""
from pathlib import Path
import sys
import zipfile

base = Path("../skills/motion-studies")
out = Path(sys.argv[1])
files = {
    "SKILL.md": base / "SKILL.md",
    "agents/openai.yaml": base / "agents/openai.yaml",
    "scripts/core.mjs": base / "scripts/core.mjs",
    "scripts/motion.mjs": base / "scripts/motion.mjs",
    "paths.json": base / "paths.json",
    "studies.json": out / "motion.json",
    "assets/mark.svg": base / "assets/mark.svg",
    "assets/explorer.html": out / "agent.html",
}
with zipfile.ZipFile(out / "motion-studies.zip", "w") as archive:
    for name, source in files.items():
        entry = zipfile.ZipInfo("motion-studies/" + name, (2026, 12, 12, 0, 0, 0))
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, source.read_bytes(), zipfile.ZIP_DEFLATED, compresslevel=9)
