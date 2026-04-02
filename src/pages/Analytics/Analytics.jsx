import StatCard from '../../components/common/StatCard';
import StockLineChart from '../../components/charts/StockLineChart';
import UsageBarChart from '../../components/charts/UsageBarChart';
import CategoryPieChart from '../../components/charts/CategoryPieChart';
import { medicines, stockTrend, monthlyUsage, categoryData } from '../../data/mockData';

export default function Analytics() {
  const totalUnits = medicines.reduce((s, m) => s + m.quantity, 0);
  const totalValue = medicines.reduce((s, m) => s + m.quantity * m.price, 0);
  const avgStock = Math.round(totalUnits / medicines.length);
  const outOfStock = medicines.filter((m) => m.status === 'Out of Stock').length;

  return (
    <div className="p-6 space-y-6">
      {/* Date Range (UI only) */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">Showing analytics for <span className="font-medium text-gray-700">All Time</span></p>
        <div className="flex gap-2">
          {['7D', '30D', '90D', 'All'].map((r) => (
            <button key={r}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${r === 'All' ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Units" value={totalUnits.toLocaleString()} subtitle="Across all medicines" color="blue" icon="📦" />
        <StatCard title="Portfolio Value" value={`$${totalValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}`} subtitle="Current stock value" color="green" icon="💰" />
        <StatCard title="Avg. Stock/Medicine" value={avgStock.toLocaleString()} subtitle="Units per SKU" color="yellow" icon="📊" />
        <StatCard title="Out of Stock" value={outOfStock} subtitle="Need restocking" color="red" icon="🚫" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Stock Levels Over Time</h3>
          <p className="text-xs text-gray-400 mb-4">Total units in inventory — last 7 days</p>
          <StockLineChart data={stockTrend} />
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Category Breakdown</h3>
          <p className="text-xs text-gray-400 mb-4">Distribution of stock by medicine category</p>
          <CategoryPieChart data={categoryData} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-1">Monthly Dispensing Volume</h3>
        <p className="text-xs text-gray-400 mb-4">Total units dispensed per month — last 7 months</p>
        <UsageBarChart data={monthlyUsage} />
      </div>

      {/* Category Table */}
      <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Category Summary</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 text-xs text-gray-500 uppercase tracking-wider">Category</th>
              <th className="text-left py-2 text-xs text-gray-500 uppercase tracking-wider">SKUs</th>
              <th className="text-left py-2 text-xs text-gray-500 uppercase tracking-wider">Total Units</th>
              <th className="text-left py-2 text-xs text-gray-500 uppercase tracking-wider">% of Stock</th>
            </tr>
          </thead>
          <tbody>
            {categoryData.map((cat) => {
              const skus = medicines.filter((m) => m.category === cat.name).length;
              const pct = ((cat.value / totalUnits) * 100).toFixed(1);
              return (
                <tr key={cat.name} className="border-b border-gray-50">
                  <td className="py-2.5 font-medium text-gray-700">{cat.name}</td>
                  <td className="py-2.5 text-gray-500">{skus}</td>
                  <td className="py-2.5 text-gray-500">{cat.value.toLocaleString()}</td>
                  <td className="py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-100 rounded-full h-1.5">
                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-gray-500 text-xs">{pct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
