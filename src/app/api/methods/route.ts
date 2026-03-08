import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const result = await db.execute(
    `SELECT method, provider, cbv2_final, submitted_at,
            COUNT(*) as submission_count
     FROM submissions
     WHERE is_latest = 1 AND is_public = 1
     GROUP BY method, provider
     ORDER BY cbv2_final DESC`
  );

  return NextResponse.json({ methods: result.rows });
}
