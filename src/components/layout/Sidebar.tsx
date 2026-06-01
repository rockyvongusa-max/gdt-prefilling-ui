import React from 'react';

interface SidebarProps {
  activeItem?: string;
  onNavigate?: (item: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'enterprise', label: 'Enterprise', icon: '🏢' },
  { id: 'declaration', label: 'Declaration', icon: '📋' },
  { id: 'invoice', label: 'Invoice', icon: '🧾' },
  { id: 'payment', label: 'Payment', icon: '💳' },
  { id: 'report', label: 'Report', icon: '📊' },
  { id: 'setup', label: 'Setup', icon: '⚙️' },
  { id: 'user', label: 'User', icon: '👤' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeItem = 'dashboard', onNavigate }) => {
  return (
    <aside className="w-[60px] min-h-screen bg-gdt-sidebar border-r border-gdt-border flex flex-col items-center py-4 gap-1">
      {navItems.map((item) => {
        const isActive = item.id === activeItem;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate?.(item.id)}
            className={`
              w-[50px] h-[40px] rounded-lg flex flex-col items-center justify-center
              transition-all duration-150 cursor-pointer
              ${isActive
                ? 'bg-gdt-purple text-white shadow-md'
                : 'bg-white text-gdt-muted hover:bg-gray-200'
              }
            `}
            title={item.label}
          >
            <span className="text-xs leading-none">{item.icon}</span>
            <span className="text-[9px] mt-0.5 leading-tight">{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
};

export default Sidebar;
