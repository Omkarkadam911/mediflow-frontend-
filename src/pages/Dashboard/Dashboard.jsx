import { useMemo } from 'react';
import StatCard from '../../components/common/StatCard';
import StockLineChart from '../../components/charts/StockLineChart';
import UsageBarChart from '../../components/charts/UsageBarChart';
import { medicines, stockTrend, monthlyUsage, recentActivity } from '../../data/mockData';

const activityColors = {
  update: 'bg-blue-100 text-blue-600',
  alert: 'bg-red-100 text-red-600',
  add: 'bg-green-100 text-green-600',
};

export default function Dashboard() {
  const stats = useMemo(() => {
    const total = medicines.length;
    const lowStock = medicines.filter((m) => m.status === 'Low Stock').length;
    const outOfStock = medicines.filter((m) => m.status === 'Out of Stock').length;
    const totalValue = medicines.reduce((sum, m) => sum + m.quantity * m.price, 0);
    const now = new Date();
    const in60Days = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000);
    const expiringSoon = medicines.filter((m) => new Date(m.expiry) <= in60Days).length;
    return { total, lowStock, outOfStock, totalValue, expiringSoon };
  }, []);

  const topMeds = useMemo(() =>
    [...medicines].sort((a, b) => b.quantity - a.quantity).slice(0, 5),
  []);

  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Medicines" value={stats.total} subtitle="Active SKUs" color="blue" icon="💊" />
        <StatCard title="Low Stock Alerts" value={stats.lowStock} subtitle={`${stats.outOfStock} out of stock`} color="yellow" icon="⚠️" />
        <StatCard title="Total Stock Value" value={`$${stats.totalValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}`} subtitle="Across all medicines" color="green" icon="💰" />
        <StatCard title="Expiring Soon" value={stats.expiringSoon} subtitle="Within 60 days" color="red" icon="📅" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Stock Trend — Last 7 Days</h3>
          <StockLineChart data={stockTrend} />
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Usage (Units)</h3>
          <UsageBarChart data={monthlyUsage} />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Top Medicines */}
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Top Medicines by Stock</h3>
          <div className="space-y-3">
            {topMeds.map((med) => (
              <div key={med.id} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium text-gray-700 truncate">{med.name}</p>
                    <span className="text-xs text-gray-500 ml-2 shrink-0">{med.quantity.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="bg-blue-500 h-1.5 rounded-full"
                      style={{ width: `${Math.min((med.quantity / 4000) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <span className={`text-xs font-medium px-2 py-1 rounded-md shrink-0 ${activityColors[activity.type]}`}>
                  {activity.action}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 truncate">{activity.item}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
