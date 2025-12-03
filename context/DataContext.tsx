import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Milkman, MilkEntry, Product, DataContextType } from '../types';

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

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [milkmen] = useState<Milkman[]>(MOCK_MILKMEN);
  const [todayEntries, setTodayEntries] = useState<MilkEntry[]>(MOCK_ENTRIES);
  const [inventory, setInventory] = useState<Product[]>(MOCK_INVENTORY);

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
  };

  return (
    <DataContext.Provider
      value={{
        milkmen,
        todayEntries,
        inventory,
        addEntry,
        updateStock,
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
