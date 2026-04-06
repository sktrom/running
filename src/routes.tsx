import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import AddRun from './pages/AddRun';
import RunHistory from './pages/RunHistory';
import Analytics from './pages/Analytics';
import Goals from './pages/Goals';
import Settings from './pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'add',
        element: <AddRun />,
      },
      {
        path: 'history',
        element: <RunHistory />,
      },
      {
        path: 'analytics',
        element: <Analytics />,
      },
      {
        path: 'goals',
        element: <Goals />,
      },
      {
        path: 'settings',
        element: <Settings />,
      }
    ],
  },
]);
