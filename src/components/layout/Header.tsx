import React from 'react';

interface HeaderProps {
  title?: string;
  userName?: string;
  notificationCount?: number;
}

const Header: React.FC<HeaderProps> = ({
  title = 'GDT Tax Prefilling System',
  userName = 'Bunna Cheng',
  notificationCount = 11,
}) => {
  return (
    <header className="h-[50px] bg-gdt-navy flex items-center px-4 gap-4 border-b-2 border-gdt-gold">
      {/* Logo */}
      <div className="w-[34px] h-[34px] bg-gdt-gold rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-gdt-navy font-bold text-sm">GDT</span>
      </div>

      {/* Title */}
      <h1 className="text-white text-base font-medium flex-1">{title}</h1>

      {/* Notification bell */}
      <button className="relative w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded-lg transition-colors">
        <span className="text-lg">🔔</span>
        {notificationCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-gdt-red text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none">
            {notificationCount}
          </span>
        )}
      </button>

      {/* User badge */}
      <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg">
        <div className="w-6 h-6 bg-gdt-gold rounded-full flex items-center justify-center">
          <span className="text-gdt-navy text-xs font-bold">
            {userName.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <span className="text-white text-xs font-medium">{userName}</span>
      </div>
    </header>
  );
};

export default Header;
