"use client";

import { Baby } from "@/lib/types";

interface HeaderProps {
  babies: Baby[];
  currentBabyId: string | null;
  onSelectBaby: (id: string) => void;
  onAddBaby: () => void;
}

export default function Header({ babies, currentBabyId, onSelectBaby, onAddBaby }: HeaderProps) {
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(15,17,23,0.92)",
        backdropFilter: "blur(12px)",
        padding: "12px 16px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* タイトル */}
      <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.05em", flexShrink: 0 }}>
        🍼
      </div>

      {/* 赤ちゃんタブ */}
      <div
        style={{
          display: "flex",
          gap: 6,
          overflowX: "auto",
          scrollbarWidth: "none",
          flex: 1,
          margin: "0 12px",
        }}
        className="no-scrollbar"
      >
        {babies.map((b) => (
          <button
            key={b.id}
            onClick={() => onSelectBaby(b.id)}
            style={{
              flexShrink: 0,
              padding: "6px 14px",
              borderRadius: 20,
              background: b.id === currentBabyId ? "rgba(245,201,122,0.1)" : "var(--surface2)",
              border: `1.5px solid ${b.id === currentBabyId ? "var(--accent-milk)" : "transparent"}`,
              color: b.id === currentBabyId ? "var(--accent-milk)" : "var(--text-muted)",
              fontSize: 13,
              fontFamily: "inherit",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
          >
            {b.name}
          </button>
        ))}
      </div>

      {/* 追加ボタン */}
      <button
        onClick={onAddBaby}
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1.5px solid var(--border)",
          background: "none",
          color: "var(--text-muted)",
          fontSize: 20,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "all 0.2s",
        }}
      >
        ＋
      </button>
    </div>
  );
}
