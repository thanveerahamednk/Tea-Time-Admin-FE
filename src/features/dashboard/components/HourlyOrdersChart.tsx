import { useEffect, useId, useRef, useState } from 'react';
import { Tooltip } from '@mui/material';
import { hourlyOrders, formatNumber } from '../dashboardData';

export const HourlyOrdersChart = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [chartHeight, setChartHeight] = useState(177);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      setChartHeight(Math.max(165, Math.round(entry.contentRect.height)));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  const id = useId().replaceAll(':', '');
  const redId = `hourly-red-${id}`;
  const grayId = `hourly-gray-${id}`;
  const plot = { left: 43, top: 24, width: 1150, height: chartHeight - 52 };
  const columnWidth = plot.width / hourlyOrders.length;

  return (
    <div className="dashboard-chart-scroll" ref={containerRef} role="region" aria-label="Hourly orders chart, scroll horizontally on small screens" tabIndex={0}>
      <svg className="dashboard-hourly-chart" viewBox={`0 0 1200 ${chartHeight}`} preserveAspectRatio="none" role="img"
        aria-label="Network hourly cups from 06:00 to 04:00. The highest volume is 5,350 cups at 20:00.">
        <defs>
          <linearGradient id={redId} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ff343d" /><stop offset="1" stopColor="#ed0718" /></linearGradient>
          <linearGradient id={grayId} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d6dee6" /><stop offset="1" stopColor="#c6d1dc" /></linearGradient>
        </defs>
        {[0, 1000, 2000, 3000, 4000, 5000, 6000].map(value => {
          const y = plot.top + plot.height * (1 - value / 6000);
          return <g key={value}>
            <line x1={plot.left} x2={plot.left + plot.width} y1={y} y2={y} stroke="#eaeaf0" strokeWidth="0.8" />
            <text x={plot.left - 10} y={y + 4} textAnchor="end" className="dashboard-axis-label">{value === 0 ? '0' : `${(value / 1000).toFixed(1)}k`}</text>
          </g>;
        })}
        <line x1={plot.left} x2={plot.left} y1={plot.top} y2={plot.top + plot.height} stroke="#eaeaf0" />
        {hourlyOrders.map((item, index) => {
          const height = (item.cups / 6000) * plot.height;
          const x = plot.left + index * columnWidth + 7;
          const y = plot.top + plot.height - height;
          const peak = item.cups > 4000;
          return <Tooltip key={item.hour} title={`${item.hour}: ${formatNumber(item.cups)} cups${peak ? ' · Peak rush' : ''}`} arrow>
            <g className="dashboard-bar" tabIndex={0} aria-label={`${item.hour}, ${formatNumber(item.cups)} cups`}>
              <path d={`M${x},${plot.top + plot.height} V${y + 7} Q${x},${y} ${x + 7},${y} H${x + columnWidth - 21} Q${x + columnWidth - 14},${y} ${x + columnWidth - 14},${y + 7} V${plot.top + plot.height} Z`}
                fill={`url(#${peak ? redId : grayId})`} />
              <text x={x + (columnWidth - 14) / 2} y={y - 9} textAnchor="middle" className={`dashboard-bar-value${peak ? ' is-peak' : ''}`}>{(item.cups / 1000).toFixed(1)}k</text>
              <text x={x + (columnWidth - 14) / 2} y={plot.top + plot.height + 21} textAnchor="middle" className={`dashboard-axis-label${peak ? ' is-peak-hour' : ''}`}>{item.hour}</text>
            </g>
          </Tooltip>;
        })}
      </svg>
    </div>
  );
};
