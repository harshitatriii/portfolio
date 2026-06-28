/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR THE WHOLE SITE
 * ─────────────────────────────────────────────────────────────
 *  Edit anything about you here — name, links, jobs, projects,
 *  skills. Every component reads from this file, so you never
 *  have to hunt through the UI code to update a bullet point.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Harshit Atri",
  firstName: "Harshit",
  role: "Backend Engineer",
  // The one-liner under your name in the hero
  tagline: "I build the money-movement, pricing, and KYC systems behind a live FinTech platform.",
  // Short handle used for the terminal prompt: harshit@portfolio
  handle: "harshit",
  host: "portfolio",
  location: "Gurugram, India",
  availability: "Open to Software / Backend Engineering roles",
  openToWork: true,
  // Typed phrases that cycle in the hero
  rotatingTitles: [
    "Backend Engineer",
    "Django REST + PostgreSQL",
    "Java · Spring Boot",
    "FinTech systems builder",
  ],
  summary:
    "Backend engineer with ~9 months shipping production code for a live FinTech platform. I build transaction flows, fee/pricing engines, REST APIs and KYC integrations in Python/Django REST — with Java/Spring Boot from enterprise systems — and like owning a feature end-to-end: design, implementation, testing and production debugging.",
};

export const contact = {
  email: "harshitatri74@gmail.com",
  phone: "+91 8859879188",
  github: "https://github.com/harshitatriii",
  githubUser: "harshitatriii",
  linkedin: "https://www.linkedin.com/in/harshit-atriii",
  linkedinUser: "harshit-atriii",
  instagram: "https://www.instagram.com/harshitatriii?ighs=MTdhYjFnM3ZyNmF2eQ==",
  instagramUser: "harshitatriii",
  // Primary resume shown in the nav / hero (Python/Django focused)
  resume: "/Harshit_Atri_Resume.pdf",
  // Optional second, Java-focused resume
  resumeAlt: "/Harshit_Atri_Java_Resume.pdf",
  // Optional: a Formspree form ID makes the contact form actually send email.
  // Create a free form at https://formspree.io and paste the id (e.g. "xmyzabcd").
  // Leave empty to fall back to a mailto: link.
  formspreeId: "",
};

/** Headline numbers shown as the "stat strip". Keep these honest + specific. */
export const stats = [
  { value: "~9", label: "months shipping production code", suffix: "mo" },
  { value: "20", label: "PRs merged to production · Frax & DP World", suffix: "+" },
  { value: "200", label: "DSA problems solved", suffix: "+" },
  { value: "2", label: "internships · Frax Digital & DP World", suffix: "" },
];

export type Job = {
  company: string;
  team?: string;
  role: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  blurb: string;
  stack: string[];
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "Frax Digital Pvt. Ltd.",
    role: "Backend Engineer — Intern",
    location: "Gurugram, India",
    start: "Jan 2026",
    end: "Present",
    current: true,
    blurb:
      "Live FinTech platform for fractional / alternative investments — trading, portfolio and payouts.",
    stack: ["Python", "Django REST", "PostgreSQL", "Celery", "AWS S3", "CloudWatch"],
    highlights: [
      "Own the core buy/sell transaction and portfolio flows in Django REST + PostgreSQL — order processing, holdings updates, 3-year returns, and FraX/market price versioning on a live product.",
      "Built a configurable fee engine — platform fees, exit loads and expense ratios per property, plus work-email-verified corporate discounts across buy and sell flows.",
      "Integrated Hyperverge e-sign/KYC with biometric, OTP and work-email verification in onboarding — hardening identity checks for regulated financial onboarding.",
      "Fixed a P0 bug causing incorrect sell-flow fee deductions on customer payouts — corrected the money-movement logic and added unit tests over the buy/sell flows.",
      "Built invoice generation with S3 signed URLs and a Celery + cron content pipeline (news → AI generation → publish); debugged prod via CloudWatch and ran schema migrations.",
    ],
  },
  {
    company: "DP World — Cargoes Technologies",
    role: "Software Engineering Intern",
    location: "Gurugram, India",
    start: "Jun 2025",
    end: "Aug 2025",
    blurb:
      "Enterprise Warehouse Management System (WMS) powering large-scale global logistics.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "JUnit", "Azure DevOps", "Git"],
    highlights: [
      "Built and enhanced RESTful APIs for an enterprise Warehouse Management System supporting large-scale logistics, using Java and Spring Boot with a clean service-layer architecture.",
      "Optimized PostgreSQL-backed services through query tuning and backend refactoring to improve API response times and reliability.",
      "Wrote JUnit tests to raise coverage and reduce regressions; collaborated in a 15-engineer agile team using Git and Azure DevOps.",
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
  accent?: "cyan" | "green" | "purple";
};

export const projects: Project[] = [
  {
    name: "NAAC Criteria Automation Platform",
    tagline: "Full-stack accreditation management used by 400+ students & faculty",
    description:
      "A platform that digitizes the university accreditation workflow — document submission, audit trails and role-based approvals — replacing a slow manual process.",
    stack: ["Java", "Spring Boot", "React", "PostgreSQL"],
    highlights: [
      "Spring Boot REST APIs for role-based auth, document uploads, audit logs and workflow tracking.",
      "Modular PostgreSQL backend with secure role-based access control.",
      "React progress dashboards giving faculty real-time visibility into criteria completion.",
    ],
    accent: "cyan",
  },
  {
    name: "LiveBlogify — AI Content Automation",
    tagline: "Turns video / audio into publish-ready blog posts",
    description:
      "An automation pipeline that converts spoken media into summarized, structured blog content using speech-to-text and NLP — built for scale and hands-off publishing.",
    stack: ["Python", "Django", "NLP", "Speech-to-Text"],
    highlights: [
      "Speech-to-text + NLP pipeline that summarizes long-form media into clean articles.",
      "Django backend workflows for scalable media processing and automated publishing.",
      "Designed for throughput — queue-friendly, batch-ready processing.",
    ],
    accent: "green",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  { label: "Languages", items: ["Python", "Java", "JavaScript", "SQL"] },
  {
    label: "Backend",
    items: [
      "Django REST Framework",
      "Celery",
      "REST APIs",
      "async / cron processing",
      "Spring Boot",
      "service-layer architecture",
    ],
  },
  { label: "Databases", items: ["PostgreSQL", "MySQL"] },
  { label: "Cloud & Tools", items: ["AWS (S3, CloudWatch)", "Git / GitHub", "Postman"] },
  { label: "Frontend", items: ["React.js", "HTML", "CSS", "Bootstrap"] },
  {
    label: "Practices",
    items: ["API design", "Unit testing (JUnit)", "Debugging", "Code reviews", "Agile / Scrum", "Git workflows"],
  },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "K.R. Mangalam University, Gurugram",
  detail: "CGPA 8.1",
  period: "Completed Jun 2026",
};

export const achievements = [
  "Merged 20+ PRs to production across Frax (live FinTech) and DP World — spanning trading flows, payments/fee logic, pricing and KYC integrations.",
  "Solved 200+ DSA problems on LeetCode / HackerRank.",
  "HackerRank 5-star Java, 4-star Python.",
];

/** Optional badges rendered as little pills in the achievements area. */
export const badges = [
  { label: "HackerRank Java", value: "5★" },
  { label: "HackerRank Python", value: "4★" },
  { label: "DSA solved", value: "200+" },
  { label: "PRs merged", value: "20+" },
];

/** Verifiable certificates — rendered as linked pills in the proof-of-work area. */
export const certifications = [
  {
    label: "Problem Solving (Basic)",
    issuer: "HackerRank",
    href: "https://www.hackerrank.com/certificates/aa250221729a",
  },
];
