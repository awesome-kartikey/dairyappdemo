
import React from 'react';
import { Outlet, NavLink, useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, IndianRupee, Package, BarChart3, Menu, Wifi } from 'lucide-react';
import { useData } from '../context/DataContext';
import Toast from './ui/Toast';

const Layout: React.FC = () => {
  const location = useLocation();
  const { toast, hideToast } = useData();

  const getPageTitle = (path: string) => {
    switch (path) {
      case '/': return 'Dashboard';
      case '/log': return 'Log Milk';
      case '/sales': return 'Sales';
      case '/inventory': return 'Inventory';
      case '/reports': return 'Reports';
      case '/settings': return 'Settings';
      default: return 'Dairy Manager';
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Global Toast */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={hideToast} 
        />
      )}

      {/* Fixed Header */}
      <header className="sticky top-0 z-20 bg-blue-600 text-white shadow-md">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <Link to="/settings" className="p-1 hover:bg-blue-700 rounded-lg transition-colors">
                <Menu className="w-6 h-6" />
            </Link>
            <h1 className="text-lg font-semibold tracking-wide">{getPageTitle(location.pathname)}</h1>
          </div>
          <div className="flex items-center gap-2 text-blue-100 text-xs bg-blue-700 px-2 py-1 rounded-full">
            <Wifi className="w-3 h-3" />
            <span>Synced</span>
          </div>
        </div>
      </header>

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-30 pb-safe">
        <ul className="flex justify-around items-center h-16">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => `flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-colors ${isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <LayoutDashboard className="w-6 h-6" />
              <span className="text-[10px] font-medium mt-1">Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/log" 
              className={({ isActive }) => `flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-colors ${isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <PlusCircle className="w-6 h-6" />
              <span className="text-[10px] font-medium mt-1">Log</span>
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/sales" 
              className={({ isActive }) => `flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-colors ${isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <IndianRupee className="w-6 h-6" />
              <span className="text-[10px] font-medium mt-1">Sales</span>
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/inventory" 
              className={({ isActive }) => `flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-colors ${isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Package className="w-6 h-6" />
              <span className="text-[10px] font-medium mt-1">Stock</span>
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/reports" 
              className={({ isActive }) => `flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-colors ${isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <BarChart3 className="w-6 h-6" />
              <span className="text-[10px] font-medium mt-1">Report</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Layout;
