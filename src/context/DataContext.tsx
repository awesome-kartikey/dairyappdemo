
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Milkman, MilkEntry, Product, Customer, Sale, CartItem, DataContextType, ShopProfile, ToastMessage, RateSettings, WastageLog, LedgerEntry } from '../types';

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock Data
const MOCK_MILKMEN: Milkman[] = [
  { id: '1', name: 'Ramesh Kumar', ratePerLiter: 45, currentBalance: 1200 },
  { id: '2', name: 'Suresh Patel', ratePerLiter: 42, currentBalance: 850 },
  { id: '3', name: 'Mahesh Yadav', ratePerLiter: 40, currentBalance: -300 },
];

const MOCK_INVENTORY: Product[] = [
  { id: '101', name: 'Fresh Milk', stock: 45, unit: 'L', price: 60 },
  { id: '102', name: 'Curd (Dahi)', stock: 12, unit: 'kg', price: 80 },
  { id: '103', name: 'Paneer', stock: 3, unit: 'kg', price: 320 },
  { id: '104', name: 'Ghee', stock: 8, unit: 'L', price: 600 },
  { id: '105', name: 'Butter', stock: 20, unit: 'pkt', price: 55 },
];

const MOCK_ENTRIES: MilkEntry[] = [
  {
    id: 'e1',
    milkmanId: '1',
    milkmanName: 'Ramesh Kumar',
    shift: 'Morning',
    type: 'Cow',
    quantity: 15.5,
    timestamp: Date.now() - 10000000,
  },
  {
    id: 'e2',
    milkmanId: '2',
    milkmanName: 'Suresh Patel',
    shift: 'Morning',
    type: 'Buffalo',
    quantity: 12.0,
    timestamp: Date.now() - 8000000,
  },
];

const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Rajesh Gupta', phone: '9876543210', outstandingBalance: 1200 },
  { id: 'c2', name: 'Anita Singh', phone: '9898989898', outstandingBalance: 0 },
  { id: 'c3', name: 'Vikram Malhotra', phone: '8765432109', outstandingBalance: 650 },
  { id: 'c4', name: 'Pooja Sharma', phone: '7654321098', outstandingBalance: 150 },
  { id: 'c5', name: 'Amit Verma', phone: '6543210987', outstandingBalance: 4500 },
];

const MOCK_RATE_SETTINGS: RateSettings = {
  buy: { cow: 55, buffalo: 70 },
  sell: { cow: 65, buffalo: 80, paneer: 320, curd: 60 }
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [shopProfile, setShopProfile] = useState<ShopProfile | null>(null);

  // App Data State
  const [milkmen] = useState<Milkman[]>(MOCK_MILKMEN);
  const [todayEntries, setTodayEntries] = useState<MilkEntry[]>(MOCK_ENTRIES);
  const [inventory, setInventory] = useState<Product[]>(MOCK_INVENTORY);
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [sales, setSales] = useState<Sale[]>([]);
  const [rateSettings, setRateSettings] = useState<RateSettings>(MOCK_RATE_SETTINGS);
  const [wastageLogs, setWastageLogs] = useState<WastageLog[]>([]);
  
  // UI State
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Toast Logic
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToast({ id, message, type });
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
    }, 3000);
  };

  const hideToast = () => setToast(null);

  // Auth Methods
  const login = async (phone: string): Promise<boolean> => {
    return new Promise(resolve => setTimeout(() => resolve(true), 1000));
  };

  const verifyOtp = async (otp: string): Promise<boolean> => {
    return new Promise(resolve => {
        setTimeout(() => {
            if (otp === '1234') {
                setIsAuthenticated(true);
                resolve(true);
            } else {
                resolve(false);
            }
        }, 1000);
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setShopProfile(null);
  };

  const updateShopProfile = (profile: ShopProfile) => {
    setShopProfile(profile);
  };

  // Data Methods
  const addEntry = (entryData: Omit<MilkEntry, 'id' | 'timestamp' | 'milkmanName'>) => {
    const milkman = milkmen.find((m) => m.id === entryData.milkmanId);
    
    const newEntry: MilkEntry = {
      ...entryData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      milkmanName: milkman ? milkman.name : 'Unknown',
    };
    
    setTodayEntries((prev) => [newEntry, ...prev]);
  };

  const updateStock = (productId: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, stock: Math.max(0, item.stock + delta) }
          : item
      )
    );
    if (delta !== 0) {
        showToast('Inventory updated', 'info');
    }
  };

  const addCustomer = (name: string, phone: string) => {
    const newCustomer: Customer = {
      id: `c${Date.now()}`,
      name,
      phone,
      outstandingBalance: 0
    };
    setCustomers(prev => [...prev, newCustomer]);
    showToast('Customer added successfully!');
  };

  const addSale = (customerId: string, items: CartItem[], paymentMode: 'CASH' | 'CREDIT') => {
    const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);
    const customer = customers.find(c => c.id === customerId);
    
    const newSale: Sale = {
      id: `s${Date.now()}`,
      customerId,
      customerName: customer ? customer.name : 'Unknown',
      items,
      totalAmount,
      paymentMode,
      timestamp: Date.now(),
    };
    setSales(prev => [newSale, ...prev]);

    setInventory(prev => prev.map(prod => {
      const cartItem = items.find(i => i.productId === prod.id);
      if (cartItem) {
        return { ...prod, stock: Math.max(0, prod.stock - cartItem.quantity) };
      }
      return prod;
    }));

    if (paymentMode === 'CREDIT') {
      setCustomers(prev => prev.map(c => 
        c.id === customerId 
          ? { ...c, outstandingBalance: c.outstandingBalance + totalAmount }
          : c
      ));
    }
    
    showToast(`Sale recorded! (${paymentMode})`);
  };

  const updateRates = (newRates: RateSettings) => {
    setRateSettings(newRates);
  };

  // Operations
  const getTodayCash = () => {
    return sales
        .filter(s => s.paymentMode === 'CASH')
        .reduce((sum, s) => sum + s.totalAmount, 0);
  };

  const logWastage = (productId: string, quantity: number, reason: string) => {
    const product = inventory.find(p => p.id === productId);
    if (!product) return;

    setInventory(prev => prev.map(p => 
        p.id === productId 
            ? { ...p, stock: Math.max(0, p.stock - quantity) }
            : p
    ));

    const log: WastageLog = {
        id: `w${Date.now()}`,
        productId,
        productName: product.name,
        quantity,
        reason,
        timestamp: Date.now()
    };
    setWastageLogs(prev => [log, ...prev]);
    showToast('Wastage recorded & stock adjusted', 'info');
  };

  const closeDay = () => {
    setTodayEntries([]);
    setSales([]);
    showToast('Day closed successfully. Counters reset.', 'success');
  };

  const getMilkmanLedger = (milkmanId: string): LedgerEntry[] => {
    // Generate some mock history for the prototype + today's actual entries
    const today = new Date();
    const ledger: LedgerEntry[] = [];
    
    // 1. Past mock entries (last 5 days)
    for (let i = 5; i > 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const isMorning = Math.random() > 0.5;
        const qty = parseFloat((Math.random() * 20 + 5).toFixed(1));
        const rate = 45; // simplified rate
        
        ledger.push({
            id: `h-${i}`,
            date: date.toISOString(),
            description: `${isMorning ? 'Morning' : 'Evening'} Milk (${qty}L)`,
            amount: Math.round(qty * rate),
            type: 'CREDIT'
        });

        // Occasional payment
        if (i % 3 === 0) {
            ledger.push({
                id: `p-${i}`,
                date: date.toISOString(),
                description: 'Payment Settled',
                amount: 2000,
                type: 'DEBIT'
            });
        }
    }

    // 2. Add today's entries from state
    const currentEntries = todayEntries.filter(e => e.milkmanId === milkmanId);
    currentEntries.forEach(e => {
        // Find rate based on type (simplified logic here, ideally from milkman or rate settings)
        const rate = e.type === 'Cow' ? rateSettings.buy.cow : rateSettings.buy.buffalo;
        ledger.push({
            id: e.id,
            date: new Date(e.timestamp).toISOString(),
            description: `${e.shift} Milk (${e.quantity}L ${e.type})`,
            amount: Math.round(e.quantity * rate),
            type: 'CREDIT'
        });
    });

    return ledger.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  return (
    <DataContext.Provider
      value={{
        isAuthenticated,
        shopProfile,
        login,
        verifyOtp,
        logout,
        updateShopProfile,
        milkmen,
        todayEntries,
        inventory,
        customers,
        sales,
        rateSettings,
        wastageLogs,
        addEntry,
        updateStock,
        addSale,
        addCustomer,
        updateRates,
        getTodayCash,
        logWastage,
        closeDay,
        getMilkmanLedger,
        toast,
        showToast,
        hideToast
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};