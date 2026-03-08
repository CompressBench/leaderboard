export default function AboutPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          About CompressBench
        </h1>
        <p className="text-muted-foreground mt-2">
          An open benchmark for evaluating prompt compression methods.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What is CBv2?</h2>
        <p className="text-muted-foreground leading-relaxed">
          CBv2 (CompressBench v2) is a composite quality score that measures how
          well a compression method preserves the usefulness of prompts.
          It evaluates 100 diverse cases across 5 categories at 3 compression
          rates (0.25, 0.50, 0.70), producing 300 evaluations per method.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Scoring Formula</h2>
        <div className="rounded-lg border border-border p-4 bg-muted/30 font-mono text-sm">
          CBv2 = 100 &times; TRS<sup>0.50</sup> &times; CIR<sup>0.20</sup>{" "}
          &times; SPS<sup>0.10</sup> &times; SFS<sup>0.10</sup> &times;
          CES<sup>0.10</sup>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          Final score = mean(CBv2@0.25, CBv2@0.50, CBv2@0.70)
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Metrics</h2>
        <div className="space-y-2">
          {[
            {
              label: "TRS — Task Retention Score (50%)",
              desc: "Can a downstream LLM still solve the original task after compression? Binary pass/fail per case, averaged.",
            },
            {
              label: "CIR — Critical Information Recall (20%)",
              desc: "Are all critical information units (functions, numbers, flags, URLs) preserved in the compressed text?",
            },
            {
              label: "SPS — Semantic Preservation Score (10%)",
              desc: "Semantic similarity between original and compressed text measured by embedding cosine similarity.",
            },
            {
              label: "SFS — Structural Fidelity Score (10%)",
              desc: "Are structural elements (code blocks, JSON, YAML, tables, headers, lists) preserved after compression?",
            },
            {
              label: "CES — Compression Efficiency Score (10%)",
              desc: "Did the method actually compress to the requested rate? Penalizes over- and under-compression.",
            },
          ].map((m) => (
            <div key={m.label} className="rounded-lg border border-border p-3">
              <h3 className="font-medium text-sm">{m.label}</h3>
              <p className="text-sm text-muted-foreground mt-1">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Categories</h2>
        <p className="text-muted-foreground leading-relaxed">
          100 benchmark cases span 5 categories: Code Context (20), Chat
          History (20), Structured Data (20), Documentation (20), and Mixed
          (20). Each category tests different aspects of compression quality.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Hard Constraints</h2>
        <ul className="list-disc pl-5 text-muted-foreground space-y-1">
          <li>TRS &lt; 0.85 &rarr; 50% score penalty</li>
          <li>
            CIR &lt; 0.80 &rarr; flagged as information-lossy (no penalty)
          </li>
          <li>Structure required but invalid &rarr; case score = 0</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Submit Your Method</h2>
        <div className="rounded-lg border border-border p-4 bg-muted/30 space-y-2 text-sm font-mono">
          <p>pip install compressbench</p>
          <p>compressbench register</p>
          <p>compressbench run --method http --endpoint YOUR_URL</p>
          <p>compressbench submit results/result_http_*.json</p>
        </div>
      </section>
    </div>
  );
}
