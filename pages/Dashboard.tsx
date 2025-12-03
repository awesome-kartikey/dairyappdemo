import React from 'react';
import { useData } from '../context/DataContext';
import { Milk, Droplets, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { todayEntries } = useData();

  // Calculate summaries
  const totalMilk = todayEntries.reduce((acc, curr) => acc + curr.quantity, 0);
  // Mock sales/dues for now as requested
  const todaySales = 2400;
  const pendingDues = 12500;

  return (
    <div className="p-4 space-y-6">
      {/* Summary Cards */}
      <section className="grid grid-cols-2 gap-4">
        {/* Milk Collected Card - Spans full width on mobile if we wanted, but 2x2 grid is fine, let's make the main one full width */}
        <div className="col-span-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white shadow-lg shadow-blue-200">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Milk Collected</p>
              <h2 className="text-3xl font-bold">{totalMilk.toFixed(1)} <span className="text-lg font-normal opacity-80">L</span></h2>
            </div>
            <div className="bg-white/20 p-2 rounded-lg">
              <Droplets className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-blue-100 bg-blue-700/30 w-fit px-2 py-1 rounded-full">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+12% vs yesterday</span>
          </div>
        </div>

        {/* Sales Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Today's Sales</p>
          <div className="flex items-center text-emerald-600">
            <span className="text-lg font-bold">₹ {todaySales.toLocaleString()}</span>
          </div>
        </div>

        {/* Dues Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Pending Dues</p>
          <div className="flex items-center text-amber-600">
            <span className="text-lg font-bold">₹ {pendingDues.toLocaleString()}</span>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <Link to="/log" className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded-xl flex items-center justify-center transition-colors border border-blue-200 border-dashed">
            <span className="text-xl mr-2">+</span> Add New Entry
        </Link>
      </section>

      {/* Recent Activity */}
      <section>
        <div className="flex justify-between items-end mb-3">
            <h3 className="text-slate-800 font-bold text-lg">Recent Activity</h3>
            <button className="text-blue-600 text-sm font-medium flex items-center">
                View All <ArrowRight className="w-3 h-3 ml-1" />
            </button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {todayEntries.length === 0 ? (
                <div className="p-8 text-center text-slate-400">
                    <Milk className="w-10 h-10 mx-auto mb-2 opacity-20" />
                    <p>No entries yet today</p>
                </div>
            ) : (
                <ul className="divide-y divide-slate-100">
                    {todayEntries.map((entry) => (
                        <li key={entry.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${entry.type === 'Cow' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'}`}>
                                    {entry.type === 'Cow' ? 'C' : 'B'}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-800">{entry.milkmanName}</p>
                                    <div className="flex items-center text-xs text-slate-500 gap-2">
                                        <span className="bg-slate-100 px-1.5 rounded">{entry.shift}</span>
                                        <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {new Date(entry.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-base font-bold text-slate-900">{entry.quantity} L</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
