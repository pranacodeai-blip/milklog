import { AppState } from "./types";

const KEY = "milklog";

export const DEFAULT_STATE: AppState = {
  babies: [],
  records: [],
  weights: [],
  sleeps: [],
  currentBabyId: null,
};

export function loadState(): AppState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      babies:        parsed.babies        ?? [],
      records:       parsed.records       ?? [],
      weights:       parsed.weights       ?? [],
      sleeps:        parsed.sleeps        ?? [],
      currentBabyId: parsed.currentBabyId ?? null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

/** datetime-local input 用の現在時刻文字列 */
export function nowLocal(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

/** ユニークID生成 */
export function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
