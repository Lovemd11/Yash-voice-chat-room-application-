import React, { createContext, useContext, useState, useCallback } from 'react';
import { Check, X, Copy } from 'lucide-react';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  copyToClipboard: (text: string, label?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  }, []);

  const copyToClipboard = useCallback((text: string, label: string = 'Text') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`${label} copied successfully!`, 'success'))
        .catch(() => showToast(`Failed to copy ${label}`, 'error'));
    } else {
      // Fallback for older browsers
      try {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        showToast(`${label} copied successfully!`, 'success');
      } catch (err) {
        showToast(`Failed to copy ${label}`, 'error');
      }
    }
  }, [showToast]);

  return (
    <ToastContext.Provider value={{ showToast, copyToClipboard }}>
      {children}
      <div className="fixed top-12 left-1/2 transform -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-[90%] pointer-events-none items-center">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-full shadow-xl border backdrop-blur-md animate-slide-down min-w-[200px] justify-center ${
              toast.type === 'success' 
                ? 'bg-white/95 border-green-200 text-green-800' 
                : toast.type === 'error'
                ? 'bg-white/95 border-red-200 text-red-800'
                : 'bg-gray-800/95 border-gray-700 text-white'
            }`}
          >
            {toast.type === 'success' ? (
              <div className="bg-green-100 p-1 rounded-full"><Check size={14} className="text-green-600" /></div>
            ) : toast.type === 'error' ? (
              <div className="bg-red-100 p-1 rounded-full"><X size={14} className="text-red-600" /></div>
            ) : (
              <Copy size={14} />
            )}
            <span className="text-xs font-bold tracking-wide">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};