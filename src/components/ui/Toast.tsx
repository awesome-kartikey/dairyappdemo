
import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for exit animation
  };

  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getStyles = () => {
    switch (type) {
      case 'success': return 'border-emerald-100 bg-emerald-50 text-emerald-900';
      case 'error': return 'border-red-100 bg-red-50 text-red-900';
      default: return 'border-blue-100 bg-blue-50 text-blue-900';
    }
  };

  return (
    <div 
      className={`fixed top-4 left-4 right-4 z-50 flex items-center p-4 rounded-xl shadow-lg border transform transition-all duration-300 ease-out ${getStyles()} ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}
    >
      <div className="flex-shrink-0 bg-white p-1.5 rounded-full shadow-sm">
        {getIcon()}
      </div>
      <div className="ml-3 flex-1">
        <p className="text-sm font-semibold">{message}</p>
      </div>
      <button 
        onClick={handleClose} 
        className="ml-2 text-slate-400 hover:text-slate-600 p-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
