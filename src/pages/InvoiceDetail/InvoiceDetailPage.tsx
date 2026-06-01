import React from 'react';

const mockInvoices = [
  { id: '1', invoiceNumber: 'INV2020001', date: '05-01-2020', type: 'Sales', amount: 250000, taxRate: 10, taxAmount: 25000, status: 'Unpaid' },
  { id: '2', invoiceNumber: 'INV2020002', date: '15-01-2020', type: 'Sales', amount: 1000000, taxRate: 0, taxAmount: 0, status: 'Paid' },
  { id: '3', invoiceNumber: 'INV2020003', date: '20-01-2020', type: 'Sales', amount: 500000, taxRate: 10, taxAmount: 50000, status: 'Unpaid' },
  { id: '4', invoiceNumber: 'INV2020004', date: '30-01-2020', type: 'Purchase', amount: 750000, taxRate: 5, taxAmount: 37500, status: 'Paid' },
  { id: '5', invoiceNumber: 'INV2020005', date: '01-02-2020', type: 'Sales', amount: 100000, taxRate: 0, taxAmount: 0, status: 'Unpaid' },
];

const statusBadge: Record<string, string> = {
  Paid: 'bg-gdt-green/10 text-gdt-green border-gdt-green',
  Unpaid: 'bg-gdt-red/10 text-gdt-red border-gdt-red',
};

const InvoiceDetailPage: React.FC = () => {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gdt-navy">Invoice Detail</h2>
        <p className="text-xs text-gdt-muted mt-0.5">View and manage purchase and sales invoices</p>
      </div>

      {/* Filter bar */}
      <div className="bg-white border border-gdt-border rounded-lg px-4 py-3 flex items-center gap-3 flex-wrap">
        <input placeholder="🔍 Invoice number..." className="h-8 px-3 border border-gdt-border rounded-lg text-xs w-40" />
        <select className="h-8 px-2 border border-gdt-border rounded-lg text-xs bg-white">
          <option>All Types</option>
          <option>Sales</option>
          <option>Purchase</option>
          <option>Other</option>
        </select>
        <input type="text" placeholder="From date" className="h-8 px-3 border border-gdt-border rounded-lg text-xs w-32" />
        <input type="text" placeholder="To date" className="h-8 px-3 border border-gdt-border rounded-lg text-xs w-32" />
        <button className="h-8 px-4 bg-gdt-blue text-white text-xs font-medium rounded-lg">Search</button>
      </div>

      {/* Invoice table */}
      <div className="bg-white border border-gdt-border rounded-xl overflow-hidden">
        <table className="w-full text-xs">
          <thead className="bg-gdt-navy text-white">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Invoice No.</th>
              <th className="text-center px-4 py-3 font-medium">Date</th>
              <th className="text-center px-4 py-3 font-medium">Type</th>
              <th className="text-right px-4 py-3 font-medium">Amount (R)</th>
              <th className="text-center px-4 py-3 font-medium">Tax Rate %</th>
              <th className="text-right px-4 py-3 font-medium">Tax Amount (R)</th>
              <th className="text-center px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockInvoices.map((inv, i) => (
              <tr key={inv.id} className={`border-t border-gdt-border ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <td className="px-4 py-3 font-mono text-gdt-blue">{inv.invoiceNumber}</td>
                <td className="px-4 py-3 text-center text-gdt-muted">{inv.date}</td>
                <td className="px-4 py-3 text-center text-gdt-muted">{inv.type}</td>
                <td className="px-4 py-3 text-right text-gdt-navy">{inv.amount.toLocaleString()}</td>
                <td className="px-4 py-3 text-center text-gdt-muted">{inv.taxRate}%</td>
                <td className="px-4 py-3 text-right font-medium text-gdt-navy">{inv.taxAmount.toLocaleString()}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusBadge[inv.status]}`}>
                    {inv.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50 border-t border-gdt-border">
            <tr>
              <td colSpan={3} className="px-4 py-2 text-right text-xs font-semibold text-gdt-navy">Totals:</td>
              <td className="px-4 py-2 text-right font-bold text-gdt-navy">2,600,000</td>
              <td></td>
              <td className="px-4 py-2 text-right font-bold text-gdt-navy">112,500</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default InvoiceDetailPage;
