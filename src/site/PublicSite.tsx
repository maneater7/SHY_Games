import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  ExternalLink,
  HeartHandshake,
  MapPin,
  Menu,
  Play,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { clinics, resources, videos, type ResourceCategory } from "./publicData";
import "./public-site.css";

const categories: Array<ResourceCategory | "All"> = [
  "All",
  "Consent",
  "Sexual health",
  "Relationships",
  "Mental wellbeing",
];

function Logo() {
  return (
    <a className="site-logo" href="/" aria-label="SHY home">
      <img src="/shy-logo.png" alt="SHY — Sexual Health for Youth" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["/resources", "Explore topics"],
    ["/videos", "Videos"],
    ["/clinics", "Clinics & support"],
    ["/about", "About SHY"],
  ];
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Logo />
        <button className="mobile-nav-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-games" href="/games" onClick={() => setOpen(false)}>Games &amp; activities <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="nav-help" href="/get-help" onClick={() => setOpen(false)}>Get help <ArrowRight size={16} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>Clear, supportive sexual-health education for young people.</p>
        </div>
        <div><h2>Explore</h2><a href="/resources">Topics</a><a href="/videos">Videos</a><a href="/clinics">Clinics & support</a><a href="/blog">SHY journal</a></div>
        <div><h2>SHY</h2><a href="/about">About us</a><a href="/get-help">Get help</a><a href="/chat">Ask SHY</a><a href="/community">Community forum</a><a href="/games">Interactive activities</a><a href="/about#privacy">Privacy approach</a></div>
      </div>
      <div className="footer-bottom">
        <span>Educational information, not medical diagnosis or emergency care.</span>
        <span>© SHY · Taylor&apos;s University, Group 59</span>
      </div>
    </footer>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return <><Header />{children}<Footer /></>;
}

function HealthFoundations() {
  return <><section className="health-definition"><div className="quote-mark" aria-hidden="true">“</div><p className="eyebrow">Start with the basics</p><h2>What is sexual health?</h2><blockquote>“A state of physical, emotional, mental and social well-being in relation to sexuality—not merely the absence of disease.”</blockquote><p>Sexual rights should be respected, protected, and fulfilled. SHY makes space for questions, choices, and support without judgement.</p></section><section className="why-section"><div className="why-spark why-spark-one" aria-hidden="true">✦</div><div className="why-spark why-spark-two" aria-hidden="true">✦</div><p className="eyebrow">Why it matters</p><h2>Knowledge helps you make informed choices.</h2><p className="why-lede">Your questions deserve clear answers, kind support, and room to choose what feels right for you.</p><div className="why-grid"><article><span>01</span><div className="why-icon">♡</div><h3>Promote awareness</h3><p>Build understanding of sexual health issues and trusted support.</p></article><article><span>02</span><div className="why-icon">✎</div><h3>Enhance education</h3><p>Find clear, youth-friendly information for questions that are hard to ask.</p></article><article><span>03</span><div className="why-icon">＋</div><h3>Make testing easier</h3><p>Reduce stigma and learn what to expect from confidential services.</p></article></div></section><section className="stats-section"><p className="eyebrow">Keep learning</p><h2>Global and local context.</h2><div className="stats-grid"><div><strong>374M</strong><span>New STIs globally (2020)</span></div><div><strong>62%</strong><span>Youth chlamydia cases (MY)</span></div><div><strong>10,000</strong><span>Teen pregnancies recorded over five years</span></div><div><strong>95%</strong><span>Sexual transmission</span></div></div><small>Figures are included as educational context. Check cited sources and qualified providers for current guidance.</small></section><section className="events-section"><p className="eyebrow">Stay connected</p><h2>SHY events calendar</h2><div className="event-calendar"><div className="event-month"><strong>2026</strong><span>November · Upcoming</span></div><div className="calendar-date"><strong>18</strong><span>WED</span></div><article><time>18 November</time><h3>Taylor&apos;s Cares: SHY Youth Days</h3><p>A youth-focused day for conversations, education, and support at Taylor&apos;s University.</p></article><article><time>Coming soon</time><h3>Sexual health awareness workshops</h3><p>Follow SHY for future student sessions, peer support, and educational events.</p></article><article><time>Past event</time><h3>World AIDS Day 2024</h3><p>Community awareness and conversations about testing, prevention, and support.</p></article></div></section></>;
}

function Home() {
  return (
    <Layout>
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><ShieldCheck size={17} aria-hidden="true" /> Private by default</p>
            <h1>SHY doesn&apos;t mean you have to be shy.</h1>
            <p className="hero-motto">Your body. Your questions. Your voice.</p>
            <p className="hero-lede">SHY is a calm, judgement-free place to learn about sexual health, relationships, and wellbeing. Browse anonymously—no account needed.</p>
            <div className="hero-actions"><a className="button button-primary" href="/resources">Explore topics <ArrowRight size={17} /></a><a className="button button-secondary" href="/games">Play activities</a></div>
            <div className="privacy-note"><ShieldCheck size={18} aria-hidden="true" /><span>Your browsing and game progress stay on your device by default.</span></div>
          </div>
          <div className="hero-art" aria-label="SHY supportive learning illustration">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-card"><HeartHandshake size={33} aria-hidden="true" /><strong>A space to ask</strong><span>Learn without judgement.</span></div>
          </div>
        </section>

        <HealthFoundations />

        <section className="section-block section-tint">
          <div className="section-heading"><div><p className="eyebrow">Start here</p><h2>Find information that fits your question.</h2></div><a className="text-link" href="/resources">View all topics <ArrowRight size={16} /></a></div>
          <div className="resource-grid">{resources.slice(0, 3).map((item) => <ResourceCard key={item.slug} item={item} />)}</div>
        </section>

        <section className="section-block">
          <div className="activity-bridge">
            <div><p className="eyebrow">Learn by doing</p><h2>Try an interactive activity.</h2><p>Explore scenarios about consent, relationships, and sexual health. Your progress and scores remain private on this device.</p><a className="button button-primary" href="/games">Open activities <ArrowRight size={17} /></a></div>
            <div className="activity-pills"><span>Red Flag or Green Flag?</span><span>Myth or Fact?</span><span>What Would You Do?</span><span>DASS-21 check-in · 18+</span></div>
          </div>
        </section>

        <section className="section-block section-tint">
          <div className="section-heading"><div><p className="eyebrow">Watch & listen</p><h2>Short videos, clear takeaways.</h2></div><a className="text-link" href="/videos">See all videos <ArrowRight size={16} /></a></div>
          <div className="video-grid">{videos.slice(0, 2).map((video) => <VideoCard key={video.title} video={video} />)}</div>
        </section>

        <section className="section-block">
          <div className="clinic-spotlight"><div><p className="eyebrow">Find support</p><h2>Help is available when you want it.</h2><p>Browse campus and community support options, including confidential services and crisis resources.</p><a className="button button-secondary" href="/clinics">Find clinics & support <ArrowRight size={17} /></a></div><div className="clinic-mini-list">{clinics.slice(0, 2).map((clinic) => <div key={clinic.name}><MapPin size={18} aria-hidden="true" /><span><strong>{clinic.name}</strong><small>{clinic.area}</small></span></div>)}</div></div>
        </section>
      </main>
    </Layout>
  );
}

function ResourceCard({ item }: { item: (typeof resources)[number] }) {
  const [open, setOpen] = useState(false);
  return <><button className={`resource-card resource-card-${item.category.toLowerCase().replace(" ", "-")}`} type="button" onClick={() => setOpen(true)}><span className="resource-art" aria-hidden="true"><HeartHandshake size={28} /></span><span className="card-kicker">{item.category}</span><h3>{item.title}</h3><p>{item.takeaway}</p><span className="card-link">Open guide <ArrowRight size={15} /></span><small>{item.reviewed} · Doctor-reviewed</small></button>{open && <div className="resource-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section className="resource-modal" role="dialog" aria-modal="true" aria-labelledby={`resource-${item.slug}`}><button className="modal-close" type="button" onClick={() => setOpen(false)} aria-label="Close guide"><X size={20} /></button><span className="card-kicker">{item.category}</span><h2 id={`resource-${item.slug}`}>{item.title}</h2><p className="modal-takeaway">{item.takeaway}</p>{item.category === "Sexual health" && <img className="modal-visual" src="/sti-visual.jpg" alt="Illustration about noticing symptoms and seeking testing" />}<h3>What to know</h3><p>{item.summary}</p><p>You can explore this guide without signing in or sharing personal details. If you need medical advice, contact a qualified healthcare professional.</p><div className="modal-actions"><a className="button button-primary" href="/games">Try a related activity <ArrowRight size={16} /></a><button className="button button-secondary" type="button" onClick={() => setOpen(false)}>Close</button></div><small>{item.reviewed} · Content reviewed for educational use.</small></section></div>}</>;
}

function VideoCard({ video }: { video: (typeof videos)[number] }) {
  const [showTranscript, setShowTranscript] = useState(false);
  return <article className="video-card"><div className="video-thumb"><button type="button" aria-label={`Preview ${video.title}`} onClick={() => setShowTranscript(!showTranscript)}><Play size={21} fill="currentColor" /></button><span>{video.duration}</span></div><div className="video-card-body"><span className="card-kicker">{video.topic}</span><h3>{video.title}</h3><p>{video.description}</p><button className="transcript-button" type="button" onClick={() => setShowTranscript(!showTranscript)}>{showTranscript ? "Hide transcript" : "Read transcript"} <ChevronDown size={15} /></button>{showTranscript && <p className="transcript">{video.transcript}</p>}</div></article>;
}

function ResourcesPage() {
  const [category, setCategory] = useState<ResourceCategory | "All">("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => resources.filter((item) => (category === "All" || item.category === category) && `${item.title} ${item.takeaway}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <Layout><main className="page-main"><div className="page-intro"><p className="eyebrow">Explore topics</p><h1>Information for real questions.</h1><p>Start with a short, plain-language guide. SHY is educational and not a substitute for professional care.</p></div><div className="filter-bar"><label className="search-field"><Search size={18} aria-hidden="true" /><span className="sr-only">Search topics</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search topics" /></label><div className="filter-pills" role="group" aria-label="Filter topics">{categories.map((item) => <button key={item} className={category === item ? "is-active" : ""} type="button" onClick={() => setCategory(item)}>{item}</button>)}</div></div><div className="resource-grid resource-grid-wide">{filtered.map((item) => <ResourceCard key={item.slug} item={item} />)}</div>{filtered.length === 0 && <div className="empty-state"><CircleHelp size={24} /><p>No topics match that search yet.</p></div>}</main></Layout>;
}

function ResourceDetail({ slug }: { slug: string }) {
  const item = resources.find((resource) => resource.slug === slug) ?? resources[0];
  return <Layout><main className="page-main detail-page"><a className="back-link" href="/resources">← Back to topics</a><span className="card-kicker">{item.category}</span><h1>{item.title}</h1><p className="detail-lede">{item.takeaway}</p><div className="detail-layout"><article><h2>What to know</h2><p>{item.summary}</p><p>There is no one right pace for learning or asking for support. Take what is useful, check information with a qualified professional when needed, and choose the next step that feels safe for you.</p><div className="support-callout"><ShieldCheck size={20} /><div><strong>Privacy-first by design</strong><p>You can read this information without signing in or sharing personal details.</p></div></div></article><aside><h2>Keep exploring</h2><a href="/games">{item.relatedGame} <ArrowRight size={16} /></a><a href="/videos">Related videos <ArrowRight size={16} /></a><small>{item.reviewed}<br />Content reviewed for educational use.</small></aside></div></main></Layout>;
}

function VideosPage() {
  return <Layout><main className="page-main"><div className="page-intro"><p className="eyebrow">Videos</p><h1>Watch, pause, come back later.</h1><p>Short educational explainers with captions and transcripts. No advertising or account required.</p></div><div className="video-grid video-grid-wide">{videos.map((video) => <VideoCard key={video.title} video={video} />)}</div></main></Layout>;
}

function ClinicMap({ selected, onSelect }: { selected: string; onSelect: (name: string) => void }) {
  const positions = ["map-pin-one", "map-pin-two", "map-pin-three"];
  return <div className="clinic-map" aria-label="Illustrated map of support locations">
    <div className="map-road map-road-one" /><div className="map-road map-road-two" /><div className="map-road map-road-three" />
    <span className="map-area map-area-one">SUBANG JAYA</span><span className="map-area map-area-two">PETALING JAYA</span><span className="map-area map-area-three">CAMPUS</span>
    {clinics.map((clinic, index) => <button key={clinic.name} type="button" className={`map-pin ${positions[index]} ${selected === clinic.name ? "is-selected" : ""}`} onClick={() => onSelect(clinic.name)} aria-label={`Show ${clinic.name}`}><MapPin size={22} fill="currentColor" /></button>)}
    <div className="map-legend"><MapPin size={15} fill="currentColor" /> Support location</div>
  </div>;
}

function ClinicsPage() {
  const [query, setQuery] = useState("");
  const [selectedClinic, setSelectedClinic] = useState(clinics[0].name);
  const filtered = clinics.filter((item) => `${item.name} ${item.area} ${item.services.join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  return <Layout><main className="page-main"><div className="page-intro"><p className="eyebrow">Clinics & support</p><h1>Find a next step that feels safe.</h1><p>Always check current hours and services before travelling. Ask providers about confidentiality and access.</p></div><label className="search-field standalone-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search clinics</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by area or service" /></label><div className="clinic-explorer"><ClinicMap selected={selectedClinic} onSelect={setSelectedClinic} /><div className="clinic-list">{filtered.map((clinic) => <article className={`clinic-card ${selectedClinic === clinic.name ? "is-selected" : ""}`} key={clinic.name} onClick={() => setSelectedClinic(clinic.name)}><div className="clinic-card-heading"><MapPin size={21} aria-hidden="true" /><div><h2>{clinic.name}</h2><p>{clinic.area}</p></div></div><div className="tag-row">{clinic.services.map((service) => <span key={service}>{service}</span>)}</div><p><strong>Hours:</strong> {clinic.hours}</p><p><strong>Access:</strong> {clinic.access}</p><a href={clinic.directions} target="_blank" rel="noopener noreferrer">Check directions <ExternalLink size={15} /></a></article>)}</div></div></main></Layout>;
}

function AboutPage() {
  const team = [
    ["/team-priya.png", "Dr. Priya Madhavan", "Health and medical sciences", "Associate Professor contributing health and medical sciences guidance."],
    ["/team-durga.png", "Dr. Durga Vettivel", "School of Medicine", "Senior Lecturer supporting clinical framing, safeguarding, and review."],
    ["/team-poornima.png", "Dr. Poornima Mahadevappa", "Computer science", "Lecturer contributing digital health and technology perspective."],
  ];
  return <Layout><main className="page-main about-page"><div className="page-intro"><p className="eyebrow">About SHY</p><h1>Supportive information, designed with young people in mind.</h1><p>SHY is a Taylor&apos;s University Group 59 project created to make sexual-health learning easier to access and less judgemental.</p></div><section className="mission-visual"><div className="mission-core">Our<br />mission</div><div className="mission-node mission-node-top"><span className="mission-icon">♡</span><strong>Promote empowerment</strong><span>Support informed choices for young people.</span></div><div className="mission-node mission-node-right"><span className="mission-icon">♧</span><strong>Accessible care</strong><span>Make trusted support easier to reach.</span></div><div className="mission-node mission-node-bottom"><span className="mission-icon">⌕</span><strong>Research &amp; community</strong><span>Learn, listen, and improve together.</span></div><div className="mission-node mission-node-left"><span className="mission-icon">⌕</span><strong>Digital platforms</strong><span>Use thoughtful technology to connect people with knowledge.</span></div></section><div className="about-grid"><section><h2>What SHY is for</h2><p>We bring together plain-language information, educational videos, interactive activities, and pathways to human support. Content is developed with clinical oversight framing from Dr. Durga Vettivel and the School of Medicine.</p></section><section><h2>What SHY is not</h2><p>SHY does not diagnose, prescribe, monitor people, or provide 24/7 emergency care. If there is immediate danger, call 999. For other support, use a qualified healthcare or support service.</p></section><section id="privacy"><h2>Our privacy approach</h2><p>Browsing is anonymous by default. Games keep progress and scores on the device. The voluntary DASS-21 check-in is adult-only and memory-only unless someone explicitly chooses a consented human-support escalation.</p></section><section><h2>Keep your choice</h2><p>You can skip, leave, or return later. No public leaderboards, streaks, badges, or individual analytics are part of the learning experience.</p></section></div><section className="team-section"><div className="section-heading"><div><p className="eyebrow">The people behind SHY</p><h2>Built with care and clinical guidance.</h2></div></div><div className="team-grid">{team.map(([image, name, role, bio]) => <article className="team-card" key={name}><div className="team-photo"><img src={image} alt={name} /></div><div className="team-caption"><span className="card-kicker">{role}</span><h3>{name}</h3><p>{bio}</p></div></article>)}</div></section></main></Layout>;
}

function SupportingPage({ kind }: { kind: "help" | "chat" | "contact" | "community" | "blog" }) {
  const content = {
    help: ["Get help & support", "Find confidential support options, crisis resources, and a safe next step.", "Browse clinics and support options without sharing your identity."],
    chat: ["Ask SHY", "A calm place to start a question.", "This local preview keeps the conversation boundary clear: educational information is not diagnosis or emergency care. Human escalation requires explicit consent."],
    contact: ["Contact SHY", "Questions about the project, content, or accessibility?", "For immediate danger, call 999. For health advice, contact a qualified healthcare provider."],
    community: ["Community forum", "A moderated space for learning and shared perspectives.", "Community features are planned with safeguarding, moderation, and privacy controls before public launch."],
    blog: ["SHY journal", "Longer reads, explainers, and project updates.", "Explore the topic guides and videos while new articles are being reviewed."],
  }[kind];
  return <Layout><main className="page-main supporting-page"><div className="supporting-hero"><p className="eyebrow">SHY · {kind}</p><h1>{content[0]}</h1><p>{content[1]}</p></div><div className="supporting-grid"><section><HeartHandshake size={28} /><h2>Designed around your choice</h2><p>{content[2]}</p></section><section><ShieldCheck size={28} /><h2>Private by default</h2><p>Browsing does not require an account, name, or email. Choose whether and when to continue.</p></section></div><div className="hero-actions"><a className="button button-primary" href="/resources">Explore topics <ArrowRight size={16} /></a><a className="button button-secondary" href="/games">Games &amp; activities</a></div></main></Layout>;
}

export function PublicSite() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return <Home />;
  if (path === "/resources") return <ResourcesPage />;
  if (path.startsWith("/resources/")) return <ResourceDetail slug={path.split("/")[2] ?? ""} />;
  if (path === "/videos") return <VideosPage />;
  if (path === "/clinics") return <ClinicsPage />;
  if (path === "/about") return <AboutPage />;
  if (path === "/get-help") return <SupportingPage kind="help" />;
  if (path === "/chat") return <SupportingPage kind="chat" />;
  if (path === "/contact") return <SupportingPage kind="contact" />;
  if (path === "/community") return <SupportingPage kind="community" />;
  if (path === "/blog") return <SupportingPage kind="blog" />;
  return null;
}
