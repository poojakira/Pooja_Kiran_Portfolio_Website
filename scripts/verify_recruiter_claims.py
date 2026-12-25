"""Verify active portfolio claims, immutable engineering pins and approved PDFs."""

import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
data = (ROOT / "src/data/resume.ts").read_text(encoding="utf-8-sig")
ui = (ROOT / "src/components/Portfolio.tsx").read_text(encoding="utf-8-sig")
layout = (ROOT / "src/app/layout.tsx").read_text(encoding="utf-8-sig")
explorer_path = ROOT / "src/components/ArchitectureExplorer.tsx"
active = data + ui + layout + explorer_path.read_text(encoding="utf-8")
evidence = json.loads((ROOT / "docs/project_evidence.json").read_text())
projects = json.JSONDecoder().raw_decode(data.split("projects: ", 1)[1])[0]
resumes = json.loads((ROOT / "resume/public-resumes.json").read_text())

for pattern in (
    r"Project MAX|Technical Project Assistant \| MAX",
    r"Information Technology\s*\(Security\)",
    r"96\.15|40% reduction|60% detection|100% secure|\$120K",
):
    if re.search(pattern, active, re.IGNORECASE):
        raise SystemExit("Excluded or unsupported active claim: " + pattern)

for phrase in (
    "5+ years of combined",
    "3+ years of full-time",
    "Private Company (Confidential Employer)",
    "Student Worker III – IT Grader",
    "M.S., Information Technology",
    "Cloud Architecting",
    "Cloud Security Foundations",
    "1,755",
    ">92%",
    "30%",
    "owner-reported",
    "absent legacy TestRulesModule",
    "hosted regression passed Dec 1",
    "hosted Colab execution remains unverified",
    "November 18, 2026 reviewed candidate",
    "Dr. Jayahar Sivasubramanian",
    "Smart Charge Pro",
    "<ArchitectureExplorer project={project} />",
):
    if phrase not in active:
        raise SystemExit("Missing current portfolio context: " + phrase)

if (
    "Technical Program Manager | Software Delivery, Cross-Functional Engineering"
    " & API Security"
) not in data:
    raise SystemExit("Primary identity drift")
if any(phrase in ui for phrase in ("3 squads", "item.score")):
    raise SystemExit("Retired recruiter-facing content")
experience = json.JSONDecoder().raw_decode(data.split("experience: ", 1)[1])[0]
if len(experience) != 5:
    raise SystemExit("Expected five selected experience entries")
externships = [
    item for item in experience if item["role"] == "Business & Compliance Lead"
]
if len(externships) != 1:
    raise SystemExit("Expected one explicitly identified externship")
externship = externships[0]
if (
    externship["organization"] != "Honeywell Aerospace × Arizona State University"
    or externship["dates"] != "Aug 2025 – Dec 2025"
    or "not an approved or managed budget" not in externship["detail"]
    or "$120,000 proposed implementation plan" not in " ".join(externship["bullets"])
    or "not an approved budget or actual expenditure" not in ui
    or active.count("$120,000") != 2
    or "12-month implementation roadmap" not in " ".join(externship["bullets"])
    or "AEROSEC" not in " ".join(externship["bullets"])
    or active.count("AEROSEC") != 1
    or "12-month roadmap" not in ui
    or any(
        "$120,000" in " ".join(item["bullets"])
        for item in experience
        if item is not externship
    )
):
    raise SystemExit("Externship cost claim or provenance boundary drift")
if ui.count("leadershipMetrics.map(") != 1:
    raise SystemExit("Leadership metrics must be rendered exactly once")

if len(projects) != 4 or len(evidence["projects"]) != 4:
    raise SystemExit("Expected four source-scoped project records")
for project, pin in zip(projects, evidence["projects"], strict=True):
    if project["sourceCommit"] != pin["source_commit"]:
        raise SystemExit("Project source drift: " + project["name"])
    if project["caseStudy"] != pin["assessment_url"]:
        raise SystemExit("Project evidence drift: " + project["name"])
    if project["releaseStatus"] != pin["release_decision"]:
        raise SystemExit("Project release decision drift")
    if project["releaseStatus"] != "PARTIAL":
        raise SystemExit("Unverified release status")
    if project["verificationDate"] != evidence["verification_date"]:
        raise SystemExit("Project verification date drift")
    metrics = " ".join(project["metrics"])
    if str(pin["passed"]) not in metrics:
        raise SystemExit("Project passing-test drift: " + project["name"])
    if f"{pin['coverage_percent']:.2f}%" not in metrics:
        raise SystemExit("Project coverage drift: " + project["name"])

if "BLOCKED" not in projects[2]["limitations"]:
    raise SystemExit("Independent security review blocker missing")
if sum(pin["passed"] for pin in evidence["projects"]) != 1755:
    raise SystemExit("Aggregate reviewed-candidate count drift")
if len(resumes) != 4:
    raise SystemExit("Expected four approved public resumes")
expected = {item["filename"] for item in resumes}
actual = {path.name for path in (ROOT / "public").glob("*.pdf")}
if actual != expected:
    raise SystemExit("Public PDF set differs from the approved manifest")
for item in resumes:
    name = item["filename"]
    if name not in data:
        raise SystemExit("Resume is not linked: " + name)
    body = (ROOT / "public" / name).read_bytes()
    if hashlib.sha256(body).hexdigest() != item["sha256"]:
        raise SystemExit("Approved PDF bytes changed: " + name)

print("Active portfolio evidence, release boundaries and approved PDFs verified")
