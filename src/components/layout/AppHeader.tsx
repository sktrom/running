import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export const AppHeader = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-card px-4 shadow-sm">
      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
          <span className="text-primary-foreground font-bold italic">R</span>
        </div>
        <h1 className="text-lg font-bold text-foreground">RunTracker</h1>
      </div>
      <button 
        onClick={() => navigate('/settings')}
        className="p-2 text-muted-foreground hover:text-foreground transition-colors"
        aria-label={t('settings')}
      >
        <SettingsIcon className="h-5 w-5" />
      </button>
    </header>
  );
};
