import { DOMAINS, ROADMAPS, TUTORIALS, type DomainKey } from "./content";

export const PRIMARY_CTA_CLASS =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors";

export const HEADER_NAV_LINKS = [
  { to: "/roadmaps", label: "Roadmaps" },
  { to: "/tutorials", label: "Tutorials" },
  { to: "/internships", label: "Internships" },
  { to: "/events", label: "Events" },
  { to: "/contact", label: "Contact" },
] as const;

export const HEADER_CTA = {
  label: "Apply for Internship",
  to: "/internships",
} as const;

export const HERO_CONTENT = {
  h1: "Build Skills. Gain Experience. Shape Your Future.",
  subtitle:
    "Explore structured technology roadmaps, learn through practical tutorials, and gain real-world experience through industry-oriented internships.",
  primaryButton: {
    label: "Intern Login",
    to: "/login",
  },
  secondaryLink: {
    label: "Apply for Internship",
    to: "/internships",
  },
  image: {
    src: "/hero-developer.jpg",
    alt: "Minimalist laptop workstation on a clean studio surface",
  },
} as const;

export interface ProofStat {
  value: string;
  label: string;
}

const ACTIVE_ROADMAPS = ROADMAPS.filter((r) => r.domain !== "video");
const TOTAL_GUIDED_PROJECTS = ACTIVE_ROADMAPS.reduce(
  (sum, roadmap) => sum + roadmap.projects.length,
  0,
);

// Only confirmed, data-derived stats are rendered.
// TODO: CONFIRM — Students trained count (previously "100+") and years of experience (previously "2+ Years") are omitted until verified by the owner.
export const PROOF_STATS: ProofStat[] = [
  { value: String(ACTIVE_ROADMAPS.length), label: "Learning domains" },
  { value: String(TUTORIALS.length), label: "Free tutorials" },
  { value: String(TOTAL_GUIDED_PROJECTS), label: "Guided projects" },
  { value: "100%", label: "Free roadmaps & tutorials" },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Pick a roadmap",
    description:
      "Choose one of five tech domains and follow a clear module-by-module learning path.",
  },
  {
    step: "02",
    title: "Build with tutorials and projects",
    description:
      "Practice core skills through step-by-step tutorials and build portfolio-ready projects.",
  },
  {
    step: "03",
    title: "Apply for an internship and gain experience",
    description:
      "Apply for a remote internship, work on practical assignments with mentor guidance, and become eligible for a completion certificate upon successful completion.",
  },
] as const;

// Maximum 3 benefit points across the section.
export const KEY_BENEFITS = [
  {
    title: "Free learning access",
    description:
      "All roadmaps and tutorials are open to read and follow with no tuition fees.",
  },
  {
    title: "Mentor check-ins",
    description:
      "Interns receive regular feedback and guidance from assigned mentors.",
  },
  {
    title: "Remote-first structure",
    description:
      "Learn and collaborate online from anywhere in India on a flexible schedule.",
  },
] as const;

export interface RoadmapCardData {
  key: DomainKey;
  name: string;
  slug: string;
  duration: string;
  level: string;
  tools: string[];
  tutorialCount: number;
  description: string;
}

export const ROADMAP_CARDS: RoadmapCardData[] = DOMAINS.filter(
  (d) => d.key !== "video",
).map((domain) => {
  const roadmap = ROADMAPS.find((r) => r.domain === domain.key);
  const tutorialCount = TUTORIALS.filter((t) => t.domain === domain.key).length;

  return {
    key: domain.key,
    name: domain.name,
    slug: roadmap?.slug ?? "",
    duration: roadmap?.duration ?? domain.duration,
    level: roadmap?.difficulty ?? "Beginner",
    tools: domain.skills.slice(0, 4),
    tutorialCount,
    description: roadmap?.description ?? domain.description,
  };
});

export const INTERNSHIP_DETAILS = {
  eyebrow: "Internships",
  title: "Remote internships for college students and freshers",
  subtitle:
    "Gain practical experience in a structured 4 to 8 week remote program with mentor check-ins and a completion certificate.",
  facts: [
    { label: "Duration", value: "4 to 8 weeks" },
    { label: "Format", value: "Remote-first" },
    { label: "Mentorship", value: "Regular mentor check-ins" },
    { label: "Certificate", value: "Issued upon completion" },
    { label: "Who can apply", value: "College students and freshers" },
    { label: "How to apply", value: "Submit the short online form" },
    { label: "Response time", value: "2 to 3 business days" },
  ],
  applyCta: {
    label: "Apply for internship",
    to: "/internships",
  },
  verifyLink: {
    label: "Verify a certificate",
    to: "/verify",
  },
} as const;

export interface StudentOutcome {
  name: string;
  roleOrCollege: string;
  quote: string;
  photo?: string;
  linkedinUrl?: string;
}

// TODO: CONFIRM — Render Student outcomes only when each testimonial has a full name, college or role, and a photo or LinkedIn link.
export const STUDENT_OUTCOMES: StudentOutcome[] = [];

export interface MentorProfile {
  name: string;
  role: string;
  photo: string;
}

// TODO: CONFIRM — Render Mentors/team only when real entries (name, photo, role) exist.
export const MENTORS: MentorProfile[] = [];

export const FINAL_CTA_CONTENT = {
  eyebrow: "Get Started",
  title: "Start learning or apply for an internship",
  subtitle:
    "Build practical skills, explore structured learning paths, and take your first step towards industry experience.",
  primaryButton: {
    label: "Apply for Internship",
    to: "/internships",
  },
  secondaryLink: {
    label: "Browse Roadmaps",
    to: "/roadmaps",
  },
} as const;

