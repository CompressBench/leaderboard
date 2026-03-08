"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreGauge } from "@/components/score-gauge";
import { MetricsRadar } from "@/components/metrics-radar";
import { RateBreakdown } from "@/components/rate-breakdown";
import { CategoryBreakdown } from "@/components/category-breakdown";
import { CaseResults } from "@/components/case-results";
import type { SubmissionDetail } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

const METRIC_INFO = [
  {
    key: "trs_avg",
    label: "TRS",
    name: "Task Retention Score",
    weight: "50%",
  },
  {
    key: "cir_avg",
    label: "CIR",
    name: "Critical Info Recall",
    weight: "20%",
  },
  {
    key: "sps_avg",
    label: "SPS",
    name: "Semantic Preservation",
    weight: "10%",
  },
  {
    key: "sfs_avg",
    label: "SFS",
    name: "Structural Fidelity",
    weight: "10%",
  },
  {
    key: "ces_avg",
    label: "CES",
    name: "Compression Efficiency",
    weight: "10%",
  },
];

export function SubmissionClient({
  submission: s,
}: {
  submission: SubmissionDetail;
}) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{s.method}</h1>
            {s.provider && (
              <Badge variant="secondary" className="text-sm">
                {s.provider}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground mt-1">
            Rank #{s.rank} &middot;{" "}
            {formatDistanceToNow(new Date(s.submitted_at + "Z"), {
              addSuffix: true,
            })}{" "}
            &middot; {s.total_cases} cases
          </p>
        </div>
        <a
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          &larr; Back to leaderboard
        </a>
      </div>

      {/* Score + Radar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col items-center justify-center rounded-lg border border-border p-6">
          <ScoreGauge score={s.cbv2_final} size={200} />
        </div>
        <MetricsRadar
          trs={s.trs_avg ?? 0}
          cir={s.cir_avg ?? 0}
          sps={s.sps_avg ?? 0}
          sfs={s.sfs_avg ?? 0}
          ces={s.ces_avg ?? 0}
        />
      </div>

      {/* 5 Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {METRIC_INFO.map((m) => {
          const val = s[m.key as keyof SubmissionDetail] as number | null;
          return (
            <Card key={m.key}>
              <CardHeader className="pb-1">
                <CardTitle className="text-xs text-muted-foreground">
                  {m.label}{" "}
                  <span className="text-muted-foreground/60">({m.weight})</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl font-bold tabular-nums font-mono">
                  {val?.toFixed(3) ?? "-"}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {m.name}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Rate Breakdown */}
      <RateBreakdown
        cbv2_025={s.cbv2_025}
        cbv2_050={s.cbv2_050}
        cbv2_070={s.cbv2_070}
        metricsByRate={s.metrics_by_rate}
      />

      {/* Category Breakdown */}
      <CategoryBreakdown metricsByCategory={s.metrics_by_category} />

      {/* Case Results */}
      {s.cases && s.cases.length > 0 && <CaseResults cases={s.cases} />}
    </div>
  );
}
