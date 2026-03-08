"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { LeaderboardEntry } from "@/lib/types";

const COLORS = [
  "oklch(0.75 0.18 145)",
  "oklch(0.70 0.16 200)",
  "oklch(0.65 0.14 255)",
  "oklch(0.60 0.12 280)",
  "oklch(0.55 0.10 310)",
  "oklch(0.50 0.08 340)",
  "oklch(0.50 0.06 20)",
  "oklch(0.50 0.04 50)",
];

export function ScoreChart({
  entries,
  rateFilter,
}: {
  entries: LeaderboardEntry[];
  rateFilter: string;
}) {
  const getScore = (e: LeaderboardEntry) => {
    if (rateFilter === "0.25") return e.cbv2_025 ?? e.cbv2_final;
    if (rateFilter === "0.50") return e.cbv2_050 ?? e.cbv2_final;
    if (rateFilter === "0.70") return e.cbv2_070 ?? e.cbv2_final;
    return e.cbv2_final;
  };

  const data = [...entries]
    .sort((a, b) => getScore(b) - getScore(a))
    .slice(0, 15)
    .map((e) => ({
      name: e.method,
      score: Math.round(getScore(e) * 10) / 10,
    }));

  return (
    <div className="rounded-lg border border-border p-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">
        CBv2 Score Comparison
        {rateFilter !== "all" && ` @ ${rateFilter}`}
      </h3>
      <ResponsiveContainer width="100%" height={Math.max(data.length * 36, 200)}>
        <BarChart data={data} layout="vertical" margin={{ left: 100, right: 40 }}>
          <XAxis type="number" domain={[0, 100]} tick={{ fill: "#888", fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: "#ccc", fontSize: 12 }}
            width={90}
          />
          <Tooltip
            contentStyle={{
              background: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: 8,
              fontSize: 13,
            }}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
