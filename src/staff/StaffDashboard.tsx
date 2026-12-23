import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, ChevronRight, ShieldAlert, UserRound } from "lucide-react";
import "./staff-dashboard.css";

type StaffRole = "doctor" | "peer";

interface CaseItem {
  id: string;
  source: "Games/DASS" | "Chatbot";
  status: "New" | "In progress";
  ageBand: "18+";
  summary: string;
  lastMessage: string;
  time: string;
}

const mockCases: CaseItem[] = [
  {
    id: "CASE-024",
    source: "Games/DASS",
    status: "New",
    ageBand: "18+",
    summary: "Student requested support after an optional wellbeing check-in.",
    lastMessage: "I would like to understand what support is available.",
    time: "12 min ago",
  },
  {
    id: "CASE-019",
    source: "Chatbot",
    status: "In progress",
    ageBand: "18+",
    summary: "Student asked for a human response about a relationship concern.",
    lastMessage: "Thank you for listening.",
    time: "Yesterday",
  },
];

export default function StaffDashboard({ role }: { role: StaffRole }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [doctorQueue, setDoctorQueue] = useState<CaseItem[]>([]);
  const [reviewOpen, setReviewOpen] = useState(false);
  const selected = useMemo(() => mockCases.find((item) => item.id === selectedId), [selectedId]);
  const title = role === "doctor" ? "Doctor workspace" : "Peer Advocate workspace";
  const subtitle = role === "doctor"
    ? "Review consented cases and provide qualified support."
    : "Respond to students with a calm, human first response.";

  return (
    <div className="staff-shell">
      <header className="staff-header">
        <div className="staff-brand">
          <span className="staff-mark"><UserRound size={20} aria-hidden="true" /></span>
          <div><strong>SHY</strong><small>{title}</small></div>
        </div>
        <span className="staff-prototype">LOCAL MOCK DATA · NOT PRODUCTION</span>
      </header>
      <main className="staff-main">
        {reviewOpen && role === "doctor" ? (
          <ReviewDetail onBack={() => setReviewOpen(false)} />
        ) : !selected ? (
          <>
            <section className="staff-hero">
              <div>
                <p className="staff-eyebrow">{role === "doctor" ? "DOCTOR REVIEW" : "PEER SUPPORT"}</p>
                <h1>{title}</h1>
                <p>{subtitle}</p>
              </div>
              <div className="staff-metric"><strong>{mockCases.length}</strong><span>open cases</span></div>
            </section>
            <div className="staff-boundary">
              <ShieldAlert size={18} aria-hidden="true" />
              <span>Only information covered by student consent is shown. Every case keeps its escalation source.</span>
            </div>
            <section className="staff-list" aria-labelledby="case-list-title">
              <div className="staff-list-heading"><h2 id="case-list-title">Case queue</h2><span>Newest first</span></div>
            {mockCases.map((item) => (
                <button className="staff-case" key={item.id} type="button" onClick={() => setSelectedId(item.id)}>
                  <div className="staff-case-top"><span className={`staff-source source-${item.source === "Chatbot" ? "chat" : "dass"}`}>{item.source}</span><span>{item.time}</span></div>
                  <div className="staff-case-body"><div><h3>{item.id}</h3><span className={`staff-case-status status-${item.status === "New" ? "new" : "progress"}`}>{item.status}</span><p>{item.summary}</p><small>Last message: “{item.lastMessage}”</small></div><ChevronRight size={22} aria-hidden="true" /></div>
                </button>
              ))}
            </section>
            {role === "peer" && doctorQueue.length > 0 && (
              <section className="staff-review-queue" aria-labelledby="doctor-queue-title">
                <div className="staff-list-heading"><h2 id="doctor-queue-title">Doctor escalation queue</h2><span>Awaiting doctor review</span></div>
                {doctorQueue.map((item) => (
                  <article className="staff-review-card" key={`doctor-${item.id}`}>
                    <div><span className="staff-source source-dass">Escalated from {item.source}</span><h3>{item.id} · Awaiting doctor</h3><p>Source-labelled case is ready for medical review.</p></div>
                    <button className="staff-review-actions" type="button" onClick={() => setSelectedId(item.id)}>Open case</button>
                  </article>
                ))}
              </section>
            )}
            {role === "doctor" && <DoctorReviewQueue onOpen={() => setReviewOpen(true)} />}
          </>
        ) : (
          <CaseDetail role={role} item={selected} onBack={() => setSelectedId(null)} onEscalate={(item) => { setDoctorQueue((queue) => queue.some((entry) => entry.id === item.id) ? queue : [...queue, item]); setSelectedId(null); }} />
        )}
      </main>
    </div>
  );
}

function CaseDetail({ role, item, onBack, onEscalate }: { role: StaffRole; item: CaseItem; onBack: () => void; onEscalate: (item: CaseItem) => void }) {
  const [reviewed, setReviewed] = useState(false);
  const [escalated, setEscalated] = useState(false);
  return (
    <section className="staff-detail">
      <button className="staff-back" type="button" onClick={onBack}><ArrowLeft size={17} /> Back to queue</button>
      <div className="staff-detail-header">
        <div><span className={`staff-source source-${item.source === "Chatbot" ? "chat" : "dass"}`}>{item.source}</span><h1>{item.id}</h1><p>Consent recorded · Adult student · Pseudonymous case</p></div>
        <span className="staff-status">{reviewed ? "Reviewed" : item.status}</span>
      </div>
      <div className="staff-grid">
        <article className="staff-panel"><h2>Case details</h2><div className="staff-consent">Source: Escalated from {item.source}<br />Identity: protected case account<br />Age gate: 18+<br />Status: {reviewed ? "Reviewed" : item.status}</div><p className="staff-case-note">Only the information covered by the student’s consent is available in this case.</p></article>
        <article className="staff-panel"><h2>{item.id}</h2><p className="staff-chat-label">Case chat · {item.source}</p><div className="staff-message student-message">{item.lastMessage}</div><div className="staff-message staff-message">Thanks for reaching out. We can talk through what support would feel helpful.</div><textarea className="staff-reply" placeholder="Write a supportive reply…" aria-label="Write a reply" /><button className="staff-action" type="button" onClick={() => setReviewed(true)}>{role === "doctor" ? "Send doctor response" : "Send peer response"}</button></article>
      </div>
      <div className="staff-actions">
        <button className={reviewed ? "staff-secondary is-complete" : "staff-secondary"} type="button" onClick={() => setReviewed(true)} disabled={reviewed}>
          <CheckCircle2 size={17} /> {reviewed ? "Reviewed" : "Mark reviewed"}
        </button>
        {role === "peer" && (
            <button className={escalated ? "staff-escalate is-complete" : "staff-escalate"} type="button" onClick={() => { setEscalated(true); onEscalate(item); }} disabled={escalated}>
            <CheckCircle2 size={17} /> {escalated ? "Escalated to doctor" : "Escalate to doctor"}
          </button>
        )}
      </div>
    </section>
  );
}

function DoctorReviewQueue({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="staff-review-queue" aria-labelledby="doctor-review-title">
      <div className="staff-list-heading"><h2 id="doctor-review-title">Content review</h2><span>Doctor approval queue</span></div>
      <article className="staff-review-card"><div><span className="staff-source source-dass">ANSWER 014</span><h3>Sexual-health misinformation</h3><p>“Can an unverified home remedy cure an STI?”</p></div><div className="staff-review-actions"><button type="button" onClick={onOpen}>Review item</button></div></article>
      <article className="staff-review-card"><div><span className="staff-source source-chat">QUESTION BANK V3</span><h3>Myth or Fact? · MF08</h3><p>Source and explanation awaiting clinical review.</p></div><div className="staff-review-actions"><button type="button" onClick={onOpen}>Review item</button></div></article>
    </section>
  );
}

function ReviewDetail({ onBack }: { onBack: () => void }) {
  const [status, setStatus] = useState<"pending" | "approved" | "changes">("pending");
  return (
    <section className="staff-review-detail">
      <button className="staff-back" type="button" onClick={onBack}><ArrowLeft size={17} /> Back to Doctor Review</button>
      <header className="staff-review-detail-heading">
        <p className="staff-eyebrow">CONTENT REVIEW · ANSWER 014</p>
        <h1>Review answer 014</h1>
        <p>Approve, revise or reject an answer before it reaches students.</p>
      </header>
      <div className="staff-review-detail-grid">
        <article className="staff-panel staff-review-content">
          <span className="staff-source source-dass">TOPIC · SEXUAL HEALTH MISINFORMATION</span>
          <h2>Student question</h2>
          <div className="staff-review-question">“Can an unverified home remedy cure an STI?”</div>
          <h2>Draft answer</h2>
          <div className="staff-review-answer">Online testimonials cannot confirm whether a remedy is safe or effective. A qualified healthcare professional can provide testing and appropriate treatment.</div>
          <p className="staff-review-source">Source: doctor-approved clinical guidance</p>
        </article>
        <aside className="staff-panel staff-review-actions-panel">
          <h2>Review action</h2>
          <label>Medical accuracy<select defaultValue="accurate"><option value="accurate">Looks accurate</option><option value="changes">Needs changes</option></select></label>
          <label>Reviewer note<textarea placeholder="Add review note…" /></label>
          <button className={status === "approved" ? "staff-action is-complete" : "staff-action"} type="button" onClick={() => setStatus("approved")} disabled={status === "approved"}>{status === "approved" ? "Approved" : "Approve answer"}</button>
          <button className={status === "changes" ? "staff-review-request is-complete" : "staff-review-request"} type="button" onClick={() => setStatus("changes")} disabled={status === "changes"}>{status === "changes" ? "Changes requested" : "Request changes"}</button>
          {status !== "pending" && <p className="staff-review-success">Review status recorded in the local mock.</p>}
        </aside>
      </div>
    </section>
  );
}
