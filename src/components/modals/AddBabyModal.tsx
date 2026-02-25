"use client";

import { useState } from "react";
import ModalBase from "@/components/ModalBase";

interface AddBabyModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string, birth: string) => void;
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

export default function AddBabyModal({ open, onClose, onAdd }: AddBabyModalProps) {
  const today = new Date().toISOString().split("T")[0];
  const [name, setName]   = useState("");
  const [birth, setBirth] = useState(today);

  function handleAdd() {
    if (!name.trim()) return;
    onAdd(name.trim(), birth);
    setName("");
    setBirth(today);
    onClose();
  }

  return (
    <ModalBase open={open} onClose={onClose} title="👶 赤ちゃんを追加">
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>名前</label>
        <input
          style={inputStyle}
          type="text"
          placeholder="はな"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>生年月日</label>
        <input
          style={inputStyle}
          type="date"
          value={birth}
          onChange={(e) => setBirth(e.target.value)}
        />
      </div>
      <button
        onClick={handleAdd}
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
        追加する
      </button>
    </ModalBase>
  );
}
