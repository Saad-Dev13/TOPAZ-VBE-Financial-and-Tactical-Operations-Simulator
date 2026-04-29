import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SetupPage from './pages/SetupPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import NewsPage from './pages/NewsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import FinancialsPage from './pages/FinancialsPage';
import ReportsPage from './pages/ReportsPage';
import DecisionPage from './pages/DecisionPage';
import LedgerPage from './pages/LedgerPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SetupPage />} />
        
        {/* Dashboard Routes */}
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="financials" element={<FinancialsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="ledger" element={<LedgerPage />} />
          <Route path="decision" element={<DecisionPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
