export interface LeaderboardEntry {
  id: string;
  method: string;
  provider: string;
  cbv2_final: number;
  cbv2_025: number | null;
  cbv2_050: number | null;
  cbv2_070: number | null;
  trs_avg: number | null;
  cir_avg: number | null;
  sps_avg: number | null;
  sfs_avg: number | null;
  ces_avg: number | null;
  total_cases: number;
  submitted_at: string;
}

export interface LeaderboardResponse {
  entries: LeaderboardEntry[];
  total: number;
  limit: number;
  offset: number;
}

export interface MetricsByRate {
  [rate: string]: {
    trs: number;
    cir: number;
    sps: number;
    sfs: number;
    ces: number;
    cbv2: number;
  };
}

export interface CaseResult {
  case_id: string;
  category: string;
  rate: number;
  method: string;
  trs: number;
  cir: number;
  sps: number;
  sfs: number;
  ces: number;
  cbv2: number;
  task_answer: string;
  task_correct: boolean;
  original_tokens: number;
  compressed_tokens: number;
  compression_ms: number;
}

export interface SubmissionDetail {
  id: string;
  method: string;
  provider: string;
  cbv2_final: number;
  cbv2_025: number | null;
  cbv2_050: number | null;
  cbv2_070: number | null;
  trs_avg: number | null;
  cir_avg: number | null;
  sps_avg: number | null;
  sfs_avg: number | null;
  ces_avg: number | null;
  metrics_by_rate: MetricsByRate | null;
  metrics_by_category: Record<string, Record<string, number>> | null;
  cases: CaseResult[] | null;
  total_cases: number;
  client_metadata: Record<string, unknown> | null;
  submitted_at: string;
  rank: number;
}
