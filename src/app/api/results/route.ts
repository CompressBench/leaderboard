import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { validateToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await validateToken(
    req.headers.get("X-CompressBench-Token")
  );
  if (!auth.valid) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const data = await req.json();

  // Basic validation
  if (!data.method || typeof data.cbv2_final !== "number") {
    return NextResponse.json(
      { error: "Missing required fields: method, cbv2_final" },
      { status: 400 }
    );
  }

  const submissionId = data.submission_id || crypto.randomUUID();
  const provider = data.provider ?? "";

  // Extract per-rate scores
  const cbv2_025 = data.cbv2_by_rate?.["0.25"] ?? null;
  const cbv2_050 =
    data.cbv2_by_rate?.["0.5"] ?? data.cbv2_by_rate?.["0.50"] ?? null;
  const cbv2_070 =
    data.cbv2_by_rate?.["0.7"] ?? data.cbv2_by_rate?.["0.70"] ?? null;

  // Compute average metrics across rates
  const metricsByRate = data.metrics_by_rate ?? {};
  const rateKeys = Object.keys(metricsByRate);
  const avgMetric = (key: string) => {
    if (rateKeys.length === 0) return null;
    const sum = rateKeys.reduce(
      (acc: number, r: string) => acc + (metricsByRate[r]?.[key] ?? 0),
      0
    );
    return sum / rateKeys.length;
  };

  // Mark previous submissions for this method+provider as not latest
  await db.execute({
    sql: "UPDATE submissions SET is_latest = 0 WHERE method = ? AND provider = ? AND token_id = ?",
    args: [data.method, provider, auth.tokenId],
  });

  // Insert new submission
  await db.execute({
    sql: `INSERT INTO submissions
      (id, token_id, method, provider, cbv2_final,
       cbv2_025, cbv2_050, cbv2_070,
       trs_avg, cir_avg, sps_avg, sfs_avg, ces_avg,
       metrics_by_rate, metrics_by_category, cases, total_cases,
       client_metadata, submitted_at, is_public, is_latest)
    VALUES (?, ?, ?, ?, ?,  ?, ?, ?,  ?, ?, ?, ?, ?,  ?, ?, ?, ?,  ?, datetime('now'), 1, 1)`,
    args: [
      submissionId,
      auth.tokenId,
      data.method,
      provider,
      data.cbv2_final,
      cbv2_025,
      cbv2_050,
      cbv2_070,
      avgMetric("trs"),
      avgMetric("cir"),
      avgMetric("sps"),
      avgMetric("sfs"),
      avgMetric("ces"),
      JSON.stringify(metricsByRate),
      data.metrics_by_category
        ? JSON.stringify(data.metrics_by_category)
        : null,
      data.cases ? JSON.stringify(data.cases) : null,
      data.cases?.length ?? 0,
      data.metadata ? JSON.stringify(data.metadata) : null,
    ],
  });

  // Compute rank
  const rankResult = await db.execute({
    sql: "SELECT COUNT(*) as rank FROM submissions WHERE is_latest = 1 AND cbv2_final > ?",
    args: [data.cbv2_final],
  });
  const rank = (Number(rankResult.rows[0]?.rank) || 0) + 1;

  const totalResult = await db.execute(
    "SELECT COUNT(*) as total FROM submissions WHERE is_latest = 1"
  );
  const total = Number(totalResult.rows[0]?.total) || 1;
  const percentile = Math.round(((total - rank) / total) * 1000) / 10;

  return NextResponse.json(
    {
      status: "accepted",
      submission_id: submissionId,
      rank,
      percentile,
      leaderboard_url: `https://compressbench.ai/submission/${submissionId}`,
    },
    { status: 201 }
  );
}
