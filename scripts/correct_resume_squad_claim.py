"""PORTFOLIO-001: remove the unsupported squad count from approved resume PDFs.

The active website and scripts/verify_recruiter_claims.py no longer assert a
three-squad scope, but the four published PDFs still did. This corrects the
content streams in place.

Design constraints:
  * Preserve the supported "12+ professionals" scope.
  * Remove only the squad COUNT, which is the unsupported element.
  * Every replacement is the same length or SHORTER than the original so that
    manually-positioned ReportLab lines cannot overflow the right margin.
  * No other resume content is touched.
"""

from pathlib import Path

from pypdf import PdfReader, PdfWriter

PUBLIC = Path(__file__).resolve().parents[1] / "public"

# (original, replacement) - replacement must be <= original length
REPLACEMENTS = [
    # Professional summary (TPM resume)
    (
        b"Led three distributed engineering squads, aligning product",
        b"Led distributed engineering delivery, aligning product",
    ),
    # Experience bullets
    (
        b"92% on-time milestone delivery across 3 squads \\(12+ engineers, QA and design professionals\\)",
        b"92% on-time milestone delivery across 12+ engineers, QA and design professionals",
    ),
    (
        b"92% on-time milestone delivery across 3 squads \\(12+ professionals\\)",
        b"92% on-time milestone delivery across 12+ professionals",
    ),
    (
        b"92% on-time milestones across 3 squads \\(12+ professionals\\)",
        b"92% on-time milestones across 12+ professionals",
    ),
]

TARGETS = [
    "Pooja_Kiran_TPM_Resume.pdf",
    "Pooja_Kiran_Security_TPM_Resume.pdf",
    "Pooja_Kiran_Research_Program_Manager_Resume.pdf",
    "Pooja_Kiran_TPM_Expanded_Resume.pdf",
]


def main() -> int:
    for name in TARGETS:
        path = PUBLIC / name
        reader = PdfReader(str(path))
        writer = PdfWriter(clone_from=str(path))
        applied = []
        for page in writer.pages:
            contents = page.get_contents()
            if contents is None:
                continue
            data = contents.get_data()
            original = data
            for old, new in REPLACEMENTS:
                if old in data:
                    assert len(new) <= len(old), (name, old)
                    data = data.replace(old, new)
                    applied.append(old[:40])
            if data != original:
                contents.set_data(data)
                page.replace_contents(contents)
        if not applied:
            print(f"  no change needed: {name}")
            continue
        writer.add_metadata(reader.metadata or {})
        with open(path, "wb") as handle:
            writer.write(handle)
        print(f"  corrected {name}: {len(applied)} replacement(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
