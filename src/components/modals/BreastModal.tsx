"use client";

import { useState } from "react";
import ModalBase from "@/components/ModalBase";
import { BreastSide } from "@/lib/types";
import { nowLocal } from "@/lib/storage";

interface BreastModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (side: BreastSide, min: number | null, time: string) => void;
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

const SIDES: { value: BreastSide; label: string }[] = [
  { value: "L", label: "左" },
  { value: "R", label: "右" },
  { value: "B", label: "両方" },
];

export default function BreastModal({ open, onClose, onSave }: BreastModalProps) {
  const [side, setSide] = useState<BreastSide>("L");
  const [min, setMin]   = useState("");
  const [time, setTime] = useState(nowLocal());

  function handleOpen() {
    setTime(nowLocal());
    setMin("");
    setSide("L");
  }

  function handleSave() {
    onSave(side, min ? parseInt(min) : null, time || new Date().toISOString());
    onClose();
  }

  return (
    <ModalBase open={open} onClose={onClose} title="🤱 母乳">
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>どちら</label>
        <div style={{ display: "flex", gap: 8 }}>
          {SIDES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setSide(value)}
              style={{
                flex: 1,
                padding: 10,
                borderRadius: "var(--radius-sm)",
                background: side === value ? "rgba(244,160,176,0.1)" : "var(--surface2)",
                border: `1.5px solid ${side === value ? "var(--accent-breast)" : "var(--border)"}`,
                color: side === value ? "var(--accent-breast)" : "var(--text-muted)",
                fontFamily: "inherit",
                fontSize: 14,
                cursor: "pointer",
                textAlign: "center",
                transition: "all 0.2s",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>時間 (分)</label>
        <input
          style={inputStyle}
          type="number"
          placeholder="10"
          inputMode="numeric"
          value={min}
          onChange={(e) => setMin(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>時刻</label>
        <input
          style={inputStyle}
          type="datetime-local"
          value={time}
          onFocus={handleOpen}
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
