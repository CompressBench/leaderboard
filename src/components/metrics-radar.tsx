"use client";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const METRICS = [
  { key: "trs", label: "TRS", fullName: "Task Retention" },
  { key: "cir", label: "CIR", fullName: "Critical Info Recall" },
  { key: "sps", label: "SPS", fullName: "Semantic Preservation" },
  { key: "sfs", label: "SFS", fullName: "Structural Fidelity" },
  { key: "ces", label: "CES", fullName: "Compression Efficiency" },
];

export function MetricsRadar({
  trs,
  cir,
  sps,
  sfs,
  ces,
}: {
  trs: number;
  cir: number;
  sps: number;
  sfs: number;
  ces: number;
}) {
  const data = METRICS.map((m) => ({
    metric: m.label,
    value: ({ trs, cir, sps, sfs, ces } as Record<string, number>)[m.key] ?? 0,
    fullMark: 1,
  }));

  return (
    <div className="rounded-lg border border-border p-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-2">
        Metric Profile
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data}>
          <PolarGrid stroke="#333" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: "#aaa", fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 1]}
            tick={{ fill: "#666", fontSize: 10 }}
          />
          <Radar
            dataKey="value"
            stroke="oklch(0.7 0.18 145)"
            fill="oklch(0.7 0.18 145)"
            fillOpacity={0.25}
          />
          <Tooltip
            contentStyle={{
              background: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: 8,
              fontSize: 13,
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
