
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowLeft, Lock, Calculator, CheckCircle2, AlertOctagon, IndianRupee } from 'lucide-react';
import Modal from '../components/ui/Modal';

const DayClosing: React.FC = () => {
  const navigate = useNavigate();
  const { getTodayCash, closeDay } = useData();
  
  const systemCash = getTodayCash();
  const [physicalCash, setPhysicalCash] = useState<string>('');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const enteredAmount = parseFloat(physicalCash) || 0;
  const difference = enteredAmount - systemCash;
  const isMatch = Math.abs(difference) < 1; // Small tolerance
  const isShortage = difference < 0;

  const handleCloseDay = () => {
    setIsConfirmOpen(true);
  };

  const confirmClose = () => {
    closeDay();
    navigate('/');
  };

  return (
    <div className="min-h-full bg-slate-50 flex flex-col pb-20">
      <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600">
            <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Close Day / Tally</h1>
      </div>

      <div className="p-4 space-y-6">
        
        {/* System Summary */}
        <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg shadow-blue-200 relative overflow-hidden">
            <div className="relative z-10">
                <p className="text-blue-200 text-sm font-medium mb-1 flex items-center gap-1">
                    <Calculator className="w-4 h-4" /> System Expects
                </p>
                <h2 className="text-4xl font-bold">₹ {systemCash.toLocaleString()}</h2>
                <p className="text-xs text-blue-200 mt-2 opacity-80">Calculated from today's cash sales</p>
            </div>
            <IndianRupee className="absolute -bottom-4 -right-4 w-32 h-32 text-blue-500 opacity-20 rotate-12" />
        </div>

        {/* Reconciliation Input */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-bold text-slate-800 mb-4">Physical Count</h3>
            
            <div className="space-y-4">
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">Cash in Drawer</label>
                    <div className="relative mt-1">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                            type="number" 
                            value={physicalCash}
                            onChange={(e) => setPhysicalCash(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-xl text-slate-800"
                            placeholder="0"
                        />
                    </div>
                </div>

                {/* Status Indicator */}
                {physicalCash && (
                    <div className={`p-4 rounded-xl border flex items-center gap-3 ${isMatch ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                        {isMatch ? (
                            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                        ) : (
                            <AlertOctagon className="w-6 h-6 text-red-600" />
                        )}
                        <div>
                            <p className="font-bold">{isMatch ? 'Perfect Tally' : (isShortage ? 'Shortage Detected' : 'Surplus Detected')}</p>
                            {!isMatch && (
                                <p className="text-sm">Difference: <span className="font-bold">₹ {Math.abs(difference)}</span></p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>

        <button 
            onClick={handleCloseDay}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg shadow-slate-300 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
        >
            <Lock className="w-5 h-5" />
            Close Day
        </button>
      </div>

      <Modal
        isOpen={isConfirmOpen}
        title="Confirm Day Closing"
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={confirmClose}
        confirmText="Yes, Close Day"
      >
        <p>This will reset today's milk collection and sales counters. Ensure you have tallied your cash correctly.</p>
        {!isMatch && enteredAmount > 0 && (
            <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg font-medium">
                Note: You are closing with a difference of ₹{Math.abs(difference)}.
            </div>
        )}
      </Modal>
    </div>
  );
};

export default DayClosing;
