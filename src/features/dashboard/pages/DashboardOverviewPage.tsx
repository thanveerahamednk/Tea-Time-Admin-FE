import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowUp, CalendarDays, ChartNoAxesColumnIncreasing,
  CircleCheck, Coffee, Layers3, MapPin, Megaphone,
  Store, TriangleAlert, TrendingUp, Trophy, Users, Zap,
  type LucideIcon,
} from 'lucide-react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import { useErpStore } from '../../../stores/useErpStore';
import { appColors } from '../../../theme/tokens';
import { CommonFilter, type FilterConfig, type FilterValue, type SelectedFilters } from '../../../components/widgets/CommonFilter';
import { CommonDatePicker, toLocalDateKey } from '../../../components/widgets/CommonDatePicker';
import { HourlyOrdersChart } from '../components/HourlyOrdersChart';
import { SalesMixChart } from '../components/SalesMixChart';
import { demoYesterdayOrders, demoYesterdayRevenue, formatNumber } from '../dashboardData';
import './DashboardOverviewPage.css';

interface MetricCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
  comparison?: React.ReactNode;
  changePercent?: number;
}

const MetricCard = ({ title, value, icon: Icon, color, comparison, changePercent }: MetricCardProps) => (
  <article className="dashboard-metric" aria-label={title}
    style={{ '--metric-color': color } as React.CSSProperties}>
    <div className="dashboard-metric-icon"><Icon size={25} strokeWidth={1.8} /></div>
    <div className="dashboard-metric-content">
      <div className="dashboard-metric-heading"><h2>{title}</h2>
        {changePercent !== undefined && <span className={`dashboard-metric-change${changePercent < 0 ? ' is-down' : ''}`}
          aria-label={`${Math.abs(changePercent).toFixed(1)}% ${changePercent < 0 ? 'decrease' : 'increase'} compared to yesterday`}>
          {changePercent < 0 ? <ArrowDown size={10} /> : <ArrowUp size={10} />}{Math.abs(changePercent).toFixed(1)}%
        </span>}
      </div><strong className="dashboard-metric-value">{value}</strong>
      {comparison && <p className="dashboard-metric-comparison">{comparison}</p>}
    </div>
  </article>
);

export const DashboardOverviewPage: React.FC = () => {
  const { outlets, employees, selectedOutletId, setSelectedOutletId } = useScopedErpStore();
  const networkOutletCount = useErpStore(state => state.outlets.length);
  const [today] = useState(() => toLocalDateKey(new Date()));
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>(() => ({
    outlets: selectedOutletId === 'ALL' ? [] : [selectedOutletId],
  }));
  const isToday = selectedDate === today;
  const filterGroups: FilterConfig[] = [
    { key: 'outlets', label: 'Outlets', icon: <Store size={15} />,
      options: outlets.map(outlet => ({ id: outlet.id, title: outlet.name, description: `${outlet.code} · ${outlet.city}` })) },
    { key: 'cities', label: 'Cities', icon: <MapPin size={15} />,
      options: [...new Set(outlets.map(outlet => outlet.city))].sort().map(city => ({ id: city, title: city })) },
    { key: 'formats', label: 'Outlet type', icon: <Layers3 size={15} />,
      options: [...new Set(outlets.map(outlet => outlet.format))].sort().map(format => ({ id: format, title: format })) },
    { key: 'statuses', label: 'Status', icon: <CircleCheck size={15} />,
      options: [
        { id: 'OPERATIONAL', title: 'Operational' }, { id: 'PEAK_HOURS', title: 'Peak hours' },
        { id: 'MAINTENANCE', title: 'Maintenance' }, { id: 'OFFLINE', title: 'Offline' },
      ] },
  ];
  const handleFilterChange = (key: string, values: FilterValue[]) => {
    setSelectedFilters(previous => ({ ...previous, [key]: values }));
    if (key === 'outlets') setSelectedOutletId(values.length === 1 ? String(values[0]) : 'ALL');
  };
  const clearFilters = () => { setSelectedFilters({}); setSelectedOutletId('ALL'); };
  const matchesFilter = (key: string, value: string) => !selectedFilters[key]?.length || selectedFilters[key].includes(value);
  const filteredOutlets = outlets.filter(outlet =>
    matchesFilter('outlets', outlet.id) && matchesFilter('cities', outlet.city)
    && matchesFilter('formats', outlet.format) && matchesFilter('statuses', outlet.status));
  const totalRevenue = filteredOutlets.reduce((sum, outlet) => sum + outlet.dailyRevenue, 0);
  const totalOrders = filteredOutlets.reduce((sum, outlet) => sum + outlet.ordersCountToday, 0);
  const activeOutlets = filteredOutlets.filter(outlet => outlet.status === 'OPERATIONAL' || outlet.status === 'PEAK_HOURS').length;
  const outletIds = new Set(filteredOutlets.map(outlet => outlet.id));
  const filteredEmployees = employees.filter(employee => outletIds.has(employee.outletId));
  const presentEmployees = filteredEmployees.filter(employee => employee.attendanceToday === 'PRESENT').length;
  const absentEmployees = filteredEmployees.filter(employee => employee.attendanceToday === 'ABSENT').length;
  const unknownAttendance = filteredEmployees.length - presentEmployees - absentEmployees;
  const hasNetworkHistory = filteredOutlets.length === networkOutletCount;
  const revenueChange = hasNetworkHistory ? (totalRevenue - demoYesterdayRevenue) / demoYesterdayRevenue * 100 : undefined;
  const ordersChange = hasNetworkHistory ? (totalOrders - demoYesterdayOrders) / demoYesterdayOrders * 100 : undefined;
  const averageBrewTime = filteredOutlets.length
    ? filteredOutlets.reduce((sum, outlet) => sum + outlet.averageBrewTimeMinutes, 0) / filteredOutlets.length : 0;
  const topBranches = [...filteredOutlets].sort((a, b) => b.dailyRevenue - a.dailyRevenue).slice(0, 5);
  const dateLabel = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${selectedDate}T12:00:00`));

  return (
    <div className="performance-dashboard" aria-label="Restaurant performance dashboard" style={{
      '--dashboard-primary': appColors.primary, '--dashboard-border': appColors.dashboardBorder,
      '--dashboard-surface': appColors.paper, '--dashboard-text': appColors.text,
    } as React.CSSProperties}>
      <section className="dashboard-toolbar" aria-label="Dashboard filters">
        <CommonFilter filters={filterGroups} selectedFilters={selectedFilters}
          onFilterChange={handleFilterChange} onClearAll={clearFilters} />
        <CommonDatePicker label="Performance date" value={selectedDate} onChange={setSelectedDate} maxDate={today} />
      </section>

      {!isToday ? <section className="dashboard-empty" role="status">
        <CalendarDays size={36} /><h2>No performance data for this date</h2>
        <p>There are no recorded results for {dateLabel}.</p>
        <button onClick={() => setSelectedDate(today)}>Back to today</button>
      </section> : filteredOutlets.length === 0 ? <section className="dashboard-empty" role="status">
        <Store size={36} /><h2>No outlets match these filters</h2>
        <p>Remove a filter or clear your selection to see your outlets.</p>
        <button onClick={clearFilters}>Clear filters</button>
      </section> : <>
        <section className="dashboard-metrics" aria-label="Key performance indicators">
          <MetricCard title="Revenue" value={`AED ${formatNumber(totalRevenue)}`} icon={TrendingUp} color={appColors.primary}
            comparison={`Yesterday: ${hasNetworkHistory ? `AED ${formatNumber(demoYesterdayRevenue)}` : '—'}`} changePercent={revenueChange} />
          <MetricCard title="Teas & Orders" value={formatNumber(totalOrders)} icon={Coffee} color="#e79000"
            comparison={`Yesterday: ${hasNetworkHistory ? formatNumber(demoYesterdayOrders) : '—'}`} changePercent={ordersChange} />
          <MetricCard title="Outlets" value={formatNumber(filteredOutlets.length)} icon={Store} color="#16a34a"
            comparison={<><span className="dashboard-count-positive">Open {activeOutlets}</span><span className="dashboard-count-negative">Closed {filteredOutlets.length - activeOutlets}</span></>} />
          <MetricCard title="Avg. Ticket Time" value={`${averageBrewTime.toFixed(1)} min`} icon={Zap} color="#008bfa" />
          <MetricCard title="Employees" value={formatNumber(filteredEmployees.length)} icon={Users} color={appColors.accent}
            comparison={<><span className="dashboard-count-positive">Present {presentEmployees}</span><span className="dashboard-count-negative">Absent {absentEmployees}</span>
              {unknownAttendance > 0 && <span>Unrecorded {unknownAttendance}</span>}</>} />
        </section>

        <div className="dashboard-lower-grid">
          <section className="dashboard-panel dashboard-leaderboard" aria-labelledby="leaderboard-title">
            <div className="dashboard-panel-header">
              <div className="dashboard-heading-group"><Trophy size={18} className="dashboard-heading-icon" /><h2 id="leaderboard-title">Top Outlets</h2></div>
              <Link to="/outlets" className="dashboard-all-outlets">View all <ArrowRight size={13} /></Link>
            </div>
            <div className="dashboard-table-scroll">
              <table className="dashboard-branch-table">
                <caption className="dashboard-sr-only">Top outlets ranked by today's revenue in the selected outlet scope</caption>
                <thead><tr><th scope="col">#</th><th scope="col">Outlet</th><th scope="col">Revenue</th><th scope="col">Cups</th><th scope="col">Target</th></tr></thead>
                <tbody>{topBranches.map((branch, index) => {
                  const percent = branch.dailyTarget ? Math.round(branch.dailyRevenue / branch.dailyTarget * 100) : 0;
                  return <tr key={branch.id}>
                    <td><span className={`dashboard-rank rank-${index + 1}`}>{index + 1}</span></td>
                    <th scope="row"><span className="dashboard-branch-name" title={branch.name}>{branch.name}</span></th>
                    <td>AED {formatNumber(branch.dailyRevenue)}</td><td>{formatNumber(branch.ordersCountToday)}</td>
                    <td><span className={`dashboard-target-badge${percent < 100 ? ' below-target' : ''}`}><ArrowUp size={11} />{percent}%</span></td>
                  </tr>;
                })}</tbody>
              </table>
              {topBranches.length === 0 && <p className="dashboard-no-outlets">No outlets in this selection.</p>}
            </div>
          </section>

          <section className="dashboard-panel dashboard-sales" aria-labelledby="sales-title">
            <div className="dashboard-panel-header"><div className="dashboard-heading-group"><Layers3 size={18} className="dashboard-heading-icon" /><h2 id="sales-title">Sales Mix</h2></div></div>
            {hasNetworkHistory ? <SalesMixChart /> : <p className="dashboard-no-outlets">No sales mix data for this outlet selection.</p>}
          </section>

          <section className="dashboard-panel dashboard-insight" aria-labelledby="insight-title">
            <div className="dashboard-panel-header"><div className="dashboard-heading-group"><Megaphone size={18} className="dashboard-heading-icon" /><h2 id="insight-title">Network Insight</h2></div></div>
            {hasNetworkHistory ? <div className="dashboard-insight-callout">
              <TriangleAlert size={21} fill="#ffb318" stroke="#fff" aria-hidden="true" />
              <div><h3>Commissary</h3><p>Cardamom demand is up 18% across Dubai and the Northern Emirates.</p></div>
            </div> : <p className="dashboard-no-outlets">No insights for this outlet selection.</p>}
          </section>
        </div>
        <section className="dashboard-panel dashboard-velocity" aria-labelledby="velocity-title">
          <div className="dashboard-panel-header dashboard-velocity-header">
            <div className="dashboard-heading-group">
              <ChartNoAxesColumnIncreasing size={26} className="dashboard-heading-icon" />
              <h2 id="velocity-title">Hourly Order Velocity</h2>
            </div>
          </div>
          {hasNetworkHistory ? <HourlyOrdersChart /> : <p className="dashboard-no-outlets">No hourly data for this outlet selection.</p>}
          <div className="dashboard-chart-footer">
            <div className="dashboard-chart-legend">
              <span><i className="dashboard-swatch is-red" />Peak hours</span>
              <span><i className="dashboard-swatch is-gray" />Standard</span>
            </div>
          </div>
        </section>
      </>}
    </div>
  );
};
