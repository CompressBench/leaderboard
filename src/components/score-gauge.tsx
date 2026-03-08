"use client";

export function ScoreGauge({
  score,
  label = "CBv2",
  size = 160,
}: {
  score: number;
  label?: string;
  size?: number;
}) {
  const pct = Math.min(score / 100, 1);
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r;
  const arc = circ * 0.75; // 270 degrees
  const offset = arc * (1 - pct);
  const hue = Math.round(pct * 120);

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={8}
          strokeDasharray={`${arc} ${circ}`}
          strokeDashoffset={0}
          strokeLinecap="round"
          className="text-muted/30"
          transform={`rotate(135 ${size / 2} ${size / 2})`}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`oklch(0.7 0.18 ${hue})`}
          strokeWidth={8}
          strokeDasharray={`${arc} ${circ}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(135 ${size / 2} ${size / 2})`}
          className="transition-all duration-700"
        />
        <text
          x={size / 2}
          y={size / 2 - 4}
          textAnchor="middle"
          className="fill-foreground text-3xl font-bold"
          style={{ fontSize: size * 0.2 }}
        >
          {score.toFixed(1)}
        </text>
        <text
          x={size / 2}
          y={size / 2 + size * 0.12}
          textAnchor="middle"
          className="fill-muted-foreground text-sm"
          style={{ fontSize: size * 0.09 }}
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
