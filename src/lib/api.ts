import type { LeaderboardResponse, SubmissionDetail } from "./types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.compressbench.ai";

export async function fetchLeaderboard(params?: {
  rate?: string;
  sort?: string;
  limit?: number;
  offset?: number;
}): Promise<LeaderboardResponse> {
  const url = new URL(`${API_URL}/api/leaderboard`);
  if (params?.rate) url.searchParams.set("rate", params.rate);
  if (params?.sort) url.searchParams.set("sort", params.sort);
  if (params?.limit) url.searchParams.set("limit", String(params.limit));
  if (params?.offset) url.searchParams.set("offset", String(params.offset));

  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Leaderboard fetch failed: ${res.status}`);
  return res.json();
}

export async function fetchSubmission(id: string): Promise<SubmissionDetail> {
  const res = await fetch(`${API_URL}/api/leaderboard/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Submission fetch failed: ${res.status}`);
  return res.json();
}

export async function fetchMethods(): Promise<
  { method: string; provider: string; cbv2_final: number; submission_count: number }[]
> {
  const res = await fetch(`${API_URL}/api/methods`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Methods fetch failed: ${res.status}`);
  const data = await res.json();
  return data.methods;
}
