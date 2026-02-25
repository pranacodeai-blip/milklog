"use client";

import { useCallback, useEffect, useState } from "react";
import { AppState, Baby, BreastSide, FeedRecord, SleepRecord, WeightRecord } from "@/lib/types";
import { DEFAULT_STATE, genId, loadState, saveState } from "@/lib/storage";

export function useStore() {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  // クライアント側でのみ localStorage 読み込み
  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  const update = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  }, []);

  // ===== 赤ちゃん =====
  const addBaby = useCallback(
    (name: string, birth: string) => {
      const baby: Baby = { id: genId(), name, birth };
      update((s) => ({
        ...s,
        babies: [...s.babies, baby],
        currentBabyId: baby.id,
      }));
      return baby;
    },
    [update]
  );

  const selectBaby = useCallback(
    (id: string) => {
      update((s) => ({ ...s, currentBabyId: id }));
    },
    [update]
  );

  const currentBaby = state.babies.find((b) => b.id === state.currentBabyId) ?? null;

  // ===== 記録 =====
  const addRecord = useCallback(
    (record: Omit<FeedRecord, "id">) => {
      const r: FeedRecord = { id: genId(), ...record };
      update((s) => ({ ...s, records: [...s.records, r] }));
      return r;
    },
    [update]
  );

  const deleteRecord = useCallback(
    (id: string) => {
      update((s) => ({ ...s, records: s.records.filter((r) => r.id !== id) }));
    },
    [update]
  );

  // ===== 体重 =====
  const addWeight = useCallback(
    (g: number) => {
      if (!state.currentBabyId) return;
      const w: WeightRecord = {
        id: genId(),
        babyId: state.currentBabyId,
        g,
        time: new Date().toISOString(),
      };
      update((s) => ({ ...s, weights: [...s.weights, w] }));
    },
    [state.currentBabyId, update]
  );

  const deleteWeight = useCallback(
    (id: string) => {
      update((s) => ({ ...s, weights: s.weights.filter((w) => w.id !== id) }));
    },
    [update]
  );

  // ===== 睡眠 =====
  const startSleep = useCallback(() => {
    if (!state.currentBabyId) return;
    const s: SleepRecord = {
      id: genId(),
      babyId: state.currentBabyId,
      sleptAt: new Date().toISOString(),
      wokeAt: null,
    };
    update((prev) => ({ ...prev, sleeps: [...prev.sleeps, s] }));
  }, [state.currentBabyId, update]);

  const wakeUp = useCallback(
    (id: string) => {
      update((s) => ({
        ...s,
        sleeps: s.sleeps.map((sl) =>
          sl.id === id ? { ...sl, wokeAt: new Date().toISOString() } : sl
        ),
      }));
    },
    [update]
  );

  const deleteSleep = useCallback(
    (id: string) => {
      update((s) => ({ ...s, sleeps: s.sleeps.filter((sl) => sl.id !== id) }));
    },
    [update]
  );

  // ===== 今日のサマリー =====
  const todaySummary = useCallback(() => {
    if (!state.currentBabyId) return { breastCount: 0, milkTotal: 0, pumpTotal: 0, peeCount: 0, poopCount: 0 };
    const today = new Date().toDateString();
    const todayRecs = state.records.filter(
      (r) => r.babyId === state.currentBabyId && new Date(r.time).toDateString() === today
    );
    return {
      breastCount: todayRecs.filter((r) => r.type === "breast").length,
      milkTotal:   todayRecs.filter((r) => r.type === "milk").reduce((s, r) => s + (r.amount ?? 0), 0),
      pumpTotal:   todayRecs.filter((r) => r.type === "pump").reduce((s, r) => s + (r.amount ?? 0), 0),
      peeCount:    todayRecs.filter((r) => r.type === "pee").length,
      poopCount:   todayRecs.filter((r) => r.type === "poop").length,
    };
  }, [state]);

  // ===== 最終授乳 =====
  const lastFeeding = useCallback(() => {
    if (!state.currentBabyId) return null;
    const feedings = state.records.filter(
      (r) => r.babyId === state.currentBabyId && (r.type === "breast" || r.type === "milk")
    );
    if (feedings.length === 0) return null;
    return feedings.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())[0];
  }, [state]);

  // ===== 便利なアクション =====
  const quickRecord = useCallback(
    (type: "pee" | "poop") => {
      if (!state.currentBabyId) return null;
      return addRecord({ babyId: state.currentBabyId, type, time: new Date().toISOString() });
    },
    [state.currentBabyId, addRecord]
  );

  const saveBreast = useCallback(
    (side: BreastSide, min: number | null, time: string) => {
      if (!state.currentBabyId) return null;
      return addRecord({
        babyId: state.currentBabyId,
        type: "breast",
        side,
        min: min ?? undefined,
        time,
      });
    },
    [state.currentBabyId, addRecord]
  );

  const saveMilk = useCallback(
    (amount: number, time: string) => {
      if (!state.currentBabyId) return null;
      return addRecord({ babyId: state.currentBabyId, type: "milk", amount, time });
    },
    [state.currentBabyId, addRecord]
  );

  const savePump = useCallback(
    (amount: number, time: string) => {
      if (!state.currentBabyId) return null;
      return addRecord({ babyId: state.currentBabyId, type: "pump", amount, time });
    },
    [state.currentBabyId, addRecord]
  );

  return {
    state,
    hydrated,
    currentBaby,
    // 赤ちゃん
    addBaby,
    selectBaby,
    // 記録
    addRecord,
    deleteRecord,
    quickRecord,
    saveBreast,
    saveMilk,
    savePump,
    // 体重
    addWeight,
    deleteWeight,
    // 睡眠
    startSleep,
    wakeUp,
    deleteSleep,
    // 集計
    todaySummary,
    lastFeeding,
  };
}
