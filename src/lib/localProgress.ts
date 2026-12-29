import { useSyncExternalStore } from "react";

export type ProgressGameId = "game2" | "game3" | "game4";

export interface GameProgress {
  completed: number;
  total: number;
}

type ProgressMap = Partial<Record<ProgressGameId, GameProgress>>;

const PROGRESS_EVENT = "shy:local-progress";
const MAX_TOTAL = 50;
let progress: ProgressMap = {};
let revision = 0;

export function readAllProgress(): ProgressMap {
  return { ...progress };
}

function writeAllProgress(map: ProgressMap): void {
  progress = map;
  revision += 1;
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
  return () => {
    window.removeEventListener(PROGRESS_EVENT, callback);
  };
}

export function useGameProgress(gameId: ProgressGameId): GameProgress | null {
  const snapshot = useSyncExternalStore(subscribe, () => String(revision));
  void snapshot;
  return readAllProgress()[gameId] ?? null;
}
