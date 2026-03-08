"use client";

import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { CaseResult } from "@/lib/types";

export function CaseResults({ cases }: { cases: CaseResult[] }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [rateFilter, setRateFilter] = useState("all");

  const categories = useMemo(
    () => ["all", ...new Set(cases.map((c) => c.category))],
    [cases]
  );
  const rates = useMemo(
    () => ["all", ...new Set(cases.map((c) => String(c.rate)))],
    [cases]
  );

  const filtered = useMemo(
    () =>
      cases.filter((c) => {
        if (search && !c.case_id.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (categoryFilter !== "all" && c.category !== categoryFilter)
          return false;
        if (rateFilter !== "all" && String(c.rate) !== rateFilter) return false;
        return true;
      }),
    [cases, search, categoryFilter, rateFilter]
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
        <h3 className="text-sm font-medium text-muted-foreground">
          Case Results ({filtered.length}/{cases.length})
        </h3>
        <div className="flex gap-2 ml-auto">
          <input
            type="text"
            placeholder="Search case ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 rounded-md border border-input bg-transparent px-3 text-sm placeholder:text-muted-foreground"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-8 rounded-md border border-input bg-transparent px-2 text-sm"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All categories" : c}
              </option>
            ))}
          </select>
          <select
            value={rateFilter}
            onChange={(e) => setRateFilter(e.target.value)}
            className="h-8 rounded-md border border-input bg-transparent px-2 text-sm"
          >
            {rates.map((r) => (
              <option key={r} value={r}>
                {r === "all" ? "All rates" : `@${r}`}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="rounded-lg border border-border overflow-auto max-h-[600px]">
        <Table>
          <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur">
            <TableRow>
              <TableHead>Case</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Rate</TableHead>
              <TableHead className="text-right">CBv2</TableHead>
              <TableHead className="text-right">TRS</TableHead>
              <TableHead className="text-right">CIR</TableHead>
              <TableHead className="text-center">Correct</TableHead>
              <TableHead className="text-right">Tokens</TableHead>
              <TableHead className="text-right">ms</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((c, i) => (
              <TableRow key={`${c.case_id}-${c.rate}-${i}`} className="text-sm">
                <TableCell className="font-mono text-xs">
                  {c.case_id}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {c.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums">
                  {c.rate}
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums font-medium">
                  {c.cbv2.toFixed(1)}
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums">
                  {c.trs.toFixed(3)}
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums">
                  {c.cir.toFixed(3)}
                </TableCell>
                <TableCell className="text-center">
                  {c.task_correct ? (
                    <span className="text-green-500">Y</span>
                  ) : (
                    <span className="text-red-400">N</span>
                  )}
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
                  {c.compressed_tokens}/{c.original_tokens}
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
                  {c.compression_ms.toFixed(0)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
