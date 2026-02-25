"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/hooks/useStore";
import { ToastProvider, useToast } from "@/components/Toast";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import AddBabyModal from "@/components/modals/AddBabyModal";

function SleepPage() {
  const store   = useStore();
  const toast   = useToast();
  const [now, setNow]     = useState(new Date());
  const [addBaby, setAddBaby] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const baby = store.currentBaby;

  // 就寝中の記録
  const activeSleep = baby
    ? store.state.sleeps.find((s) => s.babyId === baby.id && !s.wokeAt) ?? null
    : null;

  // 睡眠ログ（完了済み）
  const sleepLogs = baby
    ? store.state.sleeps
        .filter((s) => s.babyId === baby.id && s.wokeAt)
        .sort((a, b) => new Date(b.sleptAt).getTime() - new Date(a.sleptAt).getTime())
        .slice(0, 10)
    : [];

  function handleStart() {
    store.startSleep();
    toast.showToast("おやすみ〜 🌙");
  }

  function handleWake(id: string) {
    store.wakeUp(id);
    toast.showToast("おはよう！ ☀️");
  }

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
          睡眠記録
        </div>

        {!baby ? (
          <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "40px 20px", fontSize: 14 }}>
            赤ちゃんを登録してね
          </div>
        ) : (
          <>
            {/* 就寝中 or 就寝ボタン */}
            {activeSleep ? (
              () => {
                const startTime = new Date(activeSleep.sleptAt);
                const elapsed   = Math.floor((now.getTime() - startTime.getTime()) / 60_000);
                const h = Math.floor(elapsed / 60), m = elapsed % 60;
                return (
                  <div
                    style={{
                      margin: "0 16px 12px",
                      padding: 16,
                      background: "rgba(155,143,224,0.1)",
                      border: "1.5px solid rgba(155,143,224,0.4)",
                      borderRadius: "var(--radius)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>😴 就寝中...</div>
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 28, color: "var(--accent-sleep)" }}>
                        {h}h {m}m
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                        {startTime.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })} から
                      </div>
                    </div>
                    <button
                      onClick={() => handleWake(activeSleep.id)}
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
                      起きた！
                    </button>
                  </div>
                );
              }
            )() : (
              <div style={{ padding: "0 16px 12px" }}>
                <button
                  onClick={handleStart}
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
                  }}
                >
                  😴 寝た！
                </button>
              </div>
            )}

            {/* 睡眠ログ */}
            {sleepLogs.length > 0 && (
              <>
                <div style={{ padding: "8px 16px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase" }}>
                  睡眠ログ
                </div>
                <div style={{ padding: "0 16px", display: "flex", flexDirection: "column" }}>
                  {sleepLogs.map((s) => {
                    const start = new Date(s.sleptAt);
                    const end   = new Date(s.wokeAt!);
                    const dur   = Math.floor((end.getTime() - start.getTime()) / 60_000);
                    const h = Math.floor(dur / 60), m = dur % 60;
                    return (
                      <div
                        key={s.id}
                        style={{
                          display: "flex",
                          gap: 12,
                          padding: "10px 0",
                          borderBottom: "1px solid rgba(46,51,80,0.5)",
                          alignItems: "flex-start",
                        }}
                      >
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "var(--text-muted)", width: 44, flexShrink: 0, paddingTop: 2 }}>
                          {start.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}
                        </div>
                        <div style={{ width: 10, height: 10, borderRadius: "50%", flexShrink: 0, marginTop: 4, background: "var(--accent-sleep)" }} />
                        <div style={{ flex: 1, fontSize: 14 }}>
                          🌙 {h}h {m}m の睡眠
                          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>
                            〜{end.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}
                          </div>
                        </div>
                        <button
                          onClick={() => store.deleteSleep(s.id)}
                          style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 16, padding: 4, opacity: 0.5 }}
                        >
                          ✕
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </>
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

export default function SleepPageWithToast() {
  return (
    <ToastProvider>
      <SleepPage />
    </ToastProvider>
  );
}
