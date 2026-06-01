import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const kpiCards = [
  { label: 'Total Tax-Declaring Enterprises', value: '100', color: 'blue' as const },
  { label: 'Total Tax Revenue', value: '100,000,000 R', color: 'green' as const },
  { label: 'Recurring Revenue', value: '10,000,000 R', color: 'amber' as const },
  { label: 'Pending Tax Amount', value: '500,000 R', color: 'red' as const },
];

const barData = [
  { name: 'Jan', value: 85 },
  { name: 'Feb', value: 60 },
  { name: 'Mar', value: 100 },
  { name: 'Apr', value: 45 },
  { name: 'May', value: 120 },
  { name: 'Jun', value: 50 },
];

const pieData = [
  { name: 'Paid', value: 79, color: '#22c55e' },
  { name: 'Unpaid', value: 21, color: '#ef4444' },
];

const colorMap: Record<string, string> = {
  blue: 'bg-gdt-blue/10 border-gdt-blue',
  green: 'bg-gdt-green/10 border-gdt-green',
  amber: 'bg-gdt-amber/10 border-gdt-amber',
  red: 'bg-gdt-red/10 border-gdt-red',
};

const DashboardPage: React.FC = () => {
  return (
    <div className="p-6 space-y-5">
      {/* Page title */}
      <div>
        <h2 className="text-lg font-semibold text-gdt-navy">Summary Report (Dashboard)</h2>
        <p className="text-xs text-gdt-muted mt-0.5">Overview of tax declaring enterprises and revenue</p>
      </div>

      {/* Filter bar */}
      <div className="bg-white border border-gdt-border rounded-lg px-4 py-3 flex items-center gap-3 flex-wrap">
        <select className="h-8 px-2 border border-gdt-border rounded-lg text-xs text-gdt-muted bg-white">
          <option>All Tax Branches</option>
          <option>Tuol Kork</option>
          <option>Chamkar Mon</option>
          <option>Doun Penh</option>
        </select>
        <input
          type="text"
          placeholder="From: 01-2020"
          className="h-8 px-3 border border-gdt-border rounded-lg text-xs w-28"
        />
        <input
          type="text"
          placeholder="To: 12-2020"
          className="h-8 px-3 border border-gdt-border rounded-lg text-xs w-28"
        />
        <button className="h-8 px-4 bg-gdt-blue text-white text-xs font-medium rounded-lg hover:bg-gdt-blue/90">
          Search
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-xl border-2 p-4 ${colorMap[kpi.color]}`}
          >
            <p className="text-xs text-gdt-muted mb-1">{kpi.label}</p>
            <p className="text-2xl font-bold text-gdt-navy">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Bar Chart */}
        <div className="bg-white border border-gdt-border rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gdt-navy mb-3">Monthly Tax Revenue</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={barData} margin={{ top: 4, right: 4, bottom: 0, left: -15 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#757575' }} />
              <YAxis tick={{ fontSize: 11, fill: '#757575' }} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e0e0e0', fontSize: 12 }}
                formatter={(v: unknown) => [`${v}M R`, 'Revenue']}
              />
              <Bar dataKey="value" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut Chart */}
        <div className="bg-white border border-gdt-border rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gdt-navy mb-3">Tax-Declaring Enterprises Status</h3>
          <div className="flex items-center">
            <ResponsiveContainer width="55%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #e0e0e0', fontSize: 12 }}
                  formatter={(v: unknown) => [`${v} enterprises`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ background: item.color }} />
                  <div>
                    <p className="text-sm font-semibold text-gdt-navy">{item.value} {item.name}</p>
                    <p className="text-xs text-gdt-muted">{Math.round(item.value / 100 * 100)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods Breakdown */}
      <div className="bg-white border border-gdt-border rounded-xl p-4">
        <h3 className="text-sm font-semibold text-gdt-navy mb-3">Payment Methods Breakdown</h3>
        <div className="flex items-center gap-12">
          <ResponsiveContainer width={100} height={100}>
            <PieChart>
              <Pie
                data={[{ name: 'Direct', value: 70 }, { name: 'Online', value: 30 }]}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={45}
                dataKey="value"
              >
                <Cell fill="#4a9eed" />
                <Cell fill="#8b5cf6" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-gdt-blue" />
              <p className="text-xs text-gdt-navy">Direct: <strong>70M R</strong> / 80 enterprises</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-gdt-purple" />
              <p className="text-xs text-gdt-navy">Online: <strong>30M R</strong> / 20 enterprises</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
