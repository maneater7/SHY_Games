import { test } from "node:test";
import assert from "node:assert/strict";
import { hasElevatedSubscale, severityFor } from "../src/data/dass21Scoring.ts";
import { dassQuestions } from "../src/data/dass21Questions.ts";

test("DASS-21 item set has seven scored items per subscale", () => {
  assert.equal(dassQuestions.length, 21);
  for (const subscale of ["depression", "anxiety", "stress"] as const) {
    assert.equal(dassQuestions.filter((q) => q.subscale === subscale).length, 7, subscale);
  }
});

test("severity bands match the official DASS-21 cut-offs", () => {
  assert.equal(severityFor("depression", 9), "Normal");
  assert.equal(severityFor("depression", 10), "Mild");
  assert.equal(severityFor("depression", 13), "Mild");
  assert.equal(severityFor("depression", 14), "Moderate");
  assert.equal(severityFor("depression", 20), "Moderate");
  assert.equal(severityFor("depression", 21), "Severe");
  assert.equal(severityFor("depression", 27), "Severe");
  assert.equal(severityFor("depression", 28), "Extremely Severe");

  assert.equal(severityFor("anxiety", 7), "Normal");
  assert.equal(severityFor("anxiety", 8), "Mild");
  assert.equal(severityFor("anxiety", 10), "Moderate");
  assert.equal(severityFor("anxiety", 14), "Moderate");
  assert.equal(severityFor("anxiety", 15), "Severe");
  assert.equal(severityFor("anxiety", 19), "Severe");
  assert.equal(severityFor("anxiety", 20), "Extremely Severe");

  assert.equal(severityFor("stress", 14), "Normal");
  assert.equal(severityFor("stress", 15), "Mild");
  assert.equal(severityFor("stress", 18), "Mild");
  assert.equal(severityFor("stress", 19), "Moderate");
  assert.equal(severityFor("stress", 25), "Moderate");
  assert.equal(severityFor("stress", 26), "Severe");
  assert.equal(severityFor("stress", 33), "Severe");
  assert.equal(severityFor("stress", 34), "Extremely Severe");
});

test("elevated support prompt triggers on severe-or-above in any subscale only", () => {
  assert.equal(hasElevatedSubscale({ depression: 20, anxiety: 14, stress: 25 }), false);
  assert.equal(hasElevatedSubscale({ depression: 21, anxiety: 0, stress: 0 }), true);
  assert.equal(hasElevatedSubscale({ depression: 0, anxiety: 15, stress: 0 }), true);
  assert.equal(hasElevatedSubscale({ depression: 0, anxiety: 0, stress: 26 }), true);
  assert.equal(hasElevatedSubscale({ depression: 9, anxiety: 7, stress: 14 }), false);
});
