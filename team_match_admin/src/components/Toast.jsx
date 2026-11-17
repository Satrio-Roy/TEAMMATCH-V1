import React from 'react';
import { CheckCircle, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useAdmin();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map(t => {
        let bgClass = 'bg-slate-800 text-white';
        let Icon = Info;

        if (t.type === 'success') {
          bgClass = 'bg-emerald-600 text-white';
          Icon = CheckCircle;
        } else if (t.type === 'warning') {
          bgClass = 'bg-amber-600 text-white';
          Icon = AlertTriangle;
        } else if (t.type === 'error') {
          bgClass = 'bg-rose-600 text-white';
          Icon = AlertCircle;
        }

        return (
          <div
            key={t.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl font-medium text-xs transition-smooth pointer-events-auto animate-fade-in ${bgClass}`}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="flex-1">{t.message}</span>
            <button
              onClick={() => removeToast(t.id)}
              className="p-1 hover:bg-black/10 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
