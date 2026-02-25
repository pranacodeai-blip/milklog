"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

/* ===== Context ===== */
interface ToastContextValue {
  showToast: (msg: string) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

/* ===== Provider + Toast UI ===== */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [msg, setMsg] = useState("");
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMsg(message);
    setVisible(true);
    timerRef.current = setTimeout(() => setVisible(false), 2000);
  }, []);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast UI */}
      <div
        style={{
          position: "fixed",
          top: 70,
          left: "50%",
          transform: "translateX(-50%)",
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          borderRadius: 20,
          padding: "10px 20px",
          fontSize: 14,
          zIndex: 300,
          opacity: visible ? 1 : 0,
          pointerEvents: "none",
          transition: "opacity 0.3s",
          whiteSpace: "nowrap",
          color: "var(--text)",
        }}
      >
        {msg}
      </div>
    </ToastContext.Provider>
  );
}
