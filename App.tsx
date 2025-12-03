import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import LogMilkEntry from './pages/LogMilkEntry';
import Inventory from './pages/Inventory';

// Placeholder components for routes not yet implemented
const SalesPlaceholder = () => (
    <div className="p-8 flex flex-col items-center justify-center text-center h-full text-slate-400">
        <h2 className="text-xl font-bold text-slate-600 mb-2">Sales Module</h2>
        <p>Coming soon in the next sprint.</p>
    </div>
);

const ReportsPlaceholder = () => (
    <div className="p-8 flex flex-col items-center justify-center text-center h-full text-slate-400">
        <h2 className="text-xl font-bold text-slate-600 mb-2">Reports Module</h2>
        <p>Coming soon in the next sprint.</p>
    </div>
);

const App: React.FC = () => {
  return (
    <DataProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="log" element={<LogMilkEntry />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="sales" element={<SalesPlaceholder />} />
            <Route path="reports" element={<ReportsPlaceholder />} />
          </Route>
        </Routes>
      </HashRouter>
    </DataProvider>
  );
};

export default App;
