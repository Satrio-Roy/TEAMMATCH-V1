import React from "react";
import { useApp } from "../context/AppContext";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";

export const ToastContainer = () => {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          {toast.type === "success" && (
            <CheckCircle2 size={18} color="#22C55E" />
          )}
          {toast.type === "error" && <AlertCircle size={18} color="#EF4444" />}
          {toast.type === "info" && <Info size={18} color="#0284C7" />}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
};
