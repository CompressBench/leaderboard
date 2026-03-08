import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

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
    return NextResponse.json({ error: "Submission not found" }, { status: 404 });
  }

  const row = result.rows[0];

  // Compute rank
  const rankResult = await db.execute({
    sql: "SELECT COUNT(*) as rank FROM submissions WHERE is_latest = 1 AND cbv2_final > ?",
    args: [row.cbv2_final],
  });
  const rank = (Number(rankResult.rows[0]?.rank) || 0) + 1;

  return NextResponse.json({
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
  });
}
