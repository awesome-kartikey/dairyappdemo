
import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { DataProvider, useData } from './context/DataContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import LogMilkEntry from './pages/LogMilkEntry';
import Inventory from './pages/Inventory';
import NewSale from './pages/NewSale';
import CustomerList from './pages/CustomerList';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Settings from './pages/Settings';
import RateConfiguration from './pages/RateConfiguration';
import WastageEntry from './pages/WastageEntry';
import DayClosing from './pages/DayClosing';
import Reports from './pages/Reports';
import MilkmanDetail from './pages/MilkmanDetail';

// Route Guard Component
const ProtectedRoute = () => {
    const { isAuthenticated, shopProfile } = useData();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Force setup if no profile exists
    if (!shopProfile) {
        return <Navigate to="/setup" replace />;
    }

    return <Outlet />;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/setup" element={<Onboarding />} />
            
            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="log" element={<LogMilkEntry />} />
                    <Route path="inventory" element={<Inventory />} />
                    <Route path="sales" element={<NewSale />} />
                    <Route path="customers" element={<CustomerList />} />
                    <Route path="reports" element={<Reports />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="settings/rates" element={<RateConfiguration />} />
                    <Route path="operations/wastage" element={<WastageEntry />} />
                    <Route path="operations/close-day" element={<DayClosing />} />
                    <Route path="milkman/:id" element={<MilkmanDetail />} />
                </Route>
            </Route>
        </Routes>
    );
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </DataProvider>
  );
};

export default App;