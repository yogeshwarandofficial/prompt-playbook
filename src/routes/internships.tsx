import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Award,
  MapPin,
  Briefcase,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  LogIn,
} from "lucide-react";
import { ApplicationModal } from "@/components/site/ApplicationModal";
import {
  createSeoHead,
  getBreadcrumbSchema,
  getInternshipProgramSchema,
  getFaqSchema,
} from "@/lib/seo";
import { INTERNSHIPS_PAGE_KEYWORDS } from "@/lib/seo-keywords";
import { JsonLd } from "@/components/site/JsonLd";
import { type DomainKey } from "@/data/content";

export const Route = createFileRoute("/internships")({
  head: () =>
    createSeoHead({
      title: "Remote Tech Internships for Students & Freshers 2026 | Infynux Academy",
      description:
        "Apply for free remote tech internships in India. Work on live commercial projects in Web Development, AWS Cloud, Flutter Mobile Apps, and AI with 1-on-1 mentorship, GitHub code reviews, and verifiable certificates.",
      path: "/internships",
      keywords: INTERNSHIPS_PAGE_KEYWORDS,
      category: "Tech Internships & Career Experience",
    }),
  component: InternshipsPage,
});

const DEFAULT_INTERNSHIPS = [
  {
    id: "web-dev",
    key: "web" as DomainKey,
    category: "Web Development",
    name: "Web Development Internship",
    description:
      "Build full-stack web applications using React, TypeScript, Node.js, and databases with weekly guidance and milestone reviews.",
    skills: ["React", "JavaScript", "HTML/CSS", "Node.js", "Git", "REST APIs"],
    duration: "1–3 Months",
    image: "/fullstack-image.avif",
    roadmapSlug: "full-stack-web-development",
  },
  {
    id: "cloud-aws",
    key: "cloud" as DomainKey,
    category: "Cloud Computing",
    name: "Cloud AWS Internship",
    description:
      "Design and deploy scalable cloud infrastructure using AWS core services, IAM, S3, EC2, and serverless architectures.",
    skills: ["AWS", "EC2", "S3", "Lambda", "IAM", "CloudWatch"],
    duration: "1–3 Months",
    image: "/cloud-image.jpg",
    roadmapSlug: "cloud-computing-aws",
  },
  {
    id: "app-dev",
    key: "app" as DomainKey,
    category: "App Development",
    name: "App Development Internship",
    description:
      "Develop cross-platform and native mobile apps with Flutter and Kotlin, implementing real-time features and responsive UI.",
    skills: ["Flutter", "Dart", "Kotlin", "Firebase", "REST APIs"],
    duration: "1–3 Months",
    image: "/app-image.avif",
    roadmapSlug: "app-development",
  },
  {
    id: "ai-automation",
    key: "ai" as DomainKey,
    category: "AI & Automation",
    name: "AI & Automation Internship",
    description:
      "Work on artificial intelligence applications, workflow automation with Python, LLM integrations, and modern AI pipelines.",
    skills: ["Python", "LangChain", "OpenAI API", "Workflow Automation", "Data Handling"],
    duration: "1–3 Months",
    image: "/ai-image.avif",
    roadmapSlug: "ai-and-automation",
  },
  {
    id: "digital-marketing",
    key: "marketing" as DomainKey,
    category: "Digital Marketing",
    name: "Digital Marketing Internship",
    description:
      "Execute data-driven digital marketing campaigns, on-page and technical SEO, content strategies, and social media growth.",
    skills: ["SEO", "Google Analytics 4", "Meta Ads", "Content Strategy", "Email Marketing"],
    duration: "1–2 Months",
    image: "/digital marketing-image.avif",
    roadmapSlug: "digital-marketing",
  },
  {
    id: "video-editing",
    key: "video" as DomainKey,
    category: "Video Production",
    name: "Video Editing & Production Internship",
    description:
      "Create compelling visual stories, master Premiere Pro and DaVinci Resolve, color grading, and dynamic social content.",
    skills: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Color Grading", "Audio Mixing"],
    duration: "1–2 Months",
    image: "",
    roadmapSlug: "",
  },
];

const DOMAIN_IMAGE_MAP: Record<string, string> = {
  web: "/fullstack-image.avif",
  cloud: "/cloud-image.jpg",
  app: "/app-image.avif",
  ai: "/ai-image.avif",
  marketing: "/digital marketing-image.avif",
};

const DOMAIN_CATEGORY_MAP: Record<string, string> = {
  web: "Web Development",
  cloud: "Cloud Computing",
  app: "App Development",
  ai: "AI & Automation",
  marketing: "Digital Marketing",
  video: "Video Production",
};

const INTERNSHIP_FAQS = [
  {
    question: "Who is eligible to apply for Infynux Academy remote tech internships?",
    answer:
      "College students (B.Tech, BE, BCA, MCA, BSc CS), fresh graduates, and self-taught developers across India seeking structured hands-on experience, project mentorship, and portfolio building are welcome to apply.",
    q: "Who is eligible to apply for Infynux Academy remote tech internships?",
    a: "College students (B.Tech, BE, BCA, MCA, BSc CS), fresh graduates, and self-taught developers across India seeking structured hands-on experience, project mentorship, and portfolio building are welcome to apply.",
  },
  {
    question: "Are the internships completely remote and flexible for college students?",
    answer:
      "Yes, all internships at Infynux Academy are 100% remote. Tasks, milestones, code reviews, and mentor guidance are coordinated online, allowing students to participate smoothly alongside their regular college semester schedules.",
    q: "Are the internships completely remote and flexible for college students?",
    a: "Yes, all internships at Infynux Academy are 100% remote. Tasks, milestones, code reviews, and mentor guidance are coordinated online, allowing students to participate smoothly alongside their regular college semester schedules.",
  },
  {
    question: "Will I receive a verifiable certificate and letter of recommendation?",
    answer:
      "Yes. Upon completing your assigned milestones and passing your final project review, you receive a tamper-proof verifiable digital certificate with a unique certificate ID and an official experience letter for your resume and LinkedIn.",
    q: "Will I receive a verifiable certificate and letter of recommendation?",
    a: "Yes. Upon completing your assigned milestones and passing your final project review, you receive a tamper-proof verifiable digital certificate with a unique certificate ID and an official experience letter for your resume and LinkedIn.",
  },
  {
    question: "Is there any registration fee or hidden cost for the internship?",
    answer:
      "No. Infynux Academy provides 100% free tuition and open project opportunities to support student learning and career transitions into software engineering.",
    q: "Is there any registration fee or hidden cost for the internship?",
    a: "No. Infynux Academy provides 100% free tuition and open project opportunities to support student learning and career transitions into software engineering.",
  },
  {
    question: "Can I add the internship project code to my personal GitHub repository?",
    answer:
      "Yes! Every intern works on real commercial and open-source style modules. You are encouraged to push your code to your GitHub portfolio to demonstrate practical expertise to future employers.",
    q: "Can I add the internship project code to my personal GitHub repository?",
    a: "Yes! Every intern works on real commercial and open-source style modules. You are encouraged to push your code to your GitHub portfolio to demonstrate practical expertise to future employers.",
  },
];

function resolveDomainKey(domainKey: string, name: string): string {
  if (DOMAIN_CATEGORY_MAP[domainKey]) return domainKey;
  const lower = `${domainKey} ${name}`.toLowerCase();
  if (lower.includes("cloud") || lower.includes("aws")) return "cloud";
  if (lower.includes("app") || lower.includes("flutter") || lower.includes("mobile")) return "app";
  if (lower.includes("ai") || lower.includes("automation") || lower.includes("ml")) return "ai";
  if (lower.includes("marketing") || lower.includes("seo")) return "marketing";
  if (lower.includes("video")) return "video";
  return "web";
}

function InternshipVisual({
  domainKey,
  name,
}: {
  domainKey: string;
  name: string;
  image?: string;
}) {
  const resolvedKey = resolveDomainKey(domainKey, name);
  const mappedImage = DOMAIN_IMAGE_MAP[resolvedKey] || "";

  if (mappedImage) {
    return (
      <div className="relative h-full min-h-[220px] w-full bg-[#F5F6F3] overflow-hidden">
        <img
          src={mappedImage}
          alt={`${name} workspace`}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    );
  }

  // Restrained timeline visual for Video Production
  return (
    <div
      className="relative h-full min-h-[220px] w-full bg-[#101112] p-5 flex flex-col justify-center gap-3 overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
        <span>Timeline Studio</span>
        <span className="text-[#84966B]">4K · Color</span>
      </div>
      <div className="space-y-2 rounded-lg border border-[#23262B] bg-[#16181C] p-3">
        <div className="h-3 w-full rounded bg-[#23262B] overflow-hidden">
          <div className="h-full w-3/5 bg-[#84966B]" />
        </div>
        <div className="h-3 w-full rounded bg-[#23262B] overflow-hidden flex gap-1">
          <div className="h-full w-1/3 bg-[#4B5563]" />
          <div className="h-full w-1/2 bg-white/80" />
        </div>
        <div className="h-2.5 w-4/5 rounded bg-[#23262B]" />
      </div>
    </div>
  );
}

interface InternshipCourse {
  id?: string;
  key: DomainKey | string;
  category?: string;
  name: string;
  description: string;
  skills?: string[];
  duration?: string;
  image?: string;
  roadmapSlug?: string;
}

function InternshipsPage() {
  const [open, setOpen] = useState(false);
  const [defaultDomain, setDefaultDomain] = useState<string | undefined>();
  const [courses, setCourses] = useState<InternshipCourse[]>(DEFAULT_INTERNSHIPS);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
        const res = await fetch(`${API_URL}/api/courses`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setCourses(data);
          }
        }
      } catch {
        // Safe fallback already initialized with DEFAULT_INTERNSHIPS
      }
    };

    fetchCourses();
  }, []);

  const openFor = (courseName?: string) => {
    setDefaultDomain(courseName);
    setOpen(true);
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Internships", path: "/internships" },
  ]);

  const programSchema = getInternshipProgramSchema();
  const faqSchema = getFaqSchema(INTERNSHIP_FAQS);

  return (
    <div className="bg-white min-h-screen">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={programSchema} />
      <JsonLd schema={faqSchema} />

      {/* 1. Editorial White + Curved Half-Black Hero */}
      <header className="relative overflow-hidden bg-white text-[#101112] border-b border-[#E5E7EB] py-14 sm:py-16 lg:py-24 lg:min-h-[450px] flex items-center">
        {/* Desktop right-side dark panel with organic curve */}
        <div
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[45%] xl:w-[44%] bg-[#0E1315]"
          aria-hidden="true"
        >
          <svg
            className="absolute inset-y-0 -left-px h-full w-32 xl:w-40 text-white"
            viewBox="0 0 160 720"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0,0 L125,0 C95,90 45,155 75,260 C105,365 150,435 110,555 C80,640 35,685 0,720 Z" />
          </svg>
        </div>

        <div className="relative z-10 w-full max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
              >
                <Link to="/" className="hover:text-[#101112] transition-colors">
                  Home
                </Link>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#CBD5E1]"
                  aria-hidden="true"
                />
                <span className="text-[#84966B]">Internships</span>
              </nav>

              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#84966B]">
                REMOTE INTERNSHIPS
              </p>

              <h1 className="mt-3 font-sans text-3xl sm:text-4xl lg:text-[50px] font-bold tracking-[-0.03em] leading-[1.08] text-[#101112]">
                Remote Tech Internships for Students &amp; Freshers
              </h1>

              <p className="mt-5 font-sans text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Gain practical experience, work on real projects and develop
                industry-ready skills through guided remote internships.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openFor()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#101112] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#23262B] transition-colors cursor-pointer"
                >
                  Apply for Internship
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/login"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#CCF57E] px-5 py-2.5 text-sm font-semibold text-[#101112] hover:bg-[#BDE96D] transition-colors"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Intern Login
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-12">
              <div className="rounded-xl bg-[#0E1315] p-3 border border-[#23262B] lg:bg-transparent lg:p-0 lg:border-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#23262B] bg-[#16181C]">
                  <img
                    src="/whyinfyimg.avif"
                    alt="Remote software engineering collaboration at Infynux Academy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Benefits Strip */}
      <section
        className="border-b border-[#E5E7EB] bg-[#F5F6F3]"
        aria-label="Internship benefits"
      >
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
            {[
              { Icon: MapPin, label: "100% Remote & India-wide" },
              { Icon: Award, label: "Verifiable Digital Certificate" },
              { Icon: Briefcase, label: "Practical Project Experience" },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 py-4 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#101112]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-[#101112]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 & 6. Programme Overview + Split-Layout Opportunity Cards */}
      <section
        className="w-full bg-white py-12 sm:py-16 lg:py-20"
        aria-labelledby="open-internships-heading"
      >
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#84966B]">
                Open Programmes
              </p>
              <h2
                id="open-internships-heading"
                className="mt-2 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#101112]"
              >
                Available Internship Tracks
              </h2>
            </div>
            <p className="text-sm text-[#64748B] max-w-md">
              Duration: 4 to 8 weeks · Remote-first · Regular mentor check-ins ·
              Response in 2 to 3 business days.
            </p>
          </div>

          {/* Programme Information Strip */}
          <div className="mb-10 grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-xl border border-[#E5E7EB] bg-[#F5F6F3] p-5">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                Duration &amp; Format
              </p>
              <p className="mt-1 text-sm font-medium text-[#101112]">
                4 to 8 weeks · Remote-first
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                Mentorship
              </p>
              <p className="mt-1 text-sm font-medium text-[#101112]">
                Regular mentor check-ins
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                Eligibility &amp; Certificate
              </p>
              <p className="mt-1 text-sm font-medium text-[#101112]">
                Students &amp; freshers · Issued on completion
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                Application
              </p>
              <p className="mt-1 text-sm font-medium text-[#101112]">
                Short online form · 2–3 business days
              </p>
            </div>
          </div>

          {/* Split-Layout Cards in Two-Column Desktop Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {courses.map((course, idx) => {
              const indexLabel = String(idx + 1).padStart(2, "0");
              const category =
                course.category ||
                DOMAIN_CATEGORY_MAP[course.key] ||
                "Engineering";
              const skills = Array.isArray(course.skills)
                ? course.skills.slice(0, 4)
                : [];

              return (
                <article
                  key={course.id || course.key || idx}
                  className="group grid grid-cols-1 sm:grid-cols-12 rounded-xl border border-[#E5E7EB] bg-white overflow-hidden shadow-[0_1px_2px_rgba(16,17,18,0.03)] transition-all duration-200 hover:border-[#101112]/35 hover:shadow-[0_8px_20px_rgba(16,17,18,0.06)]"
                >
                  {/* Left Content (~60%) */}
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="font-semibold text-[#84966B]">
                          {indexLabel}
                        </span>
                        <span className="text-[#CBD5E1]">/</span>
                        <span className="text-[#64748B] font-sans font-medium">
                          {category}
                        </span>
                      </div>

                      <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight text-[#101112]">
                        {course.name}
                      </h3>

                      <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#64748B]">
                        {course.description}
                      </p>

                      {skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {skills.map((s: string) => (
                            <span
                              key={s}
                              className="rounded border border-[#E5E7EB] bg-[#F5F6F3] px-2.5 py-0.5 text-[11.5px] font-medium text-[#101112]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5E7EB] space-y-3">
                      <p className="text-xs font-medium text-[#64748B]">
                        {course.duration || "4–8 Weeks"} · Remote-first ·
                        Certificate
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openFor(course.name)}
                          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#101112] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#23262B] transition-colors cursor-pointer"
                          aria-label={`Apply for ${course.name}`}
                        >
                          Apply Now
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        {course.roadmapSlug && (
                          <Link
                            to="/learn/$slug"
                            params={{ slug: course.roadmapSlug }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#101112] transition-colors"
                          >
                            Roadmap
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Visual (~40%) */}
                  <div className="sm:col-span-5 border-t sm:border-t-0 sm:border-l border-[#E5E7EB]">
                    <InternshipVisual
                      domainKey={course.key}
                      name={course.name}
                      image={course.image}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Internship FAQs */}
      <section className="border-t border-[#E5E7EB] bg-[#F5F6F3] py-14 sm:py-16 lg:py-20">
        <div className="max-w-[800px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          <div className="mb-10 text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#84966B]">
              FAQ
            </p>
            <h2 className="mt-2 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#101112]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Eligibility, remote workflow, mentorship, and certificate issuance.
            </p>
          </div>

          <div className="space-y-3">
            {INTERNSHIP_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#E5E7EB] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left text-sm sm:text-base font-medium text-[#101112] hover:text-[#84966B] transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#101112]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[#E5E7EB] text-sm text-[#64748B] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Bottom Recruitment CTA */}
      <section className="bg-[#101112] text-white border-t border-[#23262B] py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Ready to gain real-world experience?
            </h2>
            <p className="mt-2 font-sans text-sm sm:text-base text-[#9CA3AF]">
              Take the next step towards building your technical career.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openFor()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#101112] hover:bg-[#F5F6F3] transition-colors cursor-pointer"
            >
              Apply for Internship
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to="/roadmaps"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#2B2F36] bg-[#16181C] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#84966B] transition-colors"
            >
              Explore Roadmaps
            </Link>
          </div>
        </div>
      </section>

      <ApplicationModal
        open={open}
        onClose={() => setOpen(false)}
        domain={defaultDomain}
      />
    </div>
  );
}
