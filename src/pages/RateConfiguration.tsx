
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowLeft, Save, TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';
import { RateSettings } from '../types';

const RateConfiguration: React.FC = () => {
  const { rateSettings, updateRates, showToast } = useData();
  const navigate = useNavigate();
  const [rates, setRates] = useState<RateSettings>(rateSettings);

  const handleSave = () => {
    updateRates(rates);
    showToast('Rate card updated successfully', 'success');
    navigate('/settings');
  };

  const handleBuyChange = (key: keyof RateSettings['buy'], value: string) => {
    setRates(prev => ({
      ...prev,
      buy: { ...prev.buy, [key]: parseFloat(value) || 0 }
    }));
  };

  const handleSellChange = (key: keyof RateSettings['sell'], value: string) => {
    setRates(prev => ({
      ...prev,
      sell: { ...prev.sell, [key]: parseFloat(value) || 0 }
    }));
  };

  return (
    <div className="min-h-full bg-slate-50 flex flex-col pb-20">
      
      {/* Custom Header */}
      <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600">
                <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-bold text-slate-800">Rate Configuration</h1>
        </div>
        <button 
            onClick={handleSave}
            className="text-blue-600 font-bold text-sm bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1"
        >
            <Save className="w-4 h-4" />
            Save
        </button>
      </div>

      <div className="p-4 space-y-6">
        
        {/* Buying Rates Section */}
        <section>
            <div className="flex items-center gap-2 mb-3 px-1">
                <div className="bg-amber-100 p-1.5 rounded text-amber-700">
                    <TrendingDown className="w-4 h-4" />
                </div>
                <h2 className="font-bold text-slate-700">Buying Rates (Purchase)</h2>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Cow Milk / L</label>
                        <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="number" 
                                value={rates.buy.cow}
                                onChange={(e) => handleBuyChange('cow', e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Buffalo Milk / L</label>
                        <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="number" 
                                value={rates.buy.buffalo}
                                onChange={(e) => handleBuyChange('buffalo', e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-xs text-slate-400 mt-2 px-1">These rates are used when collecting milk from milkmen.</p>
        </section>

        {/* Selling Rates Section */}
        <section>
            <div className="flex items-center gap-2 mb-3 px-1">
                <div className="bg-emerald-100 p-1.5 rounded text-emerald-700">
                    <TrendingUp className="w-4 h-4" />
                </div>
                <h2 className="font-bold text-slate-700">Selling Rates (Sales)</h2>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Cow Milk / L</label>
                        <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="number" 
                                value={rates.sell.cow}
                                onChange={(e) => handleSellChange('cow', e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Buffalo Milk / L</label>
                        <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="number" 
                                value={rates.sell.buffalo}
                                onChange={(e) => handleSellChange('buffalo', e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Paneer / kg</label>
                        <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="number" 
                                value={rates.sell.paneer}
                                onChange={(e) => handleSellChange('paneer', e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Curd / kg</label>
                        <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="number" 
                                value={rates.sell.curd}
                                onChange={(e) => handleSellChange('curd', e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-xs text-slate-400 mt-2 px-1">These rates are used for standard customer sales.</p>
        </section>

      </div>
    </div>
  );
};

export default RateConfiguration;
