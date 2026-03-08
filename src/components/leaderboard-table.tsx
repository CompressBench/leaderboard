"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScoreBar } from "@/components/score-bar";
import type { LeaderboardEntry } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

type SortKey =
  | "cbv2_final"
  | "trs_avg"
  | "cir_avg"
  | "sps_avg"
  | "sfs_avg"
  | "ces_avg";

export function LeaderboardTable({
  entries,
  rateFilter,
}: {
  entries: LeaderboardEntry[];
  rateFilter: string;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("cbv2_final");
  const [sortDesc, setSortDesc] = useState(true);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDesc(!sortDesc);
    } else {
      setSortKey(key);
      setSortDesc(true);
    }
  };

  // Determine which CBv2 to show based on rate filter
  const getCbv2 = (e: LeaderboardEntry) => {
    if (rateFilter === "0.25") return e.cbv2_025 ?? e.cbv2_final;
    if (rateFilter === "0.50") return e.cbv2_050 ?? e.cbv2_final;
    if (rateFilter === "0.70") return e.cbv2_070 ?? e.cbv2_final;
    return e.cbv2_final;
  };

  const sorted = [...entries].sort((a, b) => {
    const aVal = (sortKey === "cbv2_final" ? getCbv2(a) : a[sortKey]) ?? 0;
    const bVal = (sortKey === "cbv2_final" ? getCbv2(b) : b[sortKey]) ?? 0;
    return sortDesc ? bVal - aVal : aVal - bVal;
  });

  const SortableHead = ({
    label,
    field,
  }: {
    label: string;
    field: SortKey;
  }) => (
    <TableHead
      className="cursor-pointer select-none hover:text-foreground transition-colors text-right"
      onClick={() => handleSort(field)}
    >
      {label}
      {sortKey === field && (
        <span className="ml-1">{sortDesc ? "\u2193" : "\u2191"}</span>
      )}
    </TableHead>
  );

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-12 text-center">#</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Provider</TableHead>
            <SortableHead label="CBv2" field="cbv2_final" />
            <SortableHead label="TRS" field="trs_avg" />
            <SortableHead label="CIR" field="cir_avg" />
            <SortableHead label="SPS" field="sps_avg" />
            <SortableHead label="SFS" field="sfs_avg" />
            <SortableHead label="CES" field="ces_avg" />
            <TableHead className="text-right">Cases</TableHead>
            <TableHead className="text-right">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.length === 0 && (
            <TableRow>
              <TableCell colSpan={11} className="text-center py-12 text-muted-foreground">
                No submissions yet. Run{" "}
                <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                  compressbench submit
                </code>{" "}
                to add yours.
              </TableCell>
            </TableRow>
          )}
          {sorted.map((entry, i) => (
            <TableRow
              key={entry.id}
              className="hover:bg-muted/30 transition-colors"
            >
              <TableCell className="text-center font-mono text-muted-foreground">
                {i + 1}
              </TableCell>
              <TableCell>
                <Link
                  href={`/submission/${entry.id}`}
                  className="font-medium hover:underline"
                >
                  {entry.method}
                </Link>
              </TableCell>
              <TableCell>
                {entry.provider ? (
                  <Badge variant="secondary" className="text-xs">
                    {entry.provider}
                  </Badge>
                ) : (
                  <span className="text-muted-foreground text-xs">-</span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <ScoreBar score={getCbv2(entry)} />
              </TableCell>
              <TableCell className="text-right font-mono text-sm tabular-nums">
                {entry.trs_avg?.toFixed(3) ?? "-"}
              </TableCell>
              <TableCell className="text-right font-mono text-sm tabular-nums">
                {entry.cir_avg?.toFixed(3) ?? "-"}
              </TableCell>
              <TableCell className="text-right font-mono text-sm tabular-nums">
                {entry.sps_avg?.toFixed(3) ?? "-"}
              </TableCell>
              <TableCell className="text-right font-mono text-sm tabular-nums">
                {entry.sfs_avg?.toFixed(3) ?? "-"}
              </TableCell>
              <TableCell className="text-right font-mono text-sm tabular-nums">
                {entry.ces_avg?.toFixed(3) ?? "-"}
              </TableCell>
              <TableCell className="text-right font-mono text-sm text-muted-foreground">
                {entry.total_cases}
              </TableCell>
              <TableCell className="text-right text-sm text-muted-foreground whitespace-nowrap">
                {formatDistanceToNow(new Date(entry.submitted_at + "Z"), {
                  addSuffix: true,
                })}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
