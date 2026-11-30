export function Sparkline({
  color = '#2563eb',
  points = [2, 3, 1, 5, 4, 7, 5, 9, 7],
}: {
  color?: string;
  points?: number[];
}) {
  const coordinates = points
    .map((value, index) => `${(index / (points.length - 1)) * 100},${32 - value * 3}`)
    .join(' ');

  return (
    <svg viewBox="0 0 100 34" className="h-9 w-full" preserveAspectRatio="none" aria-label="Trend chart" role="img">
      <polyline points={coordinates} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
