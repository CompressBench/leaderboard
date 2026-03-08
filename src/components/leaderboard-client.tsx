"use client";

import { useState } from "react";
import { RateTabs } from "@/components/rate-tabs";
import { LeaderboardTable } from "@/components/leaderboard-table";
import { ScoreChart } from "@/components/score-chart";
import type { LeaderboardEntry } from "@/lib/types";

export function LeaderboardClient({
  entries,
}: {
  entries: LeaderboardEntry[];
}) {
  const [rate, setRate] = useState("all");

  return (
    <div className="space-y-6">
      <RateTabs value={rate} onChange={setRate} />
      <LeaderboardTable entries={entries} rateFilter={rate} />
      {entries.length > 0 && <ScoreChart entries={entries} rateFilter={rate} />}
    </div>
  );
}
