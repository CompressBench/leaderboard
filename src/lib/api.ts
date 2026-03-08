import type { LeaderboardResponse, SubmissionDetail } from "./types";
import { db } from "./db";

// Server-side: query Turso directly (used by SSR pages)
export async function fetchLeaderboard(params?: {
  rate?: string;
  limit?: number;
  offset?: number;
}): Promise<LeaderboardResponse> {
  const limit = Math.min(params?.limit ?? 50, 200);
  const offset = params?.offset ?? 0;
  const rate = params?.rate;

  let orderCol = "cbv2_final";
  if (rate === "0.25") orderCol = "cbv2_025";
  else if (rate === "0.50" || rate === "0.5") orderCol = "cbv2_050";
  else if (rate === "0.70" || rate === "0.7") orderCol = "cbv2_070";

  const result = await db.execute({
    sql: `SELECT id, method, provider, cbv2_final,
            cbv2_025, cbv2_050, cbv2_070,
            trs_avg, cir_avg, sps_avg, sfs_avg, ces_avg,
            total_cases, submitted_at
     FROM submissions
     WHERE is_latest = 1 AND is_public = 1
     ORDER BY ${orderCol} DESC
     LIMIT ? OFFSET ?`,
    args: [limit, offset],
  });

  const countResult = await db.execute(
    "SELECT COUNT(*) as total FROM submissions WHERE is_latest = 1 AND is_public = 1"
  );

  return {
    entries: result.rows as unknown as LeaderboardResponse["entries"],
    total: Number(countResult.rows[0]?.total) || 0,
    limit,
    offset,
  };
}

export async function fetchSubmission(id: string): Promise<SubmissionDetail> {
  const result = await db.execute({
    sql: `SELECT id, method, provider, cbv2_final,
            cbv2_025, cbv2_050, cbv2_070,
            trs_avg, cir_avg, sps_avg, sfs_avg, ces_avg,
            metrics_by_rate, metrics_by_category,
            cases, total_cases, client_metadata, submitted_at
     FROM submissions WHERE id = ?`,
    args: [id],
  });

  if (result.rows.length === 0) {
    throw new Error("Submission not found");
  }

  const row = result.rows[0];

  const rankResult = await db.execute({
    sql: "SELECT COUNT(*) as rank FROM submissions WHERE is_latest = 1 AND cbv2_final > ?",
    args: [row.cbv2_final],
  });
  const rank = (Number(rankResult.rows[0]?.rank) || 0) + 1;

  return {
    ...row,
    metrics_by_rate: row.metrics_by_rate
      ? JSON.parse(row.metrics_by_rate as string)
      : null,
    metrics_by_category: row.metrics_by_category
      ? JSON.parse(row.metrics_by_category as string)
      : null,
    cases: row.cases ? JSON.parse(row.cases as string) : null,
    client_metadata: row.client_metadata
      ? JSON.parse(row.client_metadata as string)
      : null,
    rank,
  } as unknown as SubmissionDetail;
}
