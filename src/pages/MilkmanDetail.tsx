
import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowLeft, Phone, User, Droplets, IndianRupee } from 'lucide-react';

const MilkmanDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { milkmen, getMilkmanLedger } = useData();

  const milkman = milkmen.find(m => m.id === id);
  const ledger = useMemo(() => id ? getMilkmanLedger(id) : [], [id, getMilkmanLedger]);

  if (!milkman) {
    return (
        <div className="p-8 text-center">
            <h2 className="text-xl font-bold text-slate-800">Milkman Not Found</h2>
            <button onClick={() => navigate(-1)} className="mt-4 text-blue-600 font-semibold">Go Back</button>
        </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-50 flex flex-col pb-20">
      <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600">
            <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Milkman Profile</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-start justify-between mb-6">
                <div className="flex gap-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <User className="w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">{milkman.name}</h2>
                        <div className="flex items-center text-slate-500 text-sm mt-1">
                            <Phone className="w-3 h-3 mr-1" /> 98765 0000{milkman.id}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 font-bold uppercase mb-1">Rate / L</p>
                    <div className="flex items-center text-slate-800 font-bold text-lg">
                        <IndianRupee className="w-4 h-4 mr-0.5" /> {milkman.ratePerLiter}
                    </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-xs text-blue-500 font-bold uppercase mb-1">Total Due</p>
                    <div className="flex items-center text-blue-700 font-bold text-lg">
                        <IndianRupee className="w-4 h-4 mr-0.5" /> {milkman.currentBalance}
                    </div>
                </div>
            </div>
            
            <button className="w-full mt-4 bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 active:scale-[0.98] transition-transform">
                Settle Payment
            </button>
        </div>

        {/* Ledger */}
        <div className="space-y-4">
            <h3 className="font-bold text-slate-800 px-1">Transaction History</h3>
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                        <tr>
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">Details</th>
                            <th className="p-4 font-semibold text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {ledger.map((entry) => (
                            <tr key={entry.id}>
                                <td className="p-4 text-slate-500 whitespace-nowrap align-top">
                                    {new Date(entry.date).toLocaleDateString([], {day: '2-digit', month: 'short'})}
                                </td>
                                <td className="p-4 align-top">
                                    <p className="font-medium text-slate-800">{entry.description}</p>
                                    <p className="text-xs text-slate-400">{new Date(entry.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                </td>
                                <td className={`p-4 font-bold text-right align-top ${entry.type === 'DEBIT' ? 'text-emerald-600' : 'text-slate-800'}`}>
                                    {entry.type === 'DEBIT' ? '-' : '+'}₹{entry.amount}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MilkmanDetail;