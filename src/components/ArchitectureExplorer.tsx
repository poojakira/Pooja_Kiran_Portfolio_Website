"use client";

import { useState } from "react";
import type { ProjectItem } from "@/data/resume";

type Stage = { title: string; detail: string; category: string };

const stages: Record<ProjectItem["id"], readonly Stage[]> = {
  mcp: [
    { title: "Request editor", category: "Input", detail: "The local workbench accepts a bounded MCP tool request so an operator can inspect what is being requested." },
    { title: "Input boundary", category: "Trust boundary", detail: "Loopback binding and exact Host and Origin checks restrict the documented local browser entry point." },
    { title: "Policy + proxy", category: "Decision", detail: "The canonical PolicyEngine and StdioMCPProxy evaluate permitted tool calls before invoking the fixed first-party fixture." },
    { title: "Tool execution", category: "Action", detail: "The allowed path targets a fixed first-party server in a disposable workspace. This is not arbitrary-server OS isolation." },
    { title: "Receipts + state", category: "Observation", detail: "Tool receipts and workspace state distinguish policy decisions from observed execution, failure or non-invocation." },
    { title: "Evidence report", category: "Output", detail: "The workbench exposes execution outcomes and provenance, preserving uncertainty where execution cannot be confirmed." }
  ],
  iam: [
    { title: "Policy input", category: "Input", detail: "Supply bounded identity-policy JSON and optionally trust-policy JSON to the local review studio." },
    { title: "Bounded parser", category: "Validation", detail: "Parse supported policy structures within explicit input bounds before static analysis." },
    { title: "Static analyzer", category: "Analysis", detail: "Twenty-four static checks identify policy and trust concerns. One additional live-context check is distinct; static results do not establish effective AWS permissions." },
    { title: "Statement evidence", category: "Observation", detail: "Map findings to exact policy statements so reviewers can inspect the underlying evidence." },
    { title: "Compare changes", category: "Decision support", detail: "Edit the supplied policy and compare before-and-after findings without needing AWS credentials in the local studio." },
    { title: "SARIF export", category: "Output", detail: "Export schema-validated SARIF 2.1.0 for human review. Findings are review signals, not confirmed exploit paths." }
  ],
  supply: [
    { title: "Artifact input", category: "Input", detail: "The local inspector accepts one or two bounded model artifacts for static review." },
    { title: "Format bounds", category: "Validation", detail: "Apply upload and format constraints before passing supported artifacts to the inspection worker." },
    { title: "Static worker", category: "Analysis", detail: "Inspect artifacts without executing model code or deserializing them into a model runtime." },
    { title: "Metadata + hashes", category: "Observation", detail: "Collect supported file, metadata and structural evidence to make artifact differences reviewable." },
    { title: "Compare artifacts", category: "Decision support", detail: "Present side-by-side differences and concern evidence. Static similarity does not prove behavioral equivalence." },
    { title: "Findings export", category: "Output", detail: "Export checksummed findings and explicit limits. Independent closing security review remains blocked." }
  ],
  automotive: [
    { title: "Synthetic events", category: "Input", detail: "Import bounded synthetic FHIR AuditEvent JSON through the authenticated local API; this is not real clinical data." },
    { title: "Normalize", category: "Validation", detail: "Normalize the supported subset while retaining unsupported or missing semantics as explicit limitations." },
    { title: "Detect + correlate", category: "Analysis", detail: "Apply the canonical detector and correlation logic to the case's allowed threshold; findings are not proof of malicious intent." },
    { title: "Persist evidence", category: "Observation", detail: "Store cases, datasets and run reports in PostgreSQL for later inspection." },
    { title: "Challenge rule", category: "Decision support", detail: "Change the allowed threshold and rerun the same retained dataset to compare findings." },
    { title: "Export report", category: "Output", detail: "Reload the retained case and export a checksummed report with explicit uncertainty. The workflow is offline batch investigation." }
  ]
};

export default function ArchitectureExplorer({ project }: { project: ProjectItem }) {
  const [selected, setSelected] = useState(0);
  const items = stages[project.id];
  const stage = items[selected];
  const detailId = project.id + "-architecture-detail";
  return (
    <section className="architecture-explorer" aria-labelledby={project.id + "-architecture-heading"}>
      <div className="architecture-heading">
        <div>
          <p className="architecture-kicker">SYSTEM DESIGN / {project.id === "automotive" ? "AEGIS" : project.id.toUpperCase()}</p>
          <h4 id={project.id + "-architecture-heading"}>Explore the {project.name} architecture</h4>
        </div>
        <span className="architecture-scope">Guided walkthrough</span>
      </div>
      <p className="architecture-instruction">Select any stage to inspect its role in the system. Follow the numbered flow from input to evidence.</p>
      <div className="architecture-nodes" role="group" aria-label={project.name + " architecture stages"}>
        {items.map((item, i) => (
          <button type="button" key={item.title} aria-pressed={selected === i} aria-controls={detailId} onClick={() => setSelected(i)}>
            <span className="architecture-node-top"><span className="architecture-index">{String(i + 1).padStart(2, "0")}</span><span className="architecture-node-category">{item.category}</span></span>
            <strong>{item.title}</strong>
            <span className="architecture-node-caption">{i === items.length - 1 ? "Evidence" : "Stage " + (i + 1)}</span>
          </button>
        ))}
      </div>
      <div className="architecture-detail" id={detailId} aria-live="polite" aria-atomic="true">
        <p className="architecture-kicker">STAGE {String(selected + 1).padStart(2, "0")} / 06 · {stage.category.toUpperCase()}</p>
        <h5>{stage.title}</h5>
        <p>{stage.detail}</p>
        <div className="architecture-progress" aria-hidden="true">{items.map((item, i) => <span key={item.title} className={i <= selected ? "architecture-progress-active" : ""} />)}</div>
      </div>
      <div className="architecture-controls">
        <button type="button" disabled={selected === 0} onClick={() => setSelected(selected - 1)}>Previous</button>
        <span>{selected + 1} of {items.length}</span>
        <button type="button" disabled={selected === items.length - 1} onClick={() => setSelected(selected + 1)}>Next stage <span aria-hidden="true">→</span></button>
      </div>
      <div className="architecture-evidence">
        <p><strong>November 18, 2026 reviewed candidate</strong><br />PARTIAL · This walkthrough explains the documented architecture, not a live backend or security scan.</p>
        <a href={project.architectureUrl} target="_blank" rel="noopener noreferrer">Inspect source architecture <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
