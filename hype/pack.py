"""Package only the skill and published clips. Return exact byte ranges for offline playback."""

from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED
import json
import sys

skill = Path("../skills/hype-cuts")
media = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("media")
offsets = []
with ZipFile(sys.argv[1], "w") as archive:
    for name in ("SKILL.md", "effects.json", "launches.json", "techniques.json", "search-terms.json", "research.json", "game-openings.json"):
        archive.write(skill / name, "hype-cuts/" + name, compress_type=ZIP_DEFLATED)
    for item in json.loads((skill / "effects.json").read_text()):
        name = item["id"] + ".mp4"
        target = "hype-cuts/media/" + name
        archive.write(media / name, target, compress_type=ZIP_STORED)
        record = archive.getinfo(target)
        pos = record.header_offset + 30 + len(target.encode()) + len(record.extra)
        offsets.append([pos, pos + record.file_size])
print(json.dumps(offsets))
