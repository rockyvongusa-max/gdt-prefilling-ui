import React from 'react';

const services = [
  {
    icon: '🏢',
    title: 'Enterprise Registration',
    desc: 'Register new tax-declaring enterprises under your branch',
    color: 'bg-gdt-blue',
    path: '/enterprise',
  },
  {
    icon: '📋',
    title: 'Declaration Management',
    desc: 'Submit monthly, quarterly, and annual tax declarations',
    color: 'bg-gdt-purple',
    path: '/declaration',
  },
  {
    icon: '🧾',
    title: 'Invoice Management',
    desc: 'Record and manage purchase and sales invoices',
    color: 'bg-gdt-green',
    path: '/invoice',
  },
  {
    icon: '💳',
    title: 'Tax Payment',
    desc: 'View payment status and pay outstanding tax amounts',
    color: 'bg-gdt-amber',
    path: '/payment',
  },
  {
    icon: '📊',
    title: 'Reports',
    desc: 'Generate and download tax reports and summaries',
    color: 'bg-gdt-red',
    path: '/dashboard',
  },
  {
    icon: '👤',
    title: 'Business Profile',
    desc: 'View and update your enterprise information',
    color: 'bg-gdt-navy',
    path: '/profile',
  },
];

const ServiceCardsPage: React.FC = () => {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gdt-navy">Services</h2>
        <p className="text-xs text-gdt-muted mt-0.5">Select a service to get started</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {services.map((svc) => (
          <div
            key={svc.title}
            className="bg-white border-2 border-gdt-border rounded-xl p-5 cursor-pointer hover:border-gdt-blue hover:shadow-lg transition-all duration-200 group"
          >
            <div className={`w-12 h-12 ${svc.color} rounded-xl flex items-center justify-center text-2xl mb-3`}>
              {svc.icon}
            </div>
            <h3 className="text-sm font-semibold text-gdt-navy mb-1 group-hover:text-gdt-blue transition-colors">
              {svc.title}
            </h3>
            <p className="text-xs text-gdt-muted leading-relaxed">{svc.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceCardsPage;
