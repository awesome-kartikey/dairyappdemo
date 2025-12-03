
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

export interface Customer {
  id: string;
  name: string;
  phone: string;
  outstandingBalance: number;
}

export interface CartItem {
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  customerId: string;
  customerName: string;
  items: CartItem[];
  totalAmount: number;
  paymentMode: 'CASH' | 'CREDIT';
  timestamp: number;
}

export interface ShopProfile {
  shopName: string;
  language: 'English' | 'Hindi';
}

export interface RateSettings {
  buy: {
    cow: number;
    buffalo: number;
  };
  sell: {
    cow: number;
    buffalo: number;
    paneer: number;
    curd: number;
  };
}

export interface WastageLog {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  reason: string;
  timestamp: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT'; // Credit = Milk Given (We owe them), Debit = Payment (We paid them)
}

export interface DataContextType {
  // Auth State
  isAuthenticated: boolean;
  shopProfile: ShopProfile | null;
  login: (phone: string) => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  updateShopProfile: (profile: ShopProfile) => void;
  logout: () => void;

  // App Data
  milkmen: Milkman[];
  todayEntries: MilkEntry[];
  inventory: Product[];
  customers: Customer[];
  sales: Sale[];
  rateSettings: RateSettings;
  wastageLogs: WastageLog[];
  
  addEntry: (entry: Omit<MilkEntry, 'id' | 'timestamp' | 'milkmanName'>) => void;
  updateStock: (productId: string, delta: number) => void;
  addSale: (customerId: string, items: CartItem[], paymentMode: 'CASH' | 'CREDIT') => void;
  addCustomer: (name: string, phone: string) => void;
  updateRates: (newRates: RateSettings) => void;
  
  // Operations
  getTodayCash: () => number;
  logWastage: (productId: string, quantity: number, reason: string) => void;
  closeDay: () => void;
  getMilkmanLedger: (milkmanId: string) => LedgerEntry[];
  
  // UI State
  toast: ToastMessage | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
}