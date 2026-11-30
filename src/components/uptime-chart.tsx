import { useId } from "react";

/** Deterministic uptime samples (percent) for the decorative chart. */
const SAMPLES = [
  99.62, 99.62, 99.62, 99.6, 99.6, 99.6, 99.62, 99.62, 99.84, 99.84, 99.84, 99.84,
  99.84, 99.84, 99.82, 99.82, 99.84, 99.84, 99.84, 99.8, 99.8, 99.8, 99.84, 99.84,
  99.84, 99.84, 99.78, 99.78, 99.8, 99.8, 99.84, 99.84, 99.84, 99.82, 99.82, 99.86,
  99.86, 99.8, 99.8, 99.84, 99.84, 99.88, 99.88, 99.84, 99.84, 99.84, 99.82, 99.82,
];

const MIN = 98.5;
const MAX = 100;

type Props = {
  width: number;
  height: number;
  /** Show y-axis percentages and x-axis times. */
  axes?: boolean;
  className?: string;
};

export function UptimeChart({ width, height, axes = false, className = "" }: Props) {
  const gradientId = useId();
  const left = axes ? 40 : 0;
  const bottom = axes ? 22 : 0;
  const top = axes ? 6 : 0;
  const plotW = width - left;
  const plotH = height - bottom - top;

  const x = (i: number) => left + (i / (SAMPLES.length - 1)) * plotW;
  const y = (v: number) => top + ((MAX - v) / (MAX - MIN)) * plotH;

  // Stepped line: hold each value, then jump.
  let line = `M ${x(0)} ${y(SAMPLES[0])}`;
  for (let i = 1; i < SAMPLES.length; i++) {
    const mid = (x(i - 1) + x(i)) / 2;
    line += ` L ${mid} ${y(SAMPLES[i - 1])} L ${mid} ${y(SAMPLES[i])} L ${x(i)} ${y(SAMPLES[i])}`;
  }
  const area = `${line} L ${x(SAMPLES.length - 1)} ${top + plotH} L ${x(0)} ${top + plotH} Z`;

  const ticks = [100, 99.5, 99, 98.5];
  const times = ["12 AM", "3 AM", "6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label="Uptime over the last 24 hours, holding above 99.6%"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {axes &&
        ticks.map((t) => (
          <g key={t}>
            <line
              x1={left}
              x2={width}
              y1={y(t)}
              y2={y(t)}
              stroke="currentColor"
              strokeOpacity="0.08"
            />
            <text x={0} y={y(t) + 3} fontSize="9" fill="currentColor" fillOpacity="0.55">
              {t.toFixed(1)}%
            </text>
          </g>
        ))}

      <path d={area} fill={`url(#${gradientId})`} />
      <path d={line} fill="none" stroke="#3b82f6" strokeWidth="1.5" />

      {axes &&
        times.map((t, i) => (
          <text
            key={t}
            x={left + 10 + (i / (times.length - 1)) * (plotW - 30)}
            y={height - 4}
            fontSize="9"
            fill="currentColor"
            fillOpacity="0.55"
            textAnchor="middle"
          >
            {t}
          </text>
        ))}
    </svg>
  );
}
