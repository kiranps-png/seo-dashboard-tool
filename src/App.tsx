import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import SiteAudit from './pages/SiteAudit';
import OrganicResearch from './pages/OrganicResearch';

import Ads from './pages/Ads';

// Placeholder components for other routes
const Keywords = () => <div style={{ padding: '2rem' }}><h1>Keywords</h1><p>Coming soon...</p></div>;

import { DomainProvider } from './context/DomainContext';

function App() {
  return (
    <DomainProvider>
      <Router>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="audit" element={<SiteAudit />} />
            <Route path="organic" element={<OrganicResearch />} />
            <Route path="keywords" element={<Keywords />} />
            <Route path="ads" element={<Ads />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </DomainProvider>
  );
}

export default App;
