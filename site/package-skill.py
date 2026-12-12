"""Package the portable agent skill from the repository, excluding local work files."""
from pathlib import Path
import sys
from zipfile import ZIP_DEFLATED, ZipFile
root = Path(__file__).resolve().parent.parent / "skills" / "video-vocab"
files = [root / "SKILL.md", root / "scripts" / "direct.mjs", root / "scripts" / "clarify.mjs"]
for folder, suffixes in [("references", (".md", ".json")), ("assets", (".gif", ".mp4"))]:
    files.extend(sorted(p for p in (root / folder).iterdir()
                        if not p.name.startswith(".") and p.suffix in suffixes))
with ZipFile(sys.argv[1], "w", ZIP_DEFLATED) as bundle:
    for file in files:
        if not file.is_file() or file.is_symlink():
            raise ValueError(file)
        bundle.write(file, file.relative_to(root.parent))
