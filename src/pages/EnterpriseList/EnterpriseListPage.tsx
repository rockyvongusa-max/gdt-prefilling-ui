import React from 'react';
import { useForm } from 'react-hook-form';

const statusColors: Record<string, string> = {
  Active: 'bg-gdt-green/10 text-gdt-green border-gdt-green',
  Pending: 'bg-gdt-amber/10 text-gdt-amber border-gdt-amber',
  Inactive: 'bg-gray-200 text-gray-500 border-gray-300',
};

const typeColors: Record<string, string> = {
  Large: 'bg-gdt-purple/10 text-gdt-purple border-gdt-purple',
  Medium: 'bg-gdt-blue/10 text-gdt-blue border-gdt-blue',
  Small: 'bg-gdt-green/10 text-gdt-green border-gdt-green',
};

const mockEnterprises = [
  { id: '1', tin: 'E002-900000001', name: 'Coffee Rodenh Khmer', type: 'Medium' as const, taxAuthority: 'Tuol Kork Branch', status: 'Active' as const, branch: '002-Tuol Kork' },
  { id: '2', tin: 'E002-900000002', name: 'Phnom Penh Trading Co.', type: 'Small' as const, taxAuthority: 'Tuol Kork Branch', status: 'Active' as const, branch: '002-Tuol Kork' },
  { id: '3', tin: 'E002-900000003', name: 'Siem Reap Restaurant', type: 'Small' as const, taxAuthority: 'Siem Reap Branch', status: 'Pending' as const, branch: '003-Siem Reap' },
  { id: '4', tin: 'E002-900000004', name: 'Battambang Café', type: 'Small' as const, taxAuthority: 'Battambang Branch', status: 'Active' as const, branch: '004-Battambang' },
  { id: '5', tin: 'E002-900000005', name: 'Sihanoukville Seafood', type: 'Medium' as const, taxAuthority: 'Sihanoukville Branch', status: 'Inactive' as const, branch: '005-Sihanoukville' },
];

const EnterpriseListPage: React.FC = () => {
  const { register } = useForm();

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gdt-navy">Enterprise Management</h2>
          <p className="text-xs text-gdt-muted mt-0.5">Manage tax-declaring enterprises by TIN</p>
        </div>
        <button className="h-9 px-4 bg-gdt-navy text-white text-xs font-medium rounded-lg hover:bg-gdt-navy/90">
          + Add Enterprise
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-white border border-gdt-border rounded-lg px-4 py-3 flex items-center gap-3 flex-wrap">
        <input
          {...register('search')}
          placeholder="🔍  Search by Name or TIN..."
          className="flex-1 min-w-[200px] h-8 px-3 border border-gdt-border rounded-lg text-xs"
        />
        <select className="h-8 px-2 border border-gdt-border rounded-lg text-xs bg-white">
          <option>All Status</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Inactive</option>
        </select>
        <select className="h-8 px-2 border border-gdt-border rounded-lg text-xs bg-white">
          <option>All Types</option>
          <option>Large</option>
          <option>Medium</option>
          <option>Small</option>
        </select>
        <select className="h-8 px-2 border border-gdt-border rounded-lg text-xs bg-white">
          <option>All Branches</option>
          <option>Tuol Kork</option>
          <option>Chamkar Mon</option>
          <option>Doun Penh</option>
        </select>
        <button className="h-8 px-4 bg-gdt-blue text-white text-xs font-medium rounded-lg hover:bg-gdt-blue/90">
          Search
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gdt-border rounded-xl overflow-hidden">
        <table className="w-full text-xs">
          <thead className="bg-gdt-navy text-white">
            <tr>
              <th className="text-left px-4 py-3 font-medium">No.</th>
              <th className="text-left px-4 py-3 font-medium">TIN</th>
              <th className="text-left px-4 py-3 font-medium">Enterprise Name</th>
              <th className="text-center px-4 py-3 font-medium">Type</th>
              <th className="text-left px-4 py-3 font-medium">Tax Branch</th>
              <th className="text-center px-4 py-3 font-medium">Status</th>
              <th className="text-center px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockEnterprises.map((ent, i) => (
              <tr key={ent.id} className={`border-t border-gdt-border ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-mono text-gdt-blue">{ent.tin}</td>
                <td className="px-4 py-3 font-medium text-gdt-navy">{ent.name}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${typeColors[ent.type]}`}>
                    {ent.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-gdt-muted">{ent.taxAuthority}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusColors[ent.status]}`}>
                    {ent.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button className="text-gdt-blue hover:underline text-xs">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnterpriseListPage;
