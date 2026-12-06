import { useState } from 'react';
import { categorySales, formatCompact, formatNumber } from '../dashboardData';

export const SalesMixChart = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = categorySales.reduce((sum, item) => sum + item.revenue, 0);
  const active = activeIndex === null ? null : categorySales[activeIndex];
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="dashboard-sales-content">
      <div className="dashboard-donut" onMouseLeave={() => setActiveIndex(null)}>
        <svg viewBox="0 0 180 180" role="img" aria-label={`Menu category sales mix. Total sales AED ${formatNumber(total)}.`}>
          <circle cx="90" cy="90" r={radius} fill="none" stroke="#f3eee9" strokeWidth="25" />
          <g transform="rotate(-90 90 90)">
            {categorySales.map((item, index) => {
              const offset = categorySales.slice(0, index).reduce((sum, category) => sum + category.share, 0);
              return <circle key={item.name} cx="90" cy="90" r={radius} fill="none" stroke={item.color}
                strokeWidth={activeIndex === index ? 29 : 25}
                strokeDasharray={`${(item.share / 100) * circumference - 1.5} ${circumference}`}
                strokeDashoffset={-(offset / 100) * circumference}
                opacity={activeIndex === null || activeIndex === index ? 1 : 0.35}
                onMouseEnter={() => setActiveIndex(index)}>
                <title>{item.name}: {item.share}%, AED {formatNumber(item.revenue)}</title>
              </circle>;
            })}
          </g>
        </svg>
        <div className="dashboard-donut-center" aria-live="polite">
          <span>AED</span><strong>{formatCompact(active?.revenue ?? total)}</strong>
          <span>{active ? `${active.share}% of sales` : 'Total Sales'}</span>
        </div>
      </div>
      <ul className="dashboard-sales-legend">
        {categorySales.map((item, index) => <li key={item.name} tabIndex={0}
          onMouseEnter={() => setActiveIndex(index)} onMouseLeave={() => setActiveIndex(null)}
          onFocus={() => setActiveIndex(index)} onBlur={() => setActiveIndex(null)}
          className={activeIndex === index ? 'is-highlighted' : ''}>
          <span className="dashboard-category-dot" style={{ background: item.color }} />
          <span className="dashboard-category-name">{item.name}</span>
          <strong>{item.share}%</strong>
        </li>)}
      </ul>
    </div>
  );
};
