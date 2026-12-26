"""Verify the owner-approved PDFs without regenerating their contents."""

import hashlib
import json
import os
import re
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FORBIDDEN = (
    (r"Information Technology\s*\(Security\)", "Incorrect degree title"),
    (r"\bM\.S\.,?\s+(?:in\s+)?Information Technology", "Abbreviated degree title"),
    (
        r"\b(?:3|three)\s+(?:distributed\s+)?(?:cross-functional\s+)?"
        r"(?:engineering\s+)?squads?\b",
        "Unsupported squad count",
    ),
    (r"Project MAX|AEROSEC", "Excluded experience"),
    (r"Bharadwaj\b", "Displayed name must be Pooja Kiran"),
    (r"\$120,?000(?![^.]*\bproposed\b)(?<!proposed \$120,000)", "Unbounded cost"),
    (r"\b(?:budget|revenue|savings)\b", "Cost claim beyond a proposal"),
)


def text(pdf: Path) -> str:
    out = subprocess.check_output(["pdftotext", "-layout", str(pdf), "-"], text=True)
    return " ".join(out.split())


def main() -> None:
    roles = json.loads((ROOT / "resume/public-resumes.json").read_text())
    pins = json.loads((ROOT / "docs/project_evidence.json").read_text())
    if [role["role"] for role in roles] != ["primary"]:
        raise SystemExit("Expected one approved primary resume")
    if {p.name for p in (ROOT / "public").glob("*.pdf")} != {roles[0]["filename"]}:
        raise SystemExit("Unexpected public PDF set")
    # Confidential terms come from a CI secret so they are never committed.
    private_employer = [
        t for t in os.environ.get("CONFIDENTIAL_TERMS", "").split("|") if t.strip()
    ]
    if not private_employer:
        print("CONFIDENTIAL_TERMS not set: employer disclosure check skipped")
    for role in roles:
        name = role["filename"]
        pdf = ROOT / "public" / name
        if hashlib.sha256(pdf.read_bytes()).hexdigest() != role["sha256"]:
            raise SystemExit(f"Approved PDF byte mismatch: {name}")
        info = subprocess.check_output(["pdfinfo", str(pdf)], text=True)
        if role["pages"] != 2 or not re.search(r"^Pages:\s+2$", info, re.MULTILINE):
            raise SystemExit(f"Unexpected resume page count: {name}")
        body = text(pdf)
        required = [role["title"], *role["required_phrases"]]
        if role.get("required_project_pins"):
            for pin in pins["projects"]:
                required.extend([str(pin["passed"]), f"{pin['coverage_percent']:.2f}%"])
        for phrase in required:
            if phrase not in body:
                raise SystemExit(f"Missing {phrase}: {name}")
        for pattern, message in FORBIDDEN:
            if re.search(pattern, body, re.IGNORECASE):
                raise SystemExit(f"{message}: {name}")
        if any(term.lower() in body.lower() for term in private_employer):
            raise SystemExit(f"Confidential employer disclosed: {name}")
        urls = subprocess.check_output(["pdfinfo", "-url", str(pdf)], text=True)
        expected = list(role["required_urls"])
        if role.get("required_project_pins"):
            expected.extend(pin["assessment_url"] for pin in pins["projects"])
        for url in expected:
            if url not in urls:
                raise SystemExit(f"Missing clickable PDF URL: {name}: {url}")
        bbox = subprocess.check_output(["pdftotext", "-bbox", str(pdf), "-"], text=True)
        for word in ET.fromstring(bbox).iter("{http://www.w3.org/1999/xhtml}word"):
            if (
                float(word.attrib["xMin"]) < 40
                or float(word.attrib["xMax"]) > 572
                or float(word.attrib["yMin"]) < 15
                or float(word.attrib["yMax"]) > 780
            ):
                raise SystemExit(f"PDF word exceeds safe page margins: {name}")
        print(f"{name}: exact bytes, claims, links and layout verified")


if __name__ == "__main__":
    main()
