import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import BinStatus from './pages/BinStatus';
import Janitors from './pages/Janitors';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Login from './pages/Login';
import { AppProvider } from './context/AppContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout onLogout={() => setIsAuthenticated(false)} />}>
            <Route index element={<Overview />} />
            <Route path="bins" element={<BinStatus />} />
            <Route path="janitors" element={<Janitors />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile onLogout={() => setIsAuthenticated(false)} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}
