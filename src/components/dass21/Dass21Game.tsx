import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, HeartHandshake, ShieldCheck, Trash2 } from "lucide-react";
import { dassQuestions, type DassAnswer } from "@/data/dass21Questions";
import "./dass21.css";

type Phase = "welcome" | "question" | "result" | "declined";
type Scores = { depression: number; anxiety: number; stress: number };

const scale: { value: DassAnswer; label: string }[] = [
  { value: 0, label: "Never" },
  { value: 1, label: "Sometimes" },
  { value: 2, label: "Often" },
  { value: 3, label: "Almost always" },
];

export function Dass21Game({ onExitToHub }: { onExitToHub?: () => void }) {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<number, DassAnswer>>>({});
  const question = dassQuestions[index];

  const scores = useMemo<Scores>(() => {
    const raw: Scores = { depression: 0, anxiety: 0, stress: 0 };
    for (const item of dassQuestions) {
      const answer = answers[item.id];
      if (answer !== undefined) raw[item.subscale] += answer;
    }
    return {
      depression: raw.depression * 2,
      anxiety: raw.anxiety * 2,
      stress: raw.stress * 2,
    };
  }, [answers]);

  const start = () => {
    setAnswers({});
    setIndex(0);
    setPhase("question");
  };

  const answer = (value: DassAnswer) => {
    setAnswers((current) => ({ ...current, [question.id]: value }));
  };

  const next = () => {
    if (index === dassQuestions.length - 1) setPhase("result");
    else setIndex((current) => current + 1);
  };

  const clearAndExit = () => {
    setAnswers({});
    setIndex(0);
    setPhase("welcome");
  };

  return (
    <div className="dass-shell">
      <header className="dass-header">
        <div className="dass-brand">
          <span className="dass-brand-mark"><HeartHandshake size={20} aria-hidden="true" /></span>
          <span><strong>SHY</strong><small>Sexual Health for Youth</small></span>
        </div>
        {onExitToHub && (
          <button className="dass-exit" type="button" onClick={onExitToHub}>
            <ArrowLeft size={16} aria-hidden="true" /> Games Dashboard
          </button>
        )}
      </header>

      <main className="dass-main">
        {phase === "welcome" && (
          <section className="dass-card dass-welcome">
            <div className="dass-badge"><ShieldCheck size={30} aria-hidden="true" /></div>
            <p className="dass-eyebrow">Optional wellbeing check-in · Adult students 18+</p>
            <h1>How have you been feeling this past week?</h1>
            <p className="dass-lede">
              This 21-item self-check can help you reflect on your wellbeing. It is not a diagnosis.
            </p>
            <div className="dass-privacy">
              <strong>Private by default</strong>
              <span>Your responses and result stay in memory on this device. Nothing enters ordinary game analytics.</span>
            </div>
            <div className="dass-actions">
              <button className="dass-primary" type="button" onClick={start}>I am 18+ and continue <ArrowRight size={18} /></button>
              <button className="dass-secondary" type="button" onClick={() => setPhase("declined")}>Not now</button>
            </div>
            <p className="dass-support-note">If you are in immediate danger, contact emergency support or a trusted professional.</p>
          </section>
        )}

        {phase === "declined" && (
          <section className="dass-card dass-declined">
            <p className="dass-eyebrow">No problem</p>
            <h1>You can continue without answering.</h1>
            <p>Your check-in was not started and no responses were kept.</p>
            <button className="dass-primary" type="button" onClick={onExitToHub}>Back to Games Dashboard <ArrowLeft size={18} /></button>
          </section>
        )}

        {phase === "question" && question && (
          <section className="dass-card dass-question">
            <div className="dass-progress-row">
              <span>Question {index + 1} of {dassQuestions.length}</span>
              <span>Local only</span>
            </div>
            <div className="dass-progress"><span style={{ width: `${((index + 1) / dassQuestions.length) * 100}%` }} /></div>
            <p className="dass-period">Over the past week</p>
            <h1>{question.statement}</h1>
            <div className="dass-scale" role="radiogroup" aria-label="How much did this apply to you?">
              {scale.map((option) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={answers[question.id] === option.value}
                  className={answers[question.id] === option.value ? "dass-option selected" : "dass-option"}
                  onClick={() => answer(option.value)}
                  key={option.value}
                >
                  <strong>{option.value}</strong><span>{option.label}</span>
                </button>
              ))}
            </div>
            <div className="dass-question-actions">
              <button className="dass-secondary" type="button" onClick={clearAndExit}>Stop and clear</button>
              <button className="dass-primary" type="button" onClick={next}>Next <ArrowRight size={18} /></button>
            </div>
          </section>
        )}

        {phase === "result" && (
          <section className="dass-card dass-result">
            <p className="dass-eyebrow">Your local result</p>
            <h1>Thanks for checking in.</h1>
            <p className="dass-disclaimer">This is a self-check, not a diagnosis. A qualified professional can help you understand what you are experiencing.</p>
            <div className="dass-results">
              <div><span>Depression</span><strong>{scores.depression}</strong></div>
              <div><span>Anxiety</span><strong>{scores.anxiety}</strong></div>
              <div><span>Stress</span><strong>{scores.stress}</strong></div>
            </div>
            <div className="dass-support">
              <strong>If this result worries you</strong>
              <span>Reach out to a qualified professional or trusted support service. If you are in immediate danger, contact emergency services.</span>
            </div>
            <div className="dass-actions">
              <button className="dass-secondary" type="button" onClick={clearAndExit}><Trash2 size={16} /> Clear and close</button>
              <button className="dass-primary" type="button" onClick={onExitToHub}>Back to Dashboard <ArrowLeft size={18} /></button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

