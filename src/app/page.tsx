"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/hooks/useStore";
import { ToastProvider, useToast } from "@/components/Toast";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import AddBabyModal from "@/components/modals/AddBabyModal";
import BreastModal from "@/components/modals/BreastModal";
import MilkModal from "@/components/modals/MilkModal";
import PumpModal from "@/components/modals/PumpModal";
import { TYPE_CONFIG } from "@/lib/types";
import type { BreastSide } from "@/lib/types";

/* ====================================================
   ホーム画面 (記録ページ)
   ==================================================== */
function HomePage() {
  const store  = useStore();
  const toast  = useToast();
  const [now, setNow] = useState<Date>(new Date());

  // 1分ごとにタイマー更新
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  // モーダル開閉
  const [modal, setModal] = useState<"breast" | "milk" | "pump" | "addBaby" | null>(null);

  // --- 赤ちゃん ---
  function handleAddBaby(name: string, birth: string) {
    store.addBaby(name, birth);
    toast.showToast(`${name}ちゃんを追加したよ 👶`);
  }

  // --- 記録 ---
  function handleQuick(type: "pee" | "poop") {
    if (!store.currentBaby) { toast.showToast("赤ちゃんを選んでね"); return; }
    store.quickRecord(type);
    const label = type === "pee" ? "おしっこ 💛" : "うんち 💩";
    toast.showToast(`${label}を記録したよ`);
  }

  function handleBreast(side: BreastSide, min: number | null, time: string) {
    if (!store.currentBaby) return;
    store.saveBreast(side, min, time);
    toast.showToast("母乳を記録したよ 🤱");
    setModal(null);
  }

  function handleMilk(amount: number, time: string) {
    if (!store.currentBaby) return;
    store.saveMilk(amount, time);
    toast.showToast(`${amount}ml 記録したよ 🍼`);
    setModal(null);
  }

  function handlePump(amount: number, time: string) {
    if (!store.currentBaby) return;
    store.savePump(amount, time);
    toast.showToast(`搾乳 ${amount}ml 記録したよ 🥛`);
    setModal(null);
  }

  function handleDelete(id: string) {
    store.deleteRecord(id);
  }

  // --- 集計 ---
  const summary = store.todaySummary();
  const lastFeed = store.lastFeeding();
  const elapsed = lastFeed
    ? Math.floor((now.getTime() - new Date(lastFeed.time).getTime()) / 60_000)
    : null;

  // 今日のタイムライン
  const today = now.toDateString();
  const todayRecs = store.state.records
    .filter(
      (r) =>
        r.babyId === store.state.currentBabyId &&
        new Date(r.time).toDateString() === today
    )
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  if (!store.hydrated) return null;

  return (
    <>
      {/* ヘッダー */}
      <Header
        babies={store.state.babies}
        currentBabyId={store.state.currentBabyId}
        onSelectBaby={store.selectBaby}
        onAddBaby={() => setModal("addBaby")}
      />

      {/* 赤ちゃん未登録 */}
      {!store.currentBaby ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)", fontSize: 15 }}>
          <span style={{ fontSize: 48, marginBottom: 16, display: "block" }}>👶</span>
          赤ちゃんを登録してね
          <button
            onClick={() => setModal("addBaby")}
            style={{
              display: "block", margin: "12px auto 0",
              padding: "12px 24px", borderRadius: "var(--radius)",
              border: "1.5px solid var(--border)", background: "none",
              color: "var(--text)", fontFamily: "inherit", fontSize: 15, cursor: "pointer",
            }}
          >
            ＋ 追加する
          </button>
        </div>
      ) : (
        <div style={{ paddingBottom: 100 }}>
          {/* 最終授乳タイマー */}
          <div
            style={{
              margin: "12px 16px 0",
              padding: "12px 16px",
              background: "var(--surface)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 13,
              color: "var(--text-muted)",
            }}
          >
            {elapsed !== null ? (
              <>
                <div>
                  <div style={{ marginBottom: 2 }}>最後の授乳から</div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 22,
                      fontWeight: 500,
                      color: elapsed >= 180 ? "var(--accent-breast)" : "var(--text)",
                    }}
                  >
                    {Math.floor(elapsed / 60)}h {elapsed % 60}m
                  </div>
                </div>
                <div style={{ textAlign: "right", fontSize: 12 }}>
                  {new Date(lastFeed!.time).toLocaleTimeString("ja-JP", {
                    hour: "2-digit", minute: "2-digit",
                  })}
                  <br />
                  <span style={{ color: lastFeed!.type === "breast" ? "var(--accent-breast)" : "var(--accent-milk)" }}>
                    {lastFeed!.type === "breast"
                      ? "母乳"
                      : `ミルク ${lastFeed!.amount}ml`}
                  </span>
                </div>
              </>
            ) : (
              <div>記録を始めよう 🌟</div>
            )}
          </div>

          {/* クイック記録 */}
          <div style={{ padding: "16px 16px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase" }}>
            クイック記録
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, padding: "0 16px" }}>
            {(
              [
                { key: "breast", label: "母乳",     icon: "🤱", cls: "breast", onClick: () => setModal("breast") },
                { key: "milk",   label: "ミルク",   icon: "🍼", cls: "milk",   onClick: () => setModal("milk") },
                { key: "pump",   label: "搾乳",     icon: "🥛", cls: "pump",   onClick: () => setModal("pump") },
                { key: "pee",    label: "おしっこ", icon: "💛", cls: "pee",    onClick: () => handleQuick("pee") },
                { key: "poop",   label: "うんち",   icon: "💩", cls: "poop",   onClick: () => handleQuick("poop") },
                { key: "sleep",  label: "睡眠",     icon: "🌙", cls: "sleep",  onClick: () => { window.location.href = "/sleep"; } },
              ] as const
            ).map(({ key, label, icon, cls, onClick }) => {
              const borderColors: Record<string, string> = {
                breast: "rgba(244,160,176,0.4)",
                milk:   "rgba(245,201,122,0.4)",
                pump:   "rgba(160,196,244,0.4)",
                pee:    "rgba(255,224,102,0.4)",
                poop:   "rgba(200,169,122,0.4)",
                sleep:  "rgba(155,143,224,0.4)",
              };
              return (
                <button
                  key={key}
                  onClick={onClick}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "16px 8px",
                    borderRadius: "var(--radius)",
                    border: `1.5px solid ${borderColors[cls]}`,
                    background: "var(--surface)",
                    color: "var(--text)",
                    fontFamily: "inherit",
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <span style={{ fontSize: 28, lineHeight: 1 }}>{icon}</span>
                  {label}
                </button>
              );
            })}
          </div>

          {/* 今日のサマリー */}
          <div style={{ padding: "16px 16px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase" }}>
            今日のまとめ
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, padding: "0 16px" }}>
            {[
              { num: summary.breastCount, lbl: "母乳回",   color: "var(--accent-breast)" },
              { num: summary.milkTotal,   lbl: "mlミルク", color: "var(--accent-milk)" },
              { num: summary.peeCount,    lbl: "おしっこ", color: "var(--accent-pee)" },
              { num: summary.poopCount,   lbl: "うんち",   color: "var(--accent-poop)" },
            ].map(({ num, lbl, color }) => (
              <div
                key={lbl}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-sm)",
                  padding: "10px 8px",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 22,
                    fontWeight: 500,
                    display: "block",
                    marginBottom: 2,
                    color,
                  }}
                >
                  {num}
                </span>
                <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{lbl}</span>
              </div>
            ))}
          </div>

          {/* タイムライン */}
          <div style={{ padding: "16px 16px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase" }}>
            タイムライン
          </div>
          <div style={{ padding: "0 16px", display: "flex", flexDirection: "column" }}>
            {todayRecs.length === 0 ? (
              <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "40px 20px", fontSize: 14 }}>
                <span style={{ fontSize: 40, marginBottom: 12, display: "block" }}>📝</span>
                今日の記録はまだありません
              </div>
            ) : (
              todayRecs.map((r) => {
                const cfg = TYPE_CONFIG[r.type];
                const t = new Date(r.time);
                const timeStr = t.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
                let detail = "";
                if (r.type === "breast") detail = `${r.side === "L" ? "左" : r.side === "R" ? "右" : "両方"} ${r.min ?? ""}分`;
                if (r.type === "milk")   detail = `${r.amount}ml`;
                if (r.type === "pump")   detail = `${r.amount}ml`;
                return (
                  <div
                    key={r.id}
                    style={{
                      display: "flex",
                      gap: 12,
                      padding: "10px 0",
                      borderBottom: "1px solid rgba(46,51,80,0.5)",
                      alignItems: "flex-start",
                    }}
                  >
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "var(--text-muted)", width: 44, flexShrink: 0, paddingTop: 2 }}>
                      {timeStr}
                    </div>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", flexShrink: 0, marginTop: 4, background: cfg.color }} />
                    <div style={{ flex: 1, fontSize: 14 }}>
                      {cfg.emoji} {cfg.label}
                      {detail && (
                        <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>
                          {detail}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handleDelete(r.id)}
                      style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 16, padding: 4, opacity: 0.5 }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ボトムナビ */}
      <BottomNav />

      {/* モーダル */}
      <AddBabyModal
        open={modal === "addBaby"}
        onClose={() => setModal(null)}
        onAdd={handleAddBaby}
      />
      <BreastModal
        open={modal === "breast"}
        onClose={() => setModal(null)}
        onSave={handleBreast}
      />
      <MilkModal
        open={modal === "milk"}
        onClose={() => setModal(null)}
        onSave={handleMilk}
      />
      <PumpModal
        open={modal === "pump"}
        onClose={() => setModal(null)}
        onSave={handlePump}
      />
    </>
  );
}

/* ====================================================
   エクスポート: ToastProvider でラップ
   ==================================================== */
export default function HomePageWithToast() {
  return (
    <ToastProvider>
      <HomePage />
    </ToastProvider>
  );
}
