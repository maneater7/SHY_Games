import { useSyncExternalStore } from "react";

export type ProgressGameId = "game2" | "game3" | "game4";

export interface GameProgress {
  completed: number;
  total: number;
}

type ProgressMap = Partial<Record<ProgressGameId, GameProgress>>;

const STORAGE_KEY = "shy.local-progress.v1";
const PROGRESS_EVENT = "shy:local-progress";
const GAME_IDS: readonly string[] = ["game2", "game3", "game4"];
const MAX_TOTAL = 50;

function isProgress(value: unknown): value is GameProgress {
  if (!value || typeof value !== "object") return false;
  const entry = value as Partial<GameProgress>;
  return (
    Number.isInteger(entry.completed) &&
    Number.isInteger(entry.total) &&
    (entry.completed ?? -1) >= 0 &&
    (entry.total ?? 0) > 0 &&
    (entry.total ?? MAX_TOTAL + 1) <= MAX_TOTAL &&
    (entry.completed ?? MAX_TOTAL + 1) <= (entry.total ?? 0)
  );
}

export function readAllProgress(): ProgressMap {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object") return {};

    const result: ProgressMap = {};
    for (const [gameId, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (GAME_IDS.includes(gameId) && isProgress(value)) {
        result[gameId as ProgressGameId] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeAllProgress(map: ProgressMap): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    return;
  }
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
}

export function recordRunProgress(gameId: ProgressGameId, completed: number, total: number): void {
  if (!Number.isInteger(completed) || !Number.isInteger(total) || total <= 0 || total > MAX_TOTAL) return;
  const clamped = Math.min(Math.max(completed, 0), total);
  const existing = readAllProgress()[gameId];
  if (existing && existing.completed >= clamped && existing.total === total) return;

  writeAllProgress({
    ...readAllProgress(),
    [gameId]: { completed: Math.max(clamped, existing?.completed ?? 0), total },
  });
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(PROGRESS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useGameProgress(gameId: ProgressGameId): GameProgress | null {
  const snapshot = useSyncExternalStore(subscribe, () => window.localStorage.getItem(STORAGE_KEY) ?? "");
  void snapshot;
  return readAllProgress()[gameId] ?? null;
}
