// Read-only compatibility entry point. Never overwrite the owner-selected PDFs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const resumes = JSON.parse(fs.readFileSync(path.join(root, "resume/public-resumes.json"), "utf8"));
if (resumes.length !== 1 || resumes[0].role !== "primary") throw new Error("Expected exactly one approved primary PDF");
for (const resume of resumes) {
  const bytes = fs.readFileSync(path.join(root, "public", resume.filename));
  const sha = createHash("sha256").update(bytes).digest("hex");
  if (sha !== resume.sha256) throw new Error("Approved PDF byte mismatch: " + resume.filename);
  console.log(resume.filename + ": approved bytes verified");
}
