import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/core/theme';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

export default function Settings() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();

  const handleLang = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    i18n.changeLanguage(val);
    localStorage.setItem('app_language', val);
  };

  const handleTheme = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as any);
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <h2 className="text-2xl font-bold mb-6">{t('settings')}</h2>

      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label>{t('language')}</Label>
            <select 
              value={i18n.language.startsWith('ar') ? 'ar' : 'en'} 
              onChange={handleLang}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="en">English (US)</option>
              <option value="ar">العربية (Arabic)</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label>{t('dark_mode')}</Label>
            <select 
              value={theme}
              onChange={handleTheme}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="system">System Default</option>
              <option value="dark">Dark Theme</option>
              <option value="light">Light Theme</option>
            </select>
          </div>
          
          <div className="pt-4 border-t border-border mt-4">
            <p className="text-xs text-muted-foreground text-center">
              Personal Tracker v0.1.0 • Running MVP
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
