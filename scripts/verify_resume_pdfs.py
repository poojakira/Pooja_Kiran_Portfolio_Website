"""Verify current public resume PDFs against canonical source and evidence."""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    roles = json.loads((ROOT / "resume/public-resumes.json").read_text())
    pins = json.loads((ROOT / "docs/project_evidence.json").read_text())
    assert len(roles) == 3
    for role in roles:
        name = role["filename"]
        pdf = ROOT / "public" / name
        info = subprocess.check_output(["pdfinfo", str(pdf)], text=True)
        if not re.search(r"^Pages:\s+[12]$", info, re.MULTILINE):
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
            "3+ years",
            "M.S., Information Technology",
            "3.87/4.00",
            "PARTIAL",
            "Nov 18, 2026",
            "Cloud Architecting",
            "Cloud Security Foundations",
            "HF independent closure blocked",
            "Aegis hosted CI unverified",
        ]
        for pin in pins["projects"]:
            required.extend(
                [str(pin["passed"]), f"{pin['coverage_percent']:.2f}%"]
            )
        for phrase in required:
            if phrase not in body:
                raise SystemExit(f"Missing {phrase}: {name}")
        if re.search(r"Information Technology\s*\(Security\)", body):
            raise SystemExit(f"Incorrect degree title: {name}")
        print(f"{name}: project evidence, professional history and degree verified")


if __name__ == "__main__":
    main()
