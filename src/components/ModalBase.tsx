"use client";

interface ModalBaseProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function ModalBase({ open, onClose, title, children }: ModalBaseProps) {
  if (!open) return null;

  return (
    <div
      style={{
        display: "flex",
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        zIndex: 200,
        alignItems: "flex-end",
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
    >
      <div
        className="animate-slide-up"
        style={{
          background: "var(--surface)",
          borderRadius: "var(--radius) var(--radius) 0 0",
          padding: "20px 20px 40px",
          width: "100%",
          borderTop: "1px solid var(--border)",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, textAlign: "center" }}>
          {title}
        </p>
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            background: "none",
            border: "none",
            color: "var(--text-muted)",
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
