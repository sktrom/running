import React from 'react';
import { Outlet } from 'react-router-dom';
import { AppHeader } from './AppHeader';
import { BottomNav } from './BottomNav';

export const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-16">
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4 max-w-2xl mx-auto w-full">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};
