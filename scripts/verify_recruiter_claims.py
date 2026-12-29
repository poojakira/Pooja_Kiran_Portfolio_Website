"""Verify active portfolio claims, immutable engineering pins and approved PDFs."""

import hashlib
import json
import os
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
experience = json.JSONDecoder().raw_decode(data.split("experience: ", 1)[1])[0]
resumes = json.loads((ROOT / "resume/public-resumes.json").read_text())
HEADLINE = (
    "Security Product Management | AI Security, Identity & Access Management (IAM) | "
    "Architecture & Product Decisions"
)
# The approved PDF remains immutable until the owner authorizes a replacement.
APPROVED_RESUME_HEADLINE = (
    "Technical Program Manager | Product Management, AI Security & Partner Enablement"
)


def fail(message: str) -> None:
    raise SystemExit(message)


for pattern in (
    r"main is unchanged|decide what ships first|I own final approval",
    r"Project MAX|Technical Project Assistant \| MAX",
    r"Information Technology\s*\(Security\)",
    r"\bM\.S\.,?\s+(?:in\s+)?Information Technology",
    r"96\.15|40% reduction|60% detection|100% secure|\$120K",
    r"Bharadwaj\b",
    r"\u2014",
    r"enterprise-scale|market leader|proven track record",
):
    if re.search(pattern, active, re.IGNORECASE):
        fail("Excluded or unsupported active claim: " + pattern)
terms = [t for t in os.environ.get("CONFIDENTIAL_TERMS", "").split("|") if t.strip()]
if not terms:
    print("CONFIDENTIAL_TERMS not set: employer disclosure check skipped")
if any(term.lower() in active.lower() for term in terms):
    fail("Confidential employer disclosed in active content")

for phrase in (
    "3+ years of industry experience",
    "Private Company (Confidential Employer)",
    "Student Worker III – IT Grader",
    "AI Security & Governance (Contributor)",
    "Master of Science in Information Technology",
    "Aug 2024 – May 2026",
    "Cloud Architecting",
    "Cloud Security Foundations",
    "1,755",
    ">92%",
    "30%",
    "Candidate-reported",
    "Partner-verified",
    "External collaboration verification available upon request.",
    "did not test whether the partner's detector finds real attacks",
    "was not a production deployment",
    "not an approved budget, actual spending, funding received or savings",
    "unpublished",
    "I do not claim final approval authority",
    "absent legacy TestRulesModule",
    "hosted regression passed Dec 1",
    "hosted Colab execution remains unverified",
    "Dr. Jayahar Sivasubramanian",
    "Smart Charge Pro",
    "IOSR-JCE · July–August 2023 · Author",
    "DOI 10.9790/0661-2504010108",
    "https://www.iosrjournals.org/iosr-jce/papers/Vol25-issue4/Ser-1/A2504010108.pdf",
    "07_46S_SPP_Sanctioned_Projects.pdf#page=111",
    "₹6,000 for team project 46S_BE_5506",
    "AWS Academy Graduate - Cloud Architecting - Training Badge",
    "AWS Academy Graduate - Cloud Security Foundations - Training Badge",
    "<ArchitectureExplorer project={project} />",
):
    if phrase not in active:
        fail("Missing current portfolio context: " + phrase)

if f'headline: "{HEADLINE}"' not in data:
    fail("Primary identity drift")
if "Product Manager" in " ".join(item["role"] for item in experience):
    fail("Experience must not list a Product Manager employment title")
if any(phrase in ui for phrase in ("3 squads", "item.score")):
    fail("Retired recruiter-facing content")
if len(experience) != 6:
    fail("Expected six experience entries matching the primary resume")
for item in experience:
    if len(item["bullets"]) != 3:
        fail("Each experience entry must have three bullets: " + item["role"])
eps = [item for item in experience if item["organization"] == "EPS Research"]
if len(eps) != 1 or eps[0]["role"] != "AI Security & Governance (Contributor)":
    fail("EPS Research designation drift")
externship = [i for i in experience if i["role"] == "Business & Compliance Lead"]
if (
    len(externship) != 1
    or externship[0]["organization"] != "Honeywell Aerospace × Arizona State University"
    or "not an approved or managed budget" not in externship[0]["detail"]
    or "$120,000 proposed first-year implementation plan"
    not in " ".join(externship[0]["bullets"])
):
    fail("Externship cost claim or provenance boundary drift")
for match in re.finditer(r"\$120,000", data):
    window = data[max(0, match.start() - 80) : match.end() + 80].lower()
    if "propos" not in window:
        fail("$120,000 appears without proposal context")

outcomes = re.findall(r'evidence: "([^"]+)"', data.split("export const outcomes", 1)[1])
if len(outcomes) != 6 or outcomes.count("Partner-verified") != 1:
    fail("Outcome attribution drift: exactly one partner-verified outcome expected")
if "Engineering verification" in outcomes:
    fail("Test counts must not be presented as professional outcomes")
case_ids = re.findall(r'^    id: "(\w+)",$', data, re.MULTILINE)
if case_ids[:5] != ["partner", "delivery", "gateway", "discovery", "governance"]:
    fail("Check the five featured case studies and order")

if len(projects) != 4 or len(evidence["projects"]) != 4:
    fail("Expected four source-scoped project records")
for project, pin in zip(projects, evidence["projects"], strict=True):
    if project["sourceCommit"] != pin["source_commit"]:
        fail("Project source drift: " + project["name"])
    if project["caseStudy"] != pin["assessment_url"]:
        fail("Project evidence drift: " + project["name"])
    if project["releaseStatus"] != pin["release_decision"]:
        fail("Project release decision drift")
    if project["releaseStatus"] != "PARTIAL":
        fail("Unverified release status")
    if project["verificationDate"] != evidence["verification_date"]:
        fail("Project verification date drift")
    metrics = " ".join(project["metrics"])
    if str(pin["passed"]) not in metrics:
        fail("Project passing-test drift: " + project["name"])
    if f"{pin['coverage_percent']:.2f}%" not in metrics:
        fail("Project coverage drift: " + project["name"])
if "BLOCKED" not in projects[2]["limitations"]:
    fail("Independent security review blocker missing")
if sum(pin["passed"] for pin in evidence["projects"]) != 1755:
    fail("Aggregate reviewed-candidate count drift")

if [r["role"] for r in resumes] != ["primary"]:
    fail("Expected only the approved primary resume")
if resumes[0]["title"] != APPROVED_RESUME_HEADLINE:
    fail("Approved primary resume headline drift")
if "resumeDownloads[0].filename" not in ui:
    fail("Primary resume link must use the first approved download")
downloads = re.findall(r'"filename": "([^"]+)"', data.split("resumeDownloads", 1)[1])
if downloads != [r["filename"] for r in resumes]:
    fail("Resume download order differs from the approved manifest")
expected = {item["filename"] for item in resumes}
actual = {path.name for path in (ROOT / "public").glob("*.pdf")}
if actual != expected:
    fail("Public PDF set differs from the approved manifest")
for item in resumes:
    body = (ROOT / "public" / item["filename"]).read_bytes()
    if hashlib.sha256(body).hexdigest() != item["sha256"]:
        fail("Approved PDF bytes changed: " + item["filename"])

print("Active portfolio evidence, release boundaries and approved PDFs verified")
