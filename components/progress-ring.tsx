type Props = {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
  bg?: string;
};

/**
 * Hollow circular progress ring. Used on:
 *   /report/[id] progress screen (live percent, teal)
 *   /report/[id] teaser + full report (static score, red)
 */
export function ProgressRing({
  percent,
  size = 200,
  stroke = 6,
  color = '#00C49A',
  bg = 'rgba(255,255,255,.06)',
}: Props) {
  const radius = (size - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (Math.max(0, Math.min(100, percent)) / 100) * circumference;
  const center = size / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ transform: 'rotate(-90deg)' }}
    >
      <circle cx={center} cy={center} r={radius} fill="none" stroke={bg} strokeWidth={stroke} />
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        style={{
          transition: 'stroke-dasharray 1s cubic-bezier(.4,.2,.2,1)',
          filter: `drop-shadow(0 0 6px ${color}66)`,
        }}
      />
    </svg>
  );
}
