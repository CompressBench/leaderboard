"use client";

export function ScoreBar({
  score,
  max = 100,
  className = "",
}: {
  score: number;
  max?: number;
  className?: string;
}) {
  const pct = Math.min((score / max) * 100, 100);
  const hue = Math.round((pct / 100) * 120); // 0=red, 120=green

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="h-2 w-20 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${pct}%`,
            backgroundColor: `oklch(0.7 0.15 ${hue})`,
          }}
        />
      </div>
      <span className="text-sm font-mono font-medium tabular-nums">
        {score.toFixed(1)}
      </span>
    </div>
  );
}
