import { fetchLeaderboard } from "@/lib/api";
import { LeaderboardClient } from "@/components/leaderboard-client";

export const dynamic = "force-dynamic";

export default async function Home() {
  let entries: Awaited<ReturnType<typeof fetchLeaderboard>>["entries"] = [];
  let total = 0;

  try {
    const data = await fetchLeaderboard({ limit: 100 });
    entries = data.entries;
    total = data.total;
  } catch {
    // API not available yet
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
          <p className="text-muted-foreground mt-1">
            Prompt compression methods ranked by CBv2 composite score across 100
            cases at 3 compression rates.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>
            <strong className="text-foreground">{total}</strong> methods
          </span>
        </div>
      </div>

      <LeaderboardClient entries={entries} />
    </div>
  );
}
