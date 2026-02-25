"use client";

import { useState } from "react";
import ModalBase from "@/components/ModalBase";
import { nowLocal } from "@/lib/storage";

interface MilkModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (amount: number, time: string) => void;
}

const QUICK_AMOUNTS = [20, 30, 40, 50, 60, 80];

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--surface2)",
  border: "1.5px solid var(--border)",
  borderRadius: "var(--radius-sm)",
  padding: "12px 14px",
  color: "var(--text)",
  fontSize: 16,
  fontFamily: "inherit",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  color: "var(--text-muted)",
  marginBottom: 6,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
};

export default function MilkModal({ open, onClose, onSave }: MilkModalProps) {
  const [amount, setAmount]   = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [time, setTime]       = useState(nowLocal());

  function handleQuick(v: number) {
    setSelected(v);
    setAmount(String(v));
  }

  function handleSave() {
    const n = parseInt(amount);
    if (!n) return;
    onSave(n, time || new Date().toISOString());
    setAmount("");
    setSelected(null);
    onClose();
  }

  return (
    <ModalBase open={open} onClose={onClose} title="🍼 ミルク">
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>量 (ml)</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {QUICK_AMOUNTS.map((v) => (
            <button
              key={v}
              onClick={() => handleQuick(v)}
              style={{
                flex: "1 0 calc(33% - 8px)",
                padding: 10,
                borderRadius: "var(--radius-sm)",
                background: selected === v ? "rgba(245,201,122,0.15)" : "var(--surface2)",
                border: `1.5px solid ${selected === v ? "var(--accent-milk)" : "var(--border)"}`,
                color: selected === v ? "var(--accent-milk)" : "var(--text-muted)",
                fontFamily: "inherit",
                fontSize: 14,
                cursor: "pointer",
                textAlign: "center",
                transition: "all 0.2s",
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: 14 }}>
        <input
          style={inputStyle}
          type="number"
          placeholder="直接入力 (ml)"
          inputMode="numeric"
          value={amount}
          onChange={(e) => { setAmount(e.target.value); setSelected(null); }}
        />
      </div>
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>時刻</label>
        <input
          style={inputStyle}
          type="datetime-local"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>
      <button
        onClick={handleSave}
        style={{
          width: "100%",
          padding: 16,
          borderRadius: "var(--radius)",
          background: "var(--accent-milk)",
          border: "none",
          color: "#1a1200",
          fontFamily: "inherit",
          fontSize: 16,
          fontWeight: 700,
          cursor: "pointer",
          marginTop: 8,
        }}
      >
        記録する
      </button>
    </ModalBase>
  );
}
