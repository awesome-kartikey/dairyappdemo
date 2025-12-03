import React from 'react';
import { useData } from '../context/DataContext';
import { Package, Minus, Plus, AlertCircle } from 'lucide-react';

const Inventory: React.FC = () => {
  const { inventory, updateStock } = useData();

  return (
    <div className="p-4 space-y-4">
      {/* Header Stat */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
         <div>
            <p className="text-slate-500 text-xs font-semibold uppercase">Total Products</p>
            <h2 className="text-2xl font-bold text-slate-800">{inventory.length}</h2>
         </div>
         <div className="bg-orange-50 p-2 rounded-full">
            <Package className="w-6 h-6 text-orange-500" />
         </div>
      </div>

      <div className="grid gap-4">
        {inventory.map((item) => {
            const isLowStock = item.stock < 5;
            
            return (
                <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{item.name}</h3>
                            <p className="text-sm text-slate-500">Price: ₹{item.price}/{item.unit}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-lg text-xs font-bold border ${isLowStock ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                            {isLowStock ? 'Low Stock' : 'In Stock'}
                        </div>
                    </div>

                    <div className="flex items-center justify-between bg-slate-50 rounded-xl p-2 mt-1">
                        <button 
                            onClick={() => updateStock(item.id, -1)}
                            className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm border border-slate-200 text-slate-600 active:scale-95 transition-transform"
                        >
                            <Minus className="w-5 h-5" />
                        </button>
                        
                        <div className="text-center">
                            <span className={`text-xl font-bold ${isLowStock ? 'text-red-600' : 'text-slate-800'}`}>
                                {item.stock}
                            </span>
                            <span className="text-xs text-slate-400 ml-1">{item.unit}</span>
                        </div>

                        <button 
                            onClick={() => updateStock(item.id, 1)}
                            className="w-10 h-10 flex items-center justify-center bg-blue-600 rounded-lg shadow-md shadow-blue-200 text-white active:scale-95 transition-transform"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                    
                    {isLowStock && (
                        <div className="flex items-center gap-2 text-xs text-red-500 mt-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>Stock below alert level (5)</span>
                        </div>
                    )}
                </div>
            );
        })}
      </div>
    </div>
  );
};

export default Inventory;
