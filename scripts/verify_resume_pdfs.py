"""Verify current public resume PDFs against canonical source and evidence."""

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
    for role in roles:
        name = role["filename"]
        pdf = ROOT / "public" / name
        info = subprocess.check_output(["pdfinfo", str(pdf)], text=True)
        pages = 2 if role.get("expanded") else 1
        if not re.search(rf"^Pages:\s+{pages}$", info, re.MULTILINE):
            raise SystemExit(f"Unexpected resume page count: {name}")
        body = " ".join(
            subprocess.check_output(
                ["pdftotext", "-layout", str(pdf), "-"], text=True
            ).split()
        )
        required = [
            role["title"],
            "Vanguard Sourcing",
            "Aug 2023 - Jul 2024",
            "Jan 2021 - Jul 2023",
            "5+ years of combined",
            "3+ years of full-time",
            "M.S., Information Technology",
            "3.87/4.00",
            "PARTIAL",
            "Nov 18, 2026",
            "Cloud Architecting",
            "Cloud Security Foundations",
            "HF independent closure blocked",
            "Aegis hosted regression passed Dec 1",
        ]
        for pin in pins["projects"]:
            required.extend([str(pin["passed"]), f"{pin['coverage_percent']:.2f}%"])
        for phrase in required:
            if phrase not in body:
                raise SystemExit(f"Missing {phrase}: {name}")
        if re.search(r"Information Technology\s*\(Security\)", body):
            raise SystemExit(f"Incorrect degree title: {name}")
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
        print(f"{name}: evidence, history, degree, links and page margins verified")


if __name__ == "__main__":
    main()
