
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowLeft, Trash2, AlertTriangle, Package } from 'lucide-react';

const WastageEntry: React.FC = () => {
  const navigate = useNavigate();
  const { inventory, logWastage } = useData();

  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState('Spoiled');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedProduct = inventory.find(p => p.id === productId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId || !quantity) return;

    setIsSubmitting(true);
    setTimeout(() => {
        logWastage(productId, parseFloat(quantity), reason);
        setIsSubmitting(false);
        navigate('/inventory'); // Redirect to inventory after recording
    }, 500);
  };

  return (
    <div className="min-h-full bg-slate-50 flex flex-col pb-20">
      <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600">
            <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Record Wastage</h1>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-6 text-red-600 bg-red-50 p-3 rounded-xl border border-red-100">
                <AlertTriangle className="w-6 h-6" />
                <p className="text-sm font-medium">Recording loss will permanently deduct stock from inventory.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Product Selection */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Select Product</label>
                    <div className="relative">
                        <Package className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <select 
                            value={productId}
                            onChange={(e) => setProductId(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none font-medium"
                            required
                        >
                            <option value="">Choose item...</option>
                            {inventory.map(p => (
                                <option key={p.id} value={p.id}>{p.name} (Cur: {p.stock} {p.unit})</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Quantity Lost ({selectedProduct?.unit || 'Units'})</label>
                    <input 
                        type="number" 
                        step="0.1"
                        min="0.1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="0.0"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 font-bold text-lg"
                        required
                    />
                </div>

                {/* Reason */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Reason for Loss</label>
                    <div className="grid grid-cols-2 gap-3">
                        {['Spoiled', 'Leaked', 'Expired', 'Personal Use'].map(r => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setReason(r)}
                                className={`py-2 px-3 rounded-lg text-sm font-semibold border transition-all ${reason === r ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-slate-200 text-slate-500'}`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-200 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                    {isSubmitting ? 'Recording...' : (
                        <>
                            <Trash2 className="w-5 h-5" />
                            Record Loss
                        </>
                    )}
                </button>

            </form>
        </div>
      </div>
    </div>
  );
};

export default WastageEntry;
