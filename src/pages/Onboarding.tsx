import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Store, Globe, CheckCircle2 } from 'lucide-react';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { updateShopProfile } = useData();

  const [shopName, setShopName] = useState('');
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName) return;

    updateShopProfile({ shopName, language });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="w-full max-w-sm mt-8 flex-1 flex flex-col">
        
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Let's get set up!</h1>
            <p className="text-slate-500 mt-2 text-lg">Tell us a bit about your dairy shop.</p>
        </div>

        <form onSubmit={handleFinish} className="space-y-8 flex-1">
            
            {/* Shop Name Input */}
            <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Store className="w-4 h-4 text-blue-600" />
                    Shop Name
                </label>
                <input 
                    type="text" 
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="e.g. Ramesh Dairy Farm"
                    className="w-full p-4 bg-white border border-slate-200 rounded-xl text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                    required
                />
            </div>

            {/* Language Selection */}
            <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-600" />
                    Preferred Language
                </label>
                <div className="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={() => setLanguage('English')}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${language === 'English' ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold' : 'border-slate-100 bg-white text-slate-500 font-medium'}`}
                    >
                        English
                    </button>
                    <button
                        type="button"
                        onClick={() => setLanguage('Hindi')}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${language === 'Hindi' ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold' : 'border-slate-100 bg-white text-slate-500 font-medium'}`}
                    >
                        हिंदी
                    </button>
                </div>
            </div>

            <div className="flex-1"></div>

            <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98] mb-8"
            >
                <span>Start Managing</span>
                <CheckCircle2 className="w-5 h-5" />
            </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;