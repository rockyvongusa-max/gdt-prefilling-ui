import React from 'react';

const BusinessProfilePage: React.FC = () => {
  const profile = {
    legalName: 'Coffee Rodenh Khmer Co., Ltd',
    tin: 'E002-900000001',
    branch: '002-Tuol Kork',
    status: 'Active',
    address: 'St. 168, Sangkat Toeuk Laak 3, Khan Tuol Kork, Phnom Penh',
    contactNumber: '012 345 678',
    email: 'info@coffeeroden.com',
    principalActivity: 'Restaurant / Coffee Shop',
    numberOfEmployees: 10,
    registeredCapital: '10,000 USD',
    fiscalYearEnd: 'December 31',
  };

  const rows: [string, string][] = [
    ['Legal Name', profile.legalName],
    ['TIN', profile.tin],
    ['Tax Branch', profile.branch],
    ['Status', profile.status],
    ['Address', profile.address],
    ['Contact Number', profile.contactNumber],
    ['Email', profile.email],
    ['Principal Activity', profile.principalActivity],
    ['Number of Employees', profile.numberOfEmployees.toString()],
    ['Registered Capital', profile.registeredCapital],
    ['Fiscal Year End', profile.fiscalYearEnd],
  ];

  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gdt-navy">Business Profile</h2>
        <p className="text-xs text-gdt-muted mt-0.5">View and update your enterprise information</p>
      </div>

      <div className="bg-white border border-gdt-border rounded-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gdt-navy px-6 py-4 flex items-center gap-4">
          <div className="w-14 h-14 bg-gdt-gold rounded-full flex items-center justify-center">
            <span className="text-gdt-navy font-bold text-lg">CRK</span>
          </div>
          <div>
            <h3 className="text-white font-semibold text-base">{profile.legalName}</h3>
            <p className="text-gdt-blue text-xs mt-0.5">TIN: {profile.tin}</p>
          </div>
          <div className="ml-auto">
            <span className="px-3 py-1 bg-gdt-green/20 text-gdt-green border border-gdt-green rounded-full text-xs font-medium">
              {profile.status}
            </span>
          </div>
        </div>

        {/* Info grid */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            {rows.map(([label, value]) => (
              <div key={label} className="flex flex-col">
                <span className="text-xs text-gdt-muted mb-0.5">{label}</span>
                <span className={`text-sm font-medium ${label === 'TIN' ? 'text-gdt-blue font-mono' : 'text-gdt-navy'}`}>
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-gdt-border flex justify-end gap-3">
            <button className="h-9 px-5 border border-gdt-border rounded-lg text-xs text-gdt-muted hover:bg-gray-50">
              Cancel
            </button>
            <button className="h-9 px-5 bg-gdt-navy text-white rounded-lg text-xs font-medium hover:bg-gdt-navy/90">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfilePage;
