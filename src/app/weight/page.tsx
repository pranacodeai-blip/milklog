"use client";

import { useState } from "react";
import { useStore } from "@/hooks/useStore";
import { ToastProvider, useToast } from "@/components/Toast";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import AddBabyModal from "@/components/modals/AddBabyModal";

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

function WeightPage() {
  const store = useStore();
  const toast = useToast();
  const [input, setInput]     = useState("");
  const [addBaby, setAddBaby] = useState(false);

  function handleAdd() {
    const g = parseInt(input);
    if (!g) { toast.showToast("体重を入力してね"); return; }
    if (!store.currentBaby) { toast.showToast("赤ちゃんを選んでね"); return; }
    store.addWeight(g);
    setInput("");
    toast.showToast(`${g.toLocaleString()}g を記録したよ ⚖️`);
  }

  const weights = store.state.weights
    .filter((w) => w.babyId === store.state.currentBabyId)
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  if (!store.hydrated) return null;

  return (
    <>
      <Header
        babies={store.state.babies}
        currentBabyId={store.state.currentBabyId}
        onSelectBaby={store.selectBaby}
        onAddBaby={() => setAddBaby(true)}
      />

      <div style={{ paddingBottom: 100 }}>
        <div style={{ padding: "16px 16px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase" }}>
          体重記録
        </div>

        {/* 入力フォーム */}
        <div
          style={{
            margin: "0 16px 12px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: 16,
            display: "flex",
            gap: 10,
            alignItems: "flex-end",
          }}
        >
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>体重 (g)</label>
            <input
              style={inputStyle}
              type="number"
              placeholder="3200"
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleAdd(); }}
            />
          </div>
          <button
            onClick={handleAdd}
            style={{
              padding: "12px 20px",
              borderRadius: "var(--radius)",
              background: "var(--accent-milk)",
              border: "none",
              color: "#1a1200",
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            記録
          </button>
        </div>

        {/* 一覧 */}
        {weights.length === 0 ? (
          <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "40px 20px", fontSize: 14 }}>
            <span style={{ fontSize: 40, marginBottom: 12, display: "block" }}>⚖️</span>
            まだ記録がないよ
          </div>
        ) : (
          <div style={{ padding: "0 16px", display: "flex", flexDirection: "column" }}>
            {weights.map((w, i) => {
              const prev = weights[i + 1];
              const diff = prev ? w.g - prev.g : null;
              return (
                <div
                  key={w.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(46,51,80,0.5)",
                    fontSize: 14,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 18, color: "var(--accent-milk)" }}>
                      {w.g.toLocaleString()}g{" "}
                      {diff !== null && (
                        <span style={{ fontSize: 12, color: diff >= 0 ? "#a0f4b0" : "#f4a0b0" }}>
                          {diff >= 0 ? "+" : ""}{diff}g
                        </span>
                      )}
                    </div>
                    <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
                      {new Date(w.time).toLocaleDateString("ja-JP")}
                    </div>
                  </div>
                  <button
                    onClick={() => store.deleteWeight(w.id)}
                    style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 16, padding: 4, opacity: 0.5 }}
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav />

      <AddBabyModal
        open={addBaby}
        onClose={() => setAddBaby(false)}
        onAdd={(name, birth) => {
          store.addBaby(name, birth);
          toast.showToast(`${name}ちゃんを追加したよ 👶`);
          setAddBaby(false);
        }}
      />
    </>
  );
}

export default function WeightPageWithToast() {
  return (
    <ToastProvider>
      <WeightPage />
    </ToastProvider>
  );
}
