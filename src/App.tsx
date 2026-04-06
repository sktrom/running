import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { ThemeProvider } from './core/theme';
import './core/i18n';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="run_tracker_theme">
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
