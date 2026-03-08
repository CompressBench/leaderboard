import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = Math.min(parseInt(searchParams.get("limit") || "50"), 200);
  const offset = parseInt(searchParams.get("offset") || "0");
  const rate = searchParams.get("rate");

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

  return NextResponse.json({
    entries: result.rows,
    total: Number(countResult.rows[0]?.total) || 0,
    limit,
    offset,
  });
}
