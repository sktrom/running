import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LineChart, PlusCircle, History, Target } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const BottomNav = () => {
  const { t } = useTranslation();
  
  const navItems = [
    { to: '/', icon: Home, label: t('dashboard') },
    { to: '/history', icon: History, label: t('history') },
    { to: '/add', icon: PlusCircle, label: t('add_run') },
    { to: '/analytics', icon: LineChart, label: t('analytics') },
    { to: '/goals', icon: Target, label: t('goals') },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex h-16 bg-card border-t border-border">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center justify-center space-y-1 ${
              isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`
          }
        >
          <item.icon className="h-5 w-5" />
          <span className="text-[10px] font-medium">{item.label}</span>
        </NavLink>
      ))}
    </div>
  );
};
