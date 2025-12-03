import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { CartItem } from '../types';
import { Search, Plus, Minus, Trash2, User, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const NewSale: React.FC = () => {
  const navigate = useNavigate();
  const { customers, inventory, addSale } = useData();
  
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Quick Access Buttons Configuration
  // Note: These map to the IDs in MOCK_INVENTORY
  const quickItems = [
    { label: '1L Milk', prodId: '101', qty: 1, color: 'bg-blue-50 border-blue-200 text-blue-700' },
    { label: '500ml Milk', prodId: '101', qty: 0.5, color: 'bg-blue-50 border-blue-200 text-blue-700' },
    { label: '1kg Curd', prodId: '102', qty: 1, color: 'bg-pink-50 border-pink-200 text-pink-700' },
    { label: '500g Curd', prodId: '102', qty: 0.5, color: 'bg-pink-50 border-pink-200 text-pink-700' },
    { label: '200g Paneer', prodId: '103', qty: 0.2, color: 'bg-amber-50 border-amber-200 text-amber-700' },
    { label: '1kg Paneer', prodId: '103', qty: 1, color: 'bg-amber-50 border-amber-200 text-amber-700' },
  ];

  const addToCart = (productId: string, qtyToAdd: number) => {
    const product = inventory.find(p => p.id === productId);
    if (!product) return;

    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item => 
          item.productId === productId 
            ? { ...item, quantity: item.quantity + qtyToAdd, subtotal: (item.quantity + qtyToAdd) * item.price }
            : item
        );
      }
      return [...prev, {
        productId: product.id,
        productName: product.name,
        unit: product.unit,
        quantity: qtyToAdd,
        price: product.price,
        subtotal: qtyToAdd * product.price
      }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.subtotal, 0);

  const handleCheckout = (mode: 'CASH' | 'CREDIT') => {
    if (!selectedCustomerId && mode === 'CREDIT') {
      alert("Please select a customer for Credit transactions.");
      return;
    }
    
    // For Cash, if no customer selected, we can use a "Walk-in" placeholder or enforce selection. 
    // Let's enforce selection for simplicity in this prototype.
    if (!selectedCustomerId) {
        alert("Please select a customer.");
        return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      addSale(selectedCustomerId, cart, mode);
      setIsProcessing(false);
      navigate('/'); // Or navigate to a Receipt page
    }, 600);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      
      {/* Top Section: Customer & Quick Add - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        {/* Customer Selector */}
        <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Customer</span>
            </div>
            <select 
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="">Select Customer...</option>
                {customers.map(c => (
                    <option key={c.id} value={c.id}>
                        {c.name} {c.outstandingBalance > 0 ? `(Bal: ₹${c.outstandingBalance})` : ''}
                    </option>
                ))}
            </select>
            <div className="mt-2 text-right">
                <Link to="/customers" className="text-xs text-blue-600 font-semibold">+ New Customer</Link>
            </div>
        </div>

        {/* Quick Items Grid */}
        <div>
            <h3 className="text-sm font-bold text-slate-700 mb-2">Quick Add</h3>
            <div className="grid grid-cols-3 gap-2">
                {quickItems.map((item, idx) => (
                    <button
                        key={idx}
                        onClick={() => addToCart(item.prodId, item.qty)}
                        className={`p-2 rounded-xl border shadow-sm flex flex-col items-center justify-center text-center active:scale-95 transition-all h-20 ${item.color}`}
                    >
                        <span className="font-bold text-sm leading-tight">{item.label}</span>
                    </button>
                ))}
            </div>
        </div>

        {/* Cart Items List */}
        {cart.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">Cart Items</span>
                    <span className="text-xs font-bold text-slate-500">{cart.length} items</span>
                </div>
                <div className="divide-y divide-slate-100">
                    {cart.map(item => (
                        <div key={item.productId} className="p-3 flex items-center justify-between">
                            <div>
                                <p className="font-semibold text-slate-800">{item.productName}</p>
                                <p className="text-xs text-slate-500">{item.quantity} {item.unit} x ₹{item.price}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-slate-800">₹{item.subtotal}</span>
                                <button 
                                    onClick={() => removeFromCart(item.productId)}
                                    className="text-red-400 hover:text-red-600 p-1"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </div>

      {/* Bottom Section: Total & Payment Actions - Fixed */}
      <div className="bg-white border-t border-slate-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10 pb-20">
        <div className="flex justify-between items-end mb-4">
            <div className="text-slate-500 text-sm font-medium">Total Payable</div>
            <div className="text-3xl font-extrabold text-slate-900">₹ {totalAmount}</div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
            <button
                disabled={cart.length === 0 || isProcessing}
                onClick={() => handleCheckout('CREDIT')}
                className="bg-amber-100 text-amber-700 border-amber-200 border rounded-xl py-3 font-bold text-sm flex flex-col items-center justify-center active:bg-amber-200 transition-colors disabled:opacity-50"
            >
                <span>CREDIT / UDHAAR</span>
            </button>
            <button
                disabled={cart.length === 0 || isProcessing}
                onClick={() => handleCheckout('CASH')}
                className="bg-emerald-600 text-white rounded-xl py-3 font-bold text-sm flex flex-col items-center justify-center shadow-lg shadow-emerald-200 active:bg-emerald-700 transition-colors disabled:opacity-50"
            >
                {isProcessing ? 'Processing...' : 'CASH SALE'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default NewSale;
