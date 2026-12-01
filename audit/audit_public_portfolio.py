"""Read-only, source-pinned portfolio inventory and static consistency audit."""
from __future__ import annotations

import ast
import hashlib
import json
import posixpath
import re
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
REFS = {
    "poojakira": "848ff87ace24ed88fd68c18ce40d9071802f536b",
    "mcp-agent-security-gateway": "842e54c61cb1110226a2d58523f8aaf271d983d8",
    "aws-agent-identity-guard": "a99248bdd082c833ff1d216958392cfef1890738",
    "hf-model-provenance-scanner": "7fc15fff00a792648ff753c539f5316b983ba2bb",
    "attack-detection-engine": "dd1dd228b2ed5ea36f5dc785bc4bb5cb1200a807"
}
LINK = re.compile(r"!?\[[^\]\n]*\]\(([^)\s]+)\)")
SHA = re.compile(r"[0-9a-f]{40}")
BINARY = {".pdf", ".png", ".jpg", ".jpeg", ".webp", ".zip", ".gz", ".ico"}
OWNER = "poojakira"


def git(directory, *args):
    return subprocess.check_output(
        ["git", "-C", str(directory), *args], stderr=subprocess.PIPE
    )


def inspect(directory, name, commit):
    tree = git(directory, "ls-tree", "-rz", "--full-tree", commit)
    records = {}
    for entry in tree.split(b"\0"):
        if not entry:
            continue
        meta, raw_path = entry.split(b"\t", 1)
        mode, kind, sha = meta.decode().split()
        if kind == "blob":
            records[raw_path.decode("utf-8", errors="replace")] = (mode, sha)
    directories = {
        posixpath.dirname(path) for path in records if posixpath.dirname(path)
    }
    for path in tuple(directories):
        while "/" in path:
            path = posixpath.dirname(path)
            directories.add(path)
    findings = []
    inventory = []
    for path, (mode, sha) in sorted(records.items()):
        raw = git(directory, "cat-file", "blob", sha)
        item = {
            "path": path,
            "sha256": hashlib.sha256(raw).hexdigest(),
            "bytes": len(raw),
            "mode": mode,
        }
        inventory.append(item)
        if Path(path).suffix.lower() in BINARY or b"\x00" in raw:
            item["kind"] = "binary"
            continue
        try:
            content = raw.decode("utf-8-sig")
        except UnicodeDecodeError:
            item["kind"] = "non-UTF8"
            continue
        item["kind"] = "text"
        item["lines"] = len(content.splitlines())
        suffix = Path(path).suffix.lower()
        try:
            if suffix == ".py":
                ast.parse(content, filename=path)
            elif suffix == ".svg":
                ET.fromstring(content)
            elif suffix == ".json":
                json.loads(content)
        except (SyntaxError, ET.ParseError, json.JSONDecodeError) as exc:
            findings.append(
                {
                    "path": path,
                    "line": getattr(exc, "lineno", None),
                    "kind": "parse-review",
                    "detail": type(exc).__name__,
                }
            )
        if suffix != ".md":
            continue
        fenced = False
        for number, line in enumerate(content.splitlines(), 1):
            if line.lstrip().startswith(("```", "~~~")):
                fenced = not fenced
                continue
            if fenced:
                continue
            for match in LINK.finditer(line):
                target = match.group(1)
                if target.startswith(("#", "http:", "https:", "mailto:")):
                    continue
                split = urlsplit(target)
                if split.scheme or split.netloc or not split.path:
                    continue
                relative = posixpath.normpath(
                    posixpath.join(posixpath.dirname(path), unquote(split.path))
                )
                if relative not in records and relative not in directories:
                    findings.append(
                        {
                            "path": path,
                            "line": number,
                            "kind": "relative-link-review",
                            "target": target,
                        }
                    )
    return {
        "repository": name,
        "commit": commit,
        "files": len(inventory),
        "text_files": sum(x["kind"] == "text" for x in inventory),
        "text_lines": sum(x.get("lines", 0) for x in inventory),
        "inventory": inventory,
        "findings": findings,
    }


def main():
    report = []
    with tempfile.TemporaryDirectory() as tmp:
        for name, commit in REFS.items():
            if not SHA.fullmatch(commit):
                raise ValueError("Expected immutable source commit")
            directory = Path(tmp) / name
            directory.mkdir()
            git(directory, "init", "-q")
            git(
                directory, "remote", "add", "origin",
                f"https://github.com/{OWNER}/{name}.git",
            )
            git(directory, "fetch", "--depth=1", "--no-tags", "origin", commit)
            actual = git(directory, "rev-parse", "FETCH_HEAD").decode().strip()
            if actual != commit:
                raise RuntimeError("Pinned commit mismatch")
            report.append(inspect(directory, name, commit))
        current = git(ROOT, "rev-parse", "HEAD").decode().strip()
        report.append(inspect(ROOT, "Pooja_Kiran_Portfolio_Website", current))
    destination = ROOT / "portfolio-assurance-report.json"
    destination.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    for item in report:
        print(
            f"{item['repository']}: {item['files']} files; "
            f"{item['text_files']} UTF-8 text files; {item['text_lines']} lines; "
            f"{len(item['findings'])} static review findings"
        )
    print("Inventory and static parsing completed; findings require human review.")
    print("No external repository source was executed; this is not semantic certification.")


if __name__ == "__main__":
    main()
