export type DassSubscale = "depression" | "anxiety" | "stress";
export type DassSeverity = "Normal" | "Mild" | "Moderate" | "Severe" | "Extremely Severe";

export type DassScores = Record<DassSubscale, number>;

export const SUBSCALE_LABELS: Record<DassSubscale, string> = {
  depression: "Depression",
  anxiety: "Anxiety",
  stress: "Stress",
};

const BANDS: Record<DassSubscale, { max: number; severity: DassSeverity }[]> = {
  depression: [
    { max: 9, severity: "Normal" },
    { max: 13, severity: "Mild" },
    { max: 20, severity: "Moderate" },
    { max: 27, severity: "Severe" },
    { max: Infinity, severity: "Extremely Severe" },
  ],
  anxiety: [
    { max: 7, severity: "Normal" },
    { max: 9, severity: "Mild" },
    { max: 14, severity: "Moderate" },
    { max: 19, severity: "Severe" },
    { max: Infinity, severity: "Extremely Severe" },
  ],
  stress: [
    { max: 14, severity: "Normal" },
    { max: 18, severity: "Mild" },
    { max: 25, severity: "Moderate" },
    { max: 33, severity: "Severe" },
    { max: Infinity, severity: "Extremely Severe" },
  ],
};

export function severityFor(subscale: DassSubscale, score: number): DassSeverity {
  const band = BANDS[subscale].find((entry) => score <= entry.max);
  return band ? band.severity : "Extremely Severe";
}

export function isElevated(severity: DassSeverity): boolean {
  return severity === "Severe" || severity === "Extremely Severe";
}

export function hasElevatedSubscale(scores: DassScores): boolean {
  return (Object.keys(SUBSCALE_LABELS) as DassSubscale[]).some(
    (subscale) => isElevated(severityFor(subscale, scores[subscale])),
  );
}
