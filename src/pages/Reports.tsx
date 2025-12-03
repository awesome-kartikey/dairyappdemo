
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend } from 'recharts';
import { Calendar, IndianRupee, Droplets } from 'lucide-react';

// Mock Data for Charts
const dataOverview = [
  { name: 'Mon', bought: 140, sold: 120 },
  { name: 'Tue', bought: 150, sold: 135 },
  { name: 'Wed', bought: 135, sold: 140 },
  { name: 'Thu', bought: 160, sold: 145 },
  { name: 'Fri', bought: 170, sold: 155 },
  { name: 'Sat', bought: 190, sold: 180 },
  { name: 'Sun', bought: 185, sold: 175 },
];

const dataFinancials = [
  { name: 'Week 1', revenue: 12000, expense: 8000 },
  { name: 'Week 2', revenue: 14500, expense: 9500 },
  { name: 'Week 3', revenue: 11000, expense: 7800 },
  { name: 'Week 4', revenue: 16000, expense: 10500 },
];

const Reports: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'financials'>('overview');

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-4">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Business Reports</h1>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-white rounded-xl shadow-sm border border-slate-100 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'overview' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Droplets className="w-4 h-4" />
            Monthly Overview
          </button>
          <button
            onClick={() => setActiveTab('financials')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'financials' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <IndianRupee className="w-4 h-4" />
            Financials
          </button>
        </div>

        {/* Content */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-lg font-bold text-slate-700">Milk Flow (Liters)</h2>
                 <div className="flex items-center gap-4 text-xs font-semibold">
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-full"></div> Purchased</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Sold</div>
                 </div>
              </div>
              
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dataOverview}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{fill: '#f8fafc'}}
                    />
                    <Bar dataKey="bought" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Purchased" />
                    <Bar dataKey="sold" fill="#10b981" radius={[4, 4, 0, 0]} name="Sold" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                 <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-xs text-blue-500 font-bold uppercase">Total In</p>
                    <p className="text-2xl font-bold text-blue-700">1,130 L</p>
                 </div>
                 <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                    <p className="text-xs text-emerald-500 font-bold uppercase">Total Out</p>
                    <p className="text-2xl font-bold text-emerald-700">1,050 L</p>
                 </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-lg font-bold text-slate-700">Revenue vs Expenses</h2>
                 <div className="flex items-center gap-1 text-slate-500 text-sm">
                    <Calendar className="w-4 h-4" /> Last 30 Days
                 </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dataFinancials}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" name="Revenue" />
                    <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExp)" name="Expense" />
                    <Legend />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                 <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Total Revenue</span>
                    <span className="text-emerald-600 font-bold">₹ 53,500</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Total Expenses</span>
                    <span className="text-red-500 font-bold">₹ 35,800</span>
                 </div>
                 <div className="h-px bg-slate-200 my-2"></div>
                 <div className="flex justify-between items-center">
                    <span className="text-slate-800 font-bold">Net Profit</span>
                    <span className="text-blue-600 font-bold text-lg">₹ 17,700</span>
                 </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;