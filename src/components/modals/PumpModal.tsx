"use client";

import { useState } from "react";
import ModalBase from "@/components/ModalBase";
import { nowLocal } from "@/lib/storage";

interface PumpModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (amount: number, time: string) => void;
}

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

export default function PumpModal({ open, onClose, onSave }: PumpModalProps) {
  const [amount, setAmount] = useState("");
  const [time, setTime]     = useState(nowLocal());

  function handleSave() {
    const n = parseInt(amount);
    if (!n) return;
    onSave(n, time || new Date().toISOString());
    setAmount("");
    onClose();
  }

  return (
    <ModalBase open={open} onClose={onClose} title="🥛 搾乳">
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>量 (ml)</label>
        <input
          style={inputStyle}
          type="number"
          placeholder="50"
          inputMode="numeric"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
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
