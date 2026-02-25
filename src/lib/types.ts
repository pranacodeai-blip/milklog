// ===== 赤ちゃん =====
export interface Baby {
  id: string;
  name: string;
  birth: string; // YYYY-MM-DD
}

// ===== 記録種別 =====
export type RecordType = "breast" | "milk" | "pump" | "pee" | "poop";
export type BreastSide = "L" | "R" | "B";

export interface FeedRecord {
  id: string;
  babyId: string;
  type: RecordType;
  time: string; // ISO 8601
  // 母乳
  side?: BreastSide;
  min?: number;
  // ミルク・搾乳
  amount?: number;
}

// ===== 体重 =====
export interface WeightRecord {
  id: string;
  babyId: string;
  g: number;
  time: string;
}

// ===== 睡眠 =====
export interface SleepRecord {
  id: string;
  babyId: string;
  sleptAt: string;
  wokeAt: string | null;
}

// ===== アプリ全体の状態 =====
export interface AppState {
  babies: Baby[];
  records: FeedRecord[];
  weights: WeightRecord[];
  sleeps: SleepRecord[];
  currentBabyId: string | null;
}

// ===== 種別表示設定 =====
export const TYPE_CONFIG: Record<
  RecordType,
  { color: string; label: string; emoji: string }
> = {
  breast: { color: "var(--accent-breast)", label: "母乳",   emoji: "🤱" },
  milk:   { color: "var(--accent-milk)",   label: "ミルク", emoji: "🍼" },
  pump:   { color: "var(--accent-pump)",   label: "搾乳",   emoji: "🥛" },
  pee:    { color: "var(--accent-pee)",    label: "おしっこ", emoji: "💛" },
  poop:   { color: "var(--accent-poop)",   label: "うんち", emoji: "💩" },
};
