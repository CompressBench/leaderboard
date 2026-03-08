"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MetricsByRate } from "@/lib/types";

const RATE_LABELS: Record<string, string> = {
  "0.25": "Heavy (25%)",
  "0.5": "Medium (50%)",
  "0.50": "Medium (50%)",
  "0.7": "Light (70%)",
  "0.70": "Light (70%)",
};

export function RateBreakdown({
  cbv2_025,
  cbv2_050,
  cbv2_070,
  metricsByRate,
}: {
  cbv2_025: number | null;
  cbv2_050: number | null;
  cbv2_070: number | null;
  metricsByRate: MetricsByRate | null;
}) {
  const rates = [
    { rate: "0.25", score: cbv2_025 },
    { rate: "0.50", score: cbv2_050 },
    { rate: "0.70", score: cbv2_070 },
  ].filter((r) => r.score != null);

  if (rates.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm font-medium text-muted-foreground mb-3">
        Score by Compression Rate
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {rates.map(({ rate, score }) => {
          const rateMetrics = metricsByRate?.[rate] || metricsByRate?.[rate.replace(/0$/, "")];
          return (
            <Card key={rate}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {RATE_LABELS[rate] || `@${rate}`}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold tabular-nums">
                  {score!.toFixed(1)}
                </p>
                {rateMetrics && (
                  <div className="mt-2 grid grid-cols-5 gap-1 text-xs text-muted-foreground">
                    {(["trs", "cir", "sps", "sfs", "ces"] as const).map((m) => (
                      <div key={m} className="text-center">
                        <div className="uppercase font-medium">{m}</div>
                        <div className="font-mono">{rateMetrics[m]?.toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
