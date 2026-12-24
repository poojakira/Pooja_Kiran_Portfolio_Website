"""Verify the four owner-approved PDFs without regenerating their contents."""

import hashlib
import json
import re
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    roles = json.loads((ROOT / "resume/public-resumes.json").read_text())
    pins = json.loads((ROOT / "docs/project_evidence.json").read_text())
    assert len(roles) == 4
    assert len({role["filename"] for role in roles}) == 4
    for role in roles:
        name = role["filename"]
        pdf = ROOT / "public" / name
        if hashlib.sha256(pdf.read_bytes()).hexdigest() != role["sha256"]:
            raise SystemExit(f"Approved PDF byte mismatch: {name}")
        info = subprocess.check_output(["pdfinfo", str(pdf)], text=True)
        pages = role["pages"]
        if pages != 2 or not re.search(rf"^Pages:\s+{pages}$", info, re.MULTILINE):
            raise SystemExit(f"Unexpected resume page count: {name}")
        body = " ".join(
            subprocess.check_output(
                ["pdftotext", "-layout", str(pdf), "-"], text=True
            ).split()
        )
        required = [
            role["title"],
            "Private Company (Confidential Employer)",
            "Aug 2023 – Jul 2024",
            "Jan 2021 – Jul 2023",
            "5+ years of combined",
            "3+ years full-time",
            "Student Worker III – IT Grader",
            "M.S., Information Technology",
            "3.87/4.00",
            ">92%",
            "30%",
            "PARTIAL",
            "Nov 18, 2026",
            "Cloud Architecting",
            "Cloud Security Foundations",
            "independent closure blocked",
            "Aegis hosted regression reproduced Dec 1",
            "No production-release claim",
        ]
        for pin in pins["projects"]:
            required.extend([str(pin["passed"]), f"{pin['coverage_percent']:.2f}%"])
        for phrase in required:
            if phrase not in body:
                raise SystemExit(f"Missing {phrase}: {name}")
        if re.search(r"Information Technology\s*\(Security\)", body):
            raise SystemExit(f"Incorrect degree title: {name}")
        if re.search(
            r"\b(?:3|three)\s+(?:distributed\s+)?(?:cross-functional\s+)?"
            r"(?:engineering\s+)?squads?\b",
            body,
            re.IGNORECASE,
        ):
            raise SystemExit(f"Unsupported squad count in approved PDF: {name}")
        if re.search(r"Honeywell|AEROSEC|Project MAX", body, re.IGNORECASE):
            raise SystemExit(f"Excluded experience: {name}")
        urls = subprocess.check_output(["pdfinfo", "-url", str(pdf)], text=True)
        expected = [
            "https://www.linkedin.com/in/poojakiran/",
            "https://github.com/poojakira",
            "https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/",
            "https://orcid.org/0009-0004-2010-9350",
            *(pin["assessment_url"] for pin in pins["projects"]),
        ]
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
        print(f"{name}: exact bytes, evidence, history, links and layout verified")


if __name__ == "__main__":
    main()
