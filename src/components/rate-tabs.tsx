"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const RATES = [
  { value: "all", label: "All Rates" },
  { value: "0.25", label: "@0.25" },
  { value: "0.50", label: "@0.50" },
  { value: "0.70", label: "@0.70" },
];

export function RateTabs({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList>
        {RATES.map((r) => (
          <TabsTrigger key={r.value} value={r.value} className="text-sm">
            {r.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
