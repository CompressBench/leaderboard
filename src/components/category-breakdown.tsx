"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const CATEGORY_LABELS: Record<string, string> = {
  code_context: "Code Context",
  chat_history: "Chat History",
  structured_data: "Structured Data",
  documentation: "Documentation",
  mixed: "Mixed",
};

export function CategoryBreakdown({
  metricsByCategory,
}: {
  metricsByCategory: Record<string, Record<string, number>> | null;
}) {
  if (!metricsByCategory || Object.keys(metricsByCategory).length === 0)
    return null;

  const categories = Object.entries(metricsByCategory);

  return (
    <div>
      <h3 className="text-sm font-medium text-muted-foreground mb-3">
        Score by Category
      </h3>
      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Category</TableHead>
              <TableHead className="text-right">CBv2</TableHead>
              <TableHead className="text-right">TRS</TableHead>
              <TableHead className="text-right">CIR</TableHead>
              <TableHead className="text-right">SPS</TableHead>
              <TableHead className="text-right">SFS</TableHead>
              <TableHead className="text-right">CES</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map(([cat, metrics]) => (
              <TableRow key={cat}>
                <TableCell className="font-medium">
                  {CATEGORY_LABELS[cat] || cat}
                </TableCell>
                <TableCell className="text-right font-mono text-sm tabular-nums font-medium">
                  {metrics.cbv2?.toFixed(1) ?? "-"}
                </TableCell>
                {(["trs", "cir", "sps", "sfs", "ces"] as const).map((m) => (
                  <TableCell
                    key={m}
                    className="text-right font-mono text-sm tabular-nums"
                  >
                    {metrics[m]?.toFixed(3) ?? "-"}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
