import { useSyncExternalStore } from "react";

export type CaseSource = "Chatbot" | "Games/DASS";
export type CaseStatus = "Open" | "Assigned" | "Replied" | "Referred" | "Closed";

export interface MockMessage {
  sender: "student" | "staff" | "system";
  text: string;
  at: string;
}

export interface MockCase {
  id: string;
  source: CaseSource;
  status: CaseStatus;
  ageBand: "18+";
  summary: string;
  referred: boolean;
  messages: MockMessage[];
  time: string;
}

const STORAGE_KEY = "shy.mock-cases.v1";
const CASES_EVENT = "shy:mock-cases";
const STATUSES: readonly string[] = ["Open", "Assigned", "Replied", "Referred", "Closed"];
const MAX_MESSAGES = 50;

const seedCases: MockCase[] = [
  {
    id: "CASE-024",
    source: "Games/DASS",
    status: "Open",
    ageBand: "18+",
    summary: "Student requested support after an optional wellbeing check-in.",
    referred: false,
    messages: [{ sender: "student", text: "I would like to understand what support is available.", at: "12 min ago" }],
    time: "12 min ago",
  },
  {
    id: "CASE-019",
    source: "Chatbot",
    status: "Assigned",
    ageBand: "18+",
    summary: "Student asked for a human response about a relationship concern.",
    referred: false,
    messages: [
      { sender: "student", text: "Can I talk to a real person about something?", at: "Yesterday" },
      { sender: "staff", text: "Of course — you’re in the right place. What would feel helpful?", at: "Yesterday" },
      { sender: "student", text: "Thank you for listening.", at: "Yesterday" },
    ],
    time: "Yesterday",
  },
  {
    id: "CASE-031",
    source: "Games/DASS",
    status: "Replied",
    ageBand: "18+",
    summary: "Student chose doctor support after finishing a boundaries game.",
    referred: false,
    messages: [
      { sender: "student", text: "The game made me think about a situation with a friend.", at: "2 days ago" },
      { sender: "staff", text: "Thanks for sharing that. You did the right thing reaching out.", at: "2 days ago" },
    ],
    time: "2 days ago",
  },
];

function isMockCase(value: unknown): value is MockCase {
  if (!value || typeof value !== "object") return false;
  const c = value as Partial<MockCase>;
  return (
    typeof c.id === "string" &&
    (c.source === "Chatbot" || c.source === "Games/DASS") &&
    STATUSES.includes(c.status ?? "") &&
    Array.isArray(c.messages) &&
    (c.messages?.length ?? 0) <= MAX_MESSAGES &&
    typeof c.summary === "string"
  );
}

function persist(cases: MockCase[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  } catch {
    return;
  }
  window.dispatchEvent(new CustomEvent(CASES_EVENT));
}

export function readCases(): MockCase[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return seedCases;
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return seedCases;
    const cases = parsed.filter(isMockCase);
    return cases.length > 0 ? cases : seedCases;
  } catch {
    return seedCases;
  }
}

export function updateCase(id: string, update: Partial<Pick<MockCase, "status" | "referred">>): void {
  persist(readCases().map((c) => (c.id === id ? { ...c, ...update } : c)));
}

export function addReply(id: string, text: string): void {
  const trimmed = text.trim();
  if (!trimmed) return;
  persist(readCases().map((c) => (c.id === id
    ? { ...c, status: "Replied" as CaseStatus, messages: [...c.messages, { sender: "staff" as const, text: trimmed, at: "Just now" }] }
    : c)));
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(CASES_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CASES_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useCases(): MockCase[] {
  const snapshot = useSyncExternalStore(subscribe, () => window.localStorage.getItem(STORAGE_KEY) ?? "");
  void snapshot;
  return readCases();
}
