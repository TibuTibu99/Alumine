import React, { useEffect } from 'react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#191c1e] text-white px-5 py-3.5 rounded-lg shadow-2xl border border-white/20 flex items-center gap-3 animate-in slide-in-from-bottom duration-300">
      <span className="material-symbols-outlined text-[#ff8c00]">info</span>
      <span className="text-xs font-bold font-mono">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-white/60 hover:text-white"
      >
        <span className="material-symbols-outlined text-sm">close</span>
      </button>
    </div>
  );
};
