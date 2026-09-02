"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface Toast {
  id: string;
  message: string;
  type?: "success" | "error" | "info";
}

interface ToastContextType {
  showToast: (message: string, type?: "success" | "error" | "info") => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(
    (message: string, type: "success" | "error" | "info" = "success") => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Container centrado en la pantalla */}
      <div className="fixed bottom-6 inset-x-0 z-50 flex flex-col items-center gap-2 pointer-events-none px-4">
        {toasts.map((toast) => {
          // Limpiar prefijo '✓ ' si ya se renderiza el icono
          const cleanMessage = toast.message.replace(/^✓\s*/, "");

          return (
            <div
              key={toast.id}
              className={[
                "pointer-events-auto flex items-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-semibold shadow-2xl backdrop-blur-md transition-all border max-w-[92vw] sm:max-w-md w-auto text-center",
                toast.type === "success"
                  ? "border-olive/30 bg-card text-ink shadow-olive/10"
                  : toast.type === "error"
                  ? "border-red-300 bg-red-50 text-red-800 shadow-red-900/10"
                  : "border-line bg-card text-ink shadow-black/10",
              ].join(" ")}
            >
              {toast.type === "success" && (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-olive text-white text-[10px] font-bold">
                  ✓
                </span>
              )}
              {toast.type === "error" && (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-white text-[10px] font-bold">
                  !
                </span>
              )}
              <span className="text-left text-balance break-words">
                {cleanMessage}
              </span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
