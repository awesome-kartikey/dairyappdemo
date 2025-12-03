
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { User, Sun, Moon, Milk, CheckCircle2, ChevronRight } from 'lucide-react';
import Modal from '../components/ui/Modal';

const LogMilkEntry: React.FC = () => {
  const navigate = useNavigate();
  const { milkmen, addEntry, showToast } = useData();

  // Form State
  const [milkmanId, setMilkmanId] = useState<string>('');
  const [shift, setShift] = useState<'Morning' | 'Evening'>('Morning');
  const [type, setType] = useState<'Cow' | 'Buffalo'>('Cow');
  const [quantity, setQuantity] = useState<string>('');
  
  // UI State
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedMilkman = milkmen.find(m => m.id === milkmanId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!milkmanId || !quantity) return;
    // Open the confirmation modal instead of immediate save
    setIsConfirmationOpen(true);
  };

  const handleConfirmSave = () => {
    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
        addEntry({
            milkmanId,
            shift,
            type,
            quantity: parseFloat(quantity),
        });
        
        setIsSubmitting(false);
        setIsConfirmationOpen(false);
        
        // Show success toast and redirect
        showToast(`Collected ${quantity}L from ${selectedMilkman?.name}`, 'success');
        navigate('/');
    }, 500);
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <Milk className="w-5 h-5" />
            </div>
            New Collection
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Milkman Selection */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-600 block">Select Milkman</label>
                {milkmanId && (
                    <Link to={`/milkman/${milkmanId}`} className="text-xs font-bold text-blue-600 flex items-center hover:underline">
                        View Profile <ChevronRight className="w-3 h-3" />
                    </Link>
                )}
            </div>
            <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select 
                    value={milkmanId}
                    onChange={(e) => setMilkmanId(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all appearance-none text-slate-700 font-medium"
                >
                    <option value="" disabled>Choose a milkman...</option>
                    {milkmen.map((m) => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                </select>
            </div>
          </div>

          {/* Shift Selection */}
          <div className="grid grid-cols-2 gap-3">
            <label className={`cursor-pointer border rounded-xl p-3 flex flex-col items-center justify-center gap-2 transition-all ${shift === 'Morning' ? 'bg-amber-50 border-amber-300 text-amber-700' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                <input type="radio" name="shift" value="Morning" checked={shift === 'Morning'} onChange={() => setShift('Morning')} className="hidden" />
                <Sun className={`w-6 h-6 ${shift === 'Morning' ? 'fill-amber-400 text-amber-500' : ''}`} />
                <span className="text-sm font-medium">Morning</span>
            </label>
            <label className={`cursor-pointer border rounded-xl p-3 flex flex-col items-center justify-center gap-2 transition-all ${shift === 'Evening' ? 'bg-indigo-50 border-indigo-300 text-indigo-700' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                <input type="radio" name="shift" value="Evening" checked={shift === 'Evening'} onChange={() => setShift('Evening')} className="hidden" />
                <Moon className={`w-6 h-6 ${shift === 'Evening' ? 'fill-indigo-400 text-indigo-500' : ''}`} />
                <span className="text-sm font-medium">Evening</span>
            </label>
          </div>

          {/* Milk Type */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 block">Milk Type</label>
            <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                    type="button"
                    onClick={() => setType('Cow')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${type === 'Cow' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Cow
                </button>
                <button 
                    type="button"
                    onClick={() => setType('Buffalo')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${type === 'Buffalo' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Buffalo
                </button>
            </div>
          </div>

          {/* Quantity Input */}
          <div className="space-y-2">
             <label className="text-sm font-semibold text-slate-600 block">Quantity (Liters)</label>
             <div className="relative">
                <input 
                    type="number" 
                    step="0.1" 
                    min="0.1"
                    placeholder="0.0"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                    className="w-full text-center text-4xl font-bold text-slate-800 bg-slate-50 border-b-2 border-slate-200 focus:border-blue-500 focus:outline-none py-4 rounded-t-lg transition-colors placeholder:text-slate-300"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">L</span>
             </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Review & Save</span>
          </button>
        </form>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isConfirmationOpen}
        title="Confirm Entry"
        onCancel={() => setIsConfirmationOpen(false)}
        onConfirm={handleConfirmSave}
        isProcessing={isSubmitting}
        confirmText="Yes, Save Entry"
      >
        <div className="space-y-4">
            <p className="text-sm">Please verify the details below:</p>
            <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-sm border border-slate-100">
                <div className="flex justify-between">
                    <span className="text-slate-500">Milkman:</span>
                    <span className="font-bold text-slate-800">{selectedMilkman?.name}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-slate-500">Shift:</span>
                    <span className="font-bold text-slate-800">{shift}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-slate-500">Type:</span>
                    <span className="font-bold text-slate-800">{type}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                    <span className="text-slate-500">Quantity:</span>
                    <span className="font-bold text-slate-800 text-lg">{quantity} L</span>
                </div>
            </div>
        </div>
      </Modal>
    </div>
  );
};

export default LogMilkEntry;