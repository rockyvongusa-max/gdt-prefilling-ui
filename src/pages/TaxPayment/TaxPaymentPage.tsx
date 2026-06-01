import React from 'react';

const mockPayments = [
  { id: '1', date: '01-01-2020', type: 'Monthly', totalAmount: 500000, taxRate: 10, taxAmount: 50000, status: 'Pending' },
  { id: '2', date: '01-02-2020', type: 'Monthly', totalAmount: 600000, taxRate: 10, taxAmount: 60000, status: 'Pending' },
  { id: '3', date: '01-03-2020', type: 'Quarterly', totalAmount: 1000000, taxRate: 10, taxAmount: 100000, status: 'Paid' },
  { id: '4', date: '01-04-2020', type: 'Monthly', totalAmount: 750000, taxRate: 10, taxAmount: 75000, status: 'Paid' },
  { id: '5', date: '01-05-2020', type: 'Monthly', totalAmount: 400000, taxRate: 0, taxAmount: 0, status: 'Pending' },
];

const statusBadge: Record<string, string> = {
  Paid: 'bg-gdt-green/10 text-gdt-green border-gdt-green',
  Pending: 'bg-gdt-amber/10 text-gdt-amber border-gdt-amber',
};

const TaxPaymentPage: React.FC = () => {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gdt-navy">Tax Payment Status</h2>
        <p className="text-xs text-gdt-muted mt-0.5">Track monthly, quarterly and annual tax payment status</p>
      </div>

      {/* KPI summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Tax Payable', value: '2,350,000 R', color: 'text-gdt-navy' },
          { label: 'Total Tax Paid', value: '1,750,000 R', color: 'text-gdt-green' },
          { label: 'Total Tax Unpaid', value: '600,000 R', color: 'text-gdt-red' },
          { label: 'Payment Due Date', value: '31-12-2020', color: 'text-gdt-amber' },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white border border-gdt-border rounded-xl px-4 py-3">
            <p className="text-xs text-gdt-muted">{kpi.label}</p>
            <p className={`text-lg font-bold mt-1 ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="bg-white border border-gdt-border rounded-lg px-4 py-3 flex items-center gap-3">
        <select className="h-8 px-2 border border-gdt-border rounded-lg text-xs bg-white">
          <option>All Status</option>
          <option>Paid</option>
          <option>Pending</option>
        </select>
        <input type="text" placeholder="From date" className="h-8 px-3 border border-gdt-border rounded-lg text-xs w-32" />
        <input type="text" placeholder="To date" className="h-8 px-3 border border-gdt-border rounded-lg text-xs w-32" />
        <button className="h-8 px-4 bg-gdt-blue text-white text-xs font-medium rounded-lg">Search</button>
      </div>

      {/* Payments table */}
      <div className="bg-white border border-gdt-border rounded-xl overflow-hidden">
        <table className="w-full text-xs">
          <thead className="bg-gdt-navy text-white">
            <tr>
              <th className="text-left px-4 py-3 font-medium">No.</th>
              <th className="text-center px-4 py-3 font-medium">Date</th>
              <th className="text-center px-4 py-3 font-medium">Type</th>
              <th className="text-right px-4 py-3 font-medium">Total Amount (R)</th>
              <th className="text-center px-4 py-3 font-medium">Tax Rate %</th>
              <th className="text-right px-4 py-3 font-medium">Tax Amount (R)</th>
              <th className="text-center px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockPayments.map((p, i) => (
              <tr key={p.id} className={`border-t border-gdt-border ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 text-center text-gdt-muted">{p.date}</td>
                <td className="px-4 py-3 text-center text-gdt-muted">{p.type}</td>
                <td className="px-4 py-3 text-right text-gdt-navy">{p.totalAmount.toLocaleString()}</td>
                <td className="px-4 py-3 text-center text-gdt-muted">{p.taxRate}%</td>
                <td className="px-4 py-3 text-right font-medium text-gdt-navy">{p.taxAmount.toLocaleString()}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusBadge[p.status]}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pay Now button */}
      <div className="flex justify-end">
        <button className="h-10 px-8 bg-gdt-green text-white rounded-lg text-sm font-semibold hover:bg-gdt-green/90 shadow-lg">
          💳 Pay Now
        </button>
      </div>
    </div>
  );
};

export default TaxPaymentPage;
