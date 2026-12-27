export type ResourceCategory =
  | "Consent"
  | "Sexual health"
  | "Relationships"
  | "Mental wellbeing";

export type InfoCard = {
  slug: string;
  title: string;
  category: ResourceCategory;
  takeaway: string;
  summary: string;
  reviewed: string;
  relatedGame: string;
};

export type VideoItem = {
  title: string;
  topic: ResourceCategory;
  duration: string;
  description: string;
  transcript: string;
};

export type ClinicItem = {
  name: string;
  area: string;
  services: string[];
  hours: string;
  access: string;
  directions: string;
};

export const resources: InfoCard[] = [
  {
    slug: "consent-and-boundaries",
    title: "Consent and boundaries",
    category: "Consent",
    takeaway: "Consent should be clear, voluntary, informed, and able to change at any time.",
    summary: "Learn how to communicate boundaries, notice uncertainty, and support someone who says no.",
    reviewed: "Reviewed Dec 2026",
    relatedGame: "What Would You Do?",
  },
  {
    slug: "stis-and-testing",
    title: "STIs and testing",
    category: "Sexual health",
    takeaway: "Testing is a normal part of looking after your health, not a judgement.",
    summary: "Understand common symptoms, prevention, and when a confidential service can help.",
    reviewed: "Reviewed Dec 2026",
    relatedGame: "Myth or Fact?",
  },
  {
    slug: "healthy-relationships",
    title: "Healthy relationships",
    category: "Relationships",
    takeaway: "Respect, honesty, and space to make your own choices are healthy relationship signals.",
    summary: "Explore communication, trust, digital boundaries, and signs that extra support may help.",
    reviewed: "Reviewed Dec 2026",
    relatedGame: "Red Flag or Green Flag?",
  },
  {
    slug: "looking-after-your-wellbeing",
    title: "Looking after your wellbeing",
    category: "Mental wellbeing",
    takeaway: "Small steps and trusted support can make difficult moments feel more manageable.",
    summary: "Find grounding ideas and support routes. SHY is educational and does not diagnose.",
    reviewed: "Reviewed Dec 2026",
    relatedGame: "DASS-21 check-in",
  },
];

export const videos: VideoItem[] = [
  {
    title: "What does consent sound like?",
    topic: "Consent",
    duration: "4 min",
    description: "A short, practical introduction to checking in and respecting a changed mind.",
    transcript: "Consent is an ongoing conversation. Ask, listen, and make space for a clear yes or no.",
  },
  {
    title: "Getting ready for a health appointment",
    topic: "Sexual health",
    duration: "5 min",
    description: "What to expect from a confidential clinic visit and questions you can ask.",
    transcript: "You can ask about confidentiality, testing, treatment, and what happens next.",
  },
  {
    title: "Supporting a friend",
    topic: "Relationships",
    duration: "3 min",
    description: "How to listen without taking over and help someone find trusted support.",
    transcript: "Believe them, avoid blame, ask what support they want, and respect their choices.",
  },
];

export const clinics: ClinicItem[] = [
  {
    name: "Taylor's University Student Counselling",
    area: "Subang Jaya campus",
    services: ["Wellbeing support", "Referrals", "Confidential appointments"],
    hours: "Check current campus hours before visiting",
    access: "Student service; ask about privacy and appointment options",
    directions: "https://maps.google.com/?q=Taylor%27s+University+Lakeside+Campus",
  },
  {
    name: "Klinik Kesihatan Kelana Jaya",
    area: "Petaling Jaya",
    services: ["General health", "Sexual health advice", "Testing referrals"],
    hours: "Check the clinic's current opening hours",
    access: "Ask staff about confidential care and available services",
    directions: "https://maps.google.com/?q=Klinik+Kesihatan+Kelana+Jaya",
  },
  {
    name: "Talian Kasih",
    area: "Malaysia-wide support line",
    services: ["Crisis support", "Referrals", "Safeguarding support"],
    hours: "24 hours",
    access: "Call 15999 or use the official current channel",
    directions: "https://www.kpwkm.gov.my/",
  },
];
