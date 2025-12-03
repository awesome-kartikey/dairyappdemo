
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Settings as SettingsIcon, Store, Globe, Download, ChevronRight, LogOut, FileText, Trash2, Lock } from 'lucide-react';
import Toggle from '../components/ui/Toggle';

const Settings: React.FC = () => {
  const { shopProfile, updateShopProfile, logout, showToast, inventory, customers, sales, todayEntries } = useData();
  const navigate = useNavigate();
  
  // Local state for language simulation since shopProfile is global
  const isHindi = shopProfile?.language === 'Hindi';

  const handleLanguageToggle = (checked: boolean) => {
    if (shopProfile) {
      updateShopProfile({ ...shopProfile, language: checked ? 'Hindi' : 'English' });
      showToast(`Language switched to ${checked ? 'Hindi' : 'English'}`, 'info');
    }
  };

  const handleBackup = () => {
    const data = {
        inventory,
        customers,
        sales,
        todayEntries
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dairy-backup-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Backup downloaded successfully', 'success');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="p-4 bg-slate-50 min-h-full pb-20">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 px-2">Settings</h1>

      <div className="space-y-6">
        
        {/* Profile Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <Store className="w-7 h-7" />
            </div>
            <div>
                <h2 className="text-lg font-bold text-slate-800">{shopProfile?.shopName || 'My Shop'}</h2>
                <p className="text-slate-500 text-sm">Tap to edit profile</p>
            </div>
        </div>

        {/* Operations Section */}
        <div>
            <h3 className="text-sm font-bold text-slate-500 uppercase mb-3 px-2">Operations</h3>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
                <Link to="/operations/wastage" className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="bg-red-100 p-2 rounded-lg text-red-600">
                            <Trash2 className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-700">Record Wastage</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                </Link>
                <Link to="/operations/close-day" className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="bg-slate-100 p-2 rounded-lg text-slate-600">
                            <Lock className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-700">Close Day / Tally</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                </Link>
            </div>
        </div>

        {/* General Settings */}
        <div>
            <h3 className="text-sm font-bold text-slate-500 uppercase mb-3 px-2">General</h3>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
                
                <Link to="/settings/rates" className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                            <FileText className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-700">Rate Card Configuration</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                </Link>

                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                            <Globe className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-700">Language (Hindi)</span>
                    </div>
                    <Toggle checked={isHindi} onChange={handleLanguageToggle} />
                </div>

                <button onClick={handleBackup} className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left">
                    <div className="flex items-center gap-3">
                        <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                            <Download className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-700">Data Backup</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                </button>
            </div>
        </div>

        {/* Danger Zone */}
        <button 
            onClick={handleLogout}
            className="w-full bg-white p-4 rounded-2xl shadow-sm border border-red-100 flex items-center justify-center gap-2 text-red-600 font-bold hover:bg-red-50 transition-colors mt-4"
        >
            <LogOut className="w-5 h-5" />
            Sign Out
        </button>

        <p className="text-center text-xs text-slate-400 mt-8">Dairy Manager v0.1.0 Beta</p>
      </div>
    </div>
  );
};

export default Settings;
