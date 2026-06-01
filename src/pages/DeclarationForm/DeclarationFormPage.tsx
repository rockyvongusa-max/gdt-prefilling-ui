import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const tabs = ['Monthly', 'Quarterly', 'Annual'];

const mockGoods = [
  { id: '1', description: 'Coffee Bean (Arabica)', unit: 'kg', quantity: 500, unitPrice: 12000, taxRate: 0, taxAmount: 0 },
  { id: '2', description: 'Coffee Cup', unit: 'piece', quantity: 2000, unitPrice: 3000, taxRate: 10, taxAmount: 600000 },
  { id: '3', description: 'Milk (UHT)', unit: 'liter', quantity: 200, unitPrice: 8000, taxRate: 0, taxAmount: 0 },
];

const DeclarationFormPage: React.FC = () => {
  const [tab, setTab] = useState<'Monthly' | 'Quarterly' | 'Annual'>('Monthly');
  const { register } = useForm();

  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gdt-navy">Tax Declaration</h2>
        <p className="text-xs text-gdt-muted mt-0.5">Submit monthly, quarterly, or annual tax declarations</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setTab(t as typeof tab)}
            className={`px-5 py-2 rounded-lg text-xs font-medium transition-colors ${
              tab === t ? 'bg-gdt-navy text-white' : 'bg-white border border-gdt-border text-gdt-muted hover:bg-gray-50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Form card */}
      <div className="bg-white border border-gdt-border rounded-xl p-5 space-y-4">
        {/* Period + Branch */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gdt-muted mb-1">Declaration Period</label>
            <input {...register('period')} defaultValue="01-2020" className="w-full h-9 px-3 border border-gdt-border rounded-lg text-xs" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gdt-muted mb-1">Tax Branch</label>
            <select {...register('branch')} className="w-full h-9 px-3 border border-gdt-border rounded-lg text-xs bg-white">
              <option>002 - Tuol Kork</option>
              <option>003 - Chamkar Mon</option>
              <option>004 - Doun Penh</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gdt-muted mb-1">Declaration Type</label>
            <input value={tab} readOnly className="w-full h-9 px-3 border border-gdt-border rounded-lg text-xs bg-gray-50" />
          </div>
        </div>

        {/* Enterprise info */}
        <div className="bg-gray-50 border border-gdt-border rounded-lg p-3 grid grid-cols-2 gap-3 text-xs">
          <div><span className="text-gdt-muted">TIN:</span> <strong className="text-gdt-navy">E002-900000001</strong></div>
          <div><span className="text-gdt-muted">Name:</span> <strong className="text-gdt-navy">Coffee Rodenh Khmer</strong></div>
          <div><span className="text-gdt-muted">Branch:</span> <strong className="text-gdt-navy">002-Tuol Kork</strong></div>
          <div><span className="text-gdt-muted">Status:</span> <span className="px-2 py-0.5 bg-gdt-green/10 text-gdt-green text-[10px] rounded-full border border-gdt-green">Active</span></div>
        </div>

        {/* Goods table */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gdt-navy">Goods / Services</h3>
            <button className="text-xs text-gdt-blue hover:underline">+ Add Row</button>
          </div>
          <div className="border border-gdt-border rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 border-b border-gdt-border">
                <tr>
                  <th className="text-left px-3 py-2 font-medium text-gdt-muted">Description</th>
                  <th className="text-center px-3 py-2 font-medium text-gdt-muted w-20">Unit</th>
                  <th className="text-right px-3 py-2 font-medium text-gdt-muted w-24">Quantity</th>
                  <th className="text-right px-3 py-2 font-medium text-gdt-muted w-28">Unit Price (R)</th>
                  <th className="text-center px-3 py-2 font-medium text-gdt-muted w-20">Tax Rate %</th>
                  <th className="text-right px-3 py-2 font-medium text-gdt-muted w-28">Tax Amount (R)</th>
                </tr>
              </thead>
              <tbody>
                {mockGoods.map((g, i) => (
                  <tr key={g.id} className={`border-t border-gdt-border ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-3 py-2 text-gdt-navy">{g.description}</td>
                    <td className="px-3 py-2 text-center text-gdt-muted">{g.unit}</td>
                    <td className="px-3 py-2 text-right text-gdt-navy">{g.quantity.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right text-gdt-navy">{g.unitPrice.toLocaleString()}</td>
                    <td className="px-3 py-2 text-center text-gdt-muted">{g.taxRate}</td>
                    <td className="px-3 py-2 text-right font-medium text-gdt-navy">{g.taxAmount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gdt-navy text-white">
                <tr>
                  <td colSpan={5} className="px-3 py-2 text-right text-xs font-medium">Total Tax Amount (R):</td>
                  <td className="px-3 py-2 text-right font-bold">600,000</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <button className="h-9 px-5 border border-gdt-border rounded-lg text-xs text-gdt-muted hover:bg-gray-50">Cancel</button>
          <button className="h-9 px-5 bg-gdt-amber text-white rounded-lg text-xs font-medium hover:bg-gdt-amber/90">Save Draft</button>
          <button className="h-9 px-5 bg-gdt-navy text-white rounded-lg text-xs font-medium hover:bg-gdt-navy/90">Submit</button>
        </div>
      </div>
    </div>
  );
};

export default DeclarationFormPage;
