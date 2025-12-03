export interface Milkman {
  id: string;
  name: string;
  ratePerLiter: number;
  currentBalance: number;
}

export interface MilkEntry {
  id: string;
  milkmanId: string;
  milkmanName: string;
  shift: 'Morning' | 'Evening';
  type: 'Cow' | 'Buffalo';
  quantity: number;
  timestamp: number;
}

export interface Product {
  id: string;
  name: string;
  stock: number;
  unit: string;
  price: number;
}

export interface DataContextType {
  milkmen: Milkman[];
  todayEntries: MilkEntry[];
  inventory: Product[];
  addEntry: (entry: Omit<MilkEntry, 'id' | 'timestamp' | 'milkmanName'>) => void;
  updateStock: (productId: string, delta: number) => void;
}
