import React from 'react';

export const MonochromeBarChart: React.FC<{
  data: { label: string; value: number }[];
  height?: number;
  unit?: string;
}> = ({ data, height = 130, unit = '' }) => {
  const maxVal = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-1.5" style={{ height }}>
        {data.map((item, idx) => {
          const pct = Math.round((item.value / maxVal) * 100);
          return (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
              <span className="text-[10px] tabular-nums text-[#666666]">
                {item.value > 0 ? `${item.value}${unit}` : ''}
              </span>
              <div className="w-full flex-1 flex items-end bg-[#0A0A0A] rounded-sm border border-[#1E1E1E] overflow-hidden">
                <div
                  className="w-full bg-white transition-all duration-300"
                  style={{ height: `${Math.max(item.value > 0 ? 6 : 0, pct)}%` }}
                />
              </div>
              <span className="text-[10px] text-[#A3A3A3] truncate max-w-full">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const MonochromeLineChart: React.FC<{
  points: { label: string; value: number }[];
  height?: number;
}> = ({ points, height = 120 }) => {
  if (points.length === 0) return null;
  const width = 320;
  const padX = 12;
  const padY = 14;
  const maxVal = Math.max(1, ...points.map((p) => p.value));
  const minVal = 0;

  const coords = points.map((p, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((p.value - minVal) / (maxVal - minVal || 1)) * (height - padY * 2);
    return { x, y, ...p };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPath = `M ${coords[0].x},${height - padY} L ${coords
    .map((c) => `${c.x},${c.y}`)
    .join(' L ')} L ${coords[coords.length - 1].x},${height - padY} Z`;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="#292929"
          strokeWidth="1"
        />
        <path d={areaPath} fill="rgba(255,255,255,0.08)" />
        <polyline
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polyline}
        />
        {coords.map((c, i) => (
          <circle key={i} cx={c.x} cy={c.y} r="3" fill="#FFFFFF" />
        ))}
      </svg>
      <div className="flex justify-between text-[10px] text-[#666666] px-1 mt-1">
        <span>{points[0]?.label}</span>
        <span>{points[Math.floor(points.length / 2)]?.label}</span>
        <span>{points[points.length - 1]?.label}</span>
      </div>
    </div>
  );
};
