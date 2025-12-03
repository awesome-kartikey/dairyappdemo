import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Users, Phone, IndianRupee, Plus, Search } from 'lucide-react';

const CustomerList: React.FC = () => {
  const { customers, addCustomer } = useData();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName && newPhone) {
      addCustomer(newName, newPhone);
      setNewName('');
      setNewPhone('');
      setIsAdding(false);
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="p-4 min-h-full pb-20 relative">
      {/* Header Search */}
      <div className="sticky top-0 bg-slate-50 pt-2 pb-4 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search name or phone..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>
      </div>

      {/* Customer List */}
      <div className="space-y-3">
        {filteredCustomers.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <Users className="w-12 h-12 mx-auto mb-2 opacity-20" />
            <p>No customers found.</p>
          </div>
        ) : (
          filteredCustomers.map(customer => (
            <div key={customer.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">{customer.name}</h3>
                <div className="flex items-center text-slate-500 text-sm mt-0.5">
                  <Phone className="w-3 h-3 mr-1" />
                  {customer.phone}
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 font-semibold uppercase">Balance</p>
                <div className={`flex items-center justify-end font-bold ${customer.outstandingBalance > 500 ? 'text-red-600' : 'text-emerald-600'}`}>
                  <IndianRupee className="w-3.5 h-3.5 mr-0.5" />
                  <span className="text-lg">{customer.outstandingBalance.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Customer Modal/Form Overlay */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in slide-in-from-bottom-10">
            <h2 className="text-xl font-bold mb-4">Add New Customer</h2>
            <form onSubmit={handleAddCustomer} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input 
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full p-3 border rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter full name"
                  required 
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full p-3 border rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="10 digit number"
                  required 
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsAdding(false)}
                  className="flex-1 py-3 bg-slate-100 font-semibold text-slate-600 rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 bg-blue-600 font-bold text-white rounded-xl shadow-lg shadow-blue-200"
                >
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FAB */}
      <button 
        onClick={() => setIsAdding(true)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-400 flex items-center justify-center active:scale-90 transition-transform z-40"
      >
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
};

export default CustomerList;
