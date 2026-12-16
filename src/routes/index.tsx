import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Cloud,
  Code2,
  Cpu,
  Megaphone,
  Smartphone,
  ChevronDown,
  Briefcase,
  Mail,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Award,
  HelpCircle,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import {
  TUTORIALS,
  FAQS,
  DOMAIN_NAME_MAP,
  type DomainKey,
} from "@/data/content";
import {
  HERO_CONTENT,
  PROOF_STATS,
  HOW_IT_WORKS_STEPS,
  KEY_BENEFITS,
  ROADMAP_CARDS,
  INTERNSHIP_DETAILS,
  STUDENT_OUTCOMES,
  MENTORS,
  FINAL_CTA_CONTENT,
  PRIMARY_CTA_CLASS,
} from "@/data/homepage";
import { createSeoHead, getFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";

export const Route = createFileRoute("/")({
  head: () =>
    createSeoHead({
      title:
        "Infynux Academy | Free Tech Roadmaps, Programming Tutorials & Remote Internships",
      description:
        "Free structured tech roadmaps, hands-on programming tutorials, and remote internships for college students and freshers across India.",
      path: "/",
      category: "EdTech & Software Engineering Education",
    }),
  component: HomePage,
});

const DOMAIN_ICONS: Record<DomainKey, ReactNode> = {
  web: <Code2 className="w-6 h-6" aria-hidden="true" />,
  cloud: <Cloud className="w-6 h-6" aria-hidden="true" />,
  app: <Smartphone className="w-6 h-6" aria-hidden="true" />,
  ai: <Cpu className="w-6 h-6" aria-hidden="true" />,
  marketing: <Megaphone className="w-6 h-6" aria-hidden="true" />,
  video: <BookOpen className="w-6 h-6" aria-hidden="true" />,
};

export function DomainBadge({ domain }: { domain: DomainKey }) {
  return (
    <span className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 tracking-widest uppercase shadow-sm">
      {DOMAIN_NAME_MAP[domain]}
    </span>
  );
}

function HomePage() {
  return (
    <div className="space-y-0">
      <JsonLd schema={getFaqSchema(FAQS)} />
      {/* 2. Hero */}
      <HeroSection />
      {/* 3. Proof strip */}
      <ProofStripSection />
      {/* 4. How it works */}
      <HowItWorksSection />
      {/* 5. Roadmaps */}
      <RoadmapsSection />
      {/* 6. Internships */}
      <InternshipsSection />
      {/* 7. Tutorials */}
      <TutorialsSection />
      {/* 8. Student outcomes (renders only when verified entries exist) */}
      <StudentOutcomesSection />
      {/* 9. Mentors/team (renders only when real entries exist) */}
      <MentorsSection />
      {/* 10. FAQ */}
      <FAQSection />
      {/* 11. Final CTA + Newsletter */}
      <FinalCtaSection />
    </div>
  );
}

// ─── 2. HERO ──────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-background pt-28 pb-16 px-4 min-[480px]:pt-32 min-[480px]:pb-20 min-[480px]:px-6 md:pt-36 md:pb-24 md:px-8 min-[992px]:pt-36 min-[992px]:pb-28 min-[1200px]:pt-40 min-[1200px]:pb-32 lg:min-h-[680px] min-[1200px]:min-h-[740px] flex items-center"
      aria-labelledby="hero-heading"
    >
      {/* Desktop right-side full-color developer photo with organic curved boundary */}
      <div
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[50%] xl:w-[49%] bg-[#101112] overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/whyinfyimg.avif"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <svg
          className="relative z-10 h-full w-36 xl:w-44 -ml-px text-background"
          viewBox="0 0 180 720"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L145,0 C112,115 58,205 90,320 C122,435 152,515 108,615 C82,672 38,700 0,720 Z"
            fill="currentColor"
          />
          <path
            d="M145,0 C112,115 58,205 90,320 C122,435 152,515 108,615 C82,672 38,700 0,720"
            fill="none"
            stroke="#84966B"
            strokeWidth="1.25"
            strokeOpacity="0.65"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full min-[992px]:max-w-[1080px] min-[1200px]:max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[50fr_50fr] lg:gap-10 min-[1200px]:grid-cols-[51fr_49fr] min-[1200px]:gap-14 items-center">
          {/* Left Column */}
          <div className="text-left">
            <h1
              id="hero-heading"
              style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
              className="font-semibold text-[#101112] text-[clamp(36px,7.5vw,52px)] lg:text-[clamp(54px,5vw,70px)] leading-[1.04] tracking-[-0.035em] max-w-[560px]"
            >
              Build Skills. Gain Experience.{" "}
              <span className="text-[#737B67]">Shape Your Future.</span>
            </h1>

            <p className="mt-5 font-sans text-[#64748B] leading-[1.65] max-w-[520px] text-[15px] min-[480px]:text-[16px] min-[1200px]:text-[17.5px]">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to={HERO_CONTENT.primaryButton.to}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#CCF57E] px-6 py-3 text-sm sm:text-base font-semibold text-[#101112] hover:bg-[#BDE96D] transition-colors focus-visible:outline-2 focus-visible:outline-[#101112] focus-visible:outline-offset-2"
              >
                {HERO_CONTENT.primaryButton.label}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to={HERO_CONTENT.secondaryLink.to}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm sm:text-base font-semibold text-[#101112] hover:border-[#101112]/30 hover:bg-background transition-colors focus-visible:outline-2 focus-visible:outline-[#101112] focus-visible:outline-offset-2"
              >
                {HERO_CONTENT.secondaryLink.label}
              </Link>
            </div>

            {/* Subtle Horizontal Trust Line */}
            <ul
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-medium text-[#64748B]"
              role="list"
            >
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#84966B]" aria-hidden="true" />
                <span>100% Free Learning</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5 text-[#84966B]" aria-hidden="true" />
                <span>Guided Projects</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[#84966B]" aria-hidden="true" />
                <span>Remote Internships</span>
              </li>
            </ul>
          </div>

          {/* Mobile/Tablet Visual (Desktop uses full-bleed curved right panel) */}
          <div className="lg:hidden w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F5F6F3] aspect-[16/10]">
            <img
              src="/whyinfyimg.avif"
              alt="Developers collaborating at Infynux Academy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 3. PROOF STRIP ───────────────────────────────────────────────────────────
function ProofStripSection() {
  if (PROOF_STATS.length === 0) return null;

  const statIcons = [BookOpen, Code2, Award, CheckCircle2];

  return (
    <section
      className="relative z-20 pt-2 pb-10 bg-background"
      aria-label="Platform statistics"
    >
      <div className="container-page max-w-[1200px] mx-auto px-4 min-[480px]:px-6 md:px-8">
        <div className="bg-white rounded-2xl py-4 px-5 lg:py-5 lg:px-7 shadow-[0_2px_12px_rgba(23,26,32,0.04)] border border-border">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-center">
            {PROOF_STATS.map((stat, idx) => {
              const Icon = statIcons[idx % statIcons.length];
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3.5 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-subtle-green border border-border flex items-center justify-center text-green-accessible shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dd className="text-xl sm:text-2xl font-bold text-foreground tracking-tight leading-none font-orbitron">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider font-outfit">
                      {stat.label}
                    </dt>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}

// ─── 4. HOW IT WORKS (Merged Why Infynux + Pipeline) ──────────────────────────
function HowItWorksSection() {
  return (
    <section
      className="relative w-full py-16 lg:py-24 overflow-x-clip bg-dark-bg text-white"
      aria-labelledby="how-it-works-heading"
    >
      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 min-[480px]:px-6 md:px-8">
        {/* Top Half: Text & Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 mb-12 lg:mb-16">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="How It Works"
              title="From roadmap to remote internship"
              subtitle="Three clear steps to learn core skills, build projects, and apply for mentored experience."
              id="how-it-works-heading"
            />
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] max-w-[540px] mx-auto lg:max-w-none overflow-hidden rounded-2xl border border-dark-border bg-dark-card">
              <img
                src="/whyinfyimg.avif"
                alt="Developer learning workflow at Infynux Academy"
                className="w-full h-full object-cover object-center grayscale brightness-110 contrast-105"
              />
            </div>
          </div>
        </div>

        {/* 3 Steps with subtle connecting timeline */}
        <div className="relative z-10">
          {/* Desktop horizontal connecting line aligned to vertical center of cards */}
          <div
            className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-8 right-8 h-px bg-primary/35 z-0 pointer-events-none"
            aria-hidden="true"
          />
          {/* Mobile & Tablet vertical connecting line */}
          <div
            className="lg:hidden absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-px bg-primary/30 z-0 pointer-events-none"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 relative z-10 items-stretch">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <li
                key={item.step}
                className="relative h-full p-7 sm:p-8 rounded-2xl bg-dark-card border border-dark-border flex flex-col overflow-hidden"
              >
                <div
                  className="absolute top-5 right-6 text-4xl font-black text-white/[0.04] font-orbitron pointer-events-none select-none"
                  aria-hidden="true"
                >
                  {item.step}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary font-orbitron">
                  Step {item.step}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white leading-snug font-display">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-dark-muted leading-relaxed font-outfit">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Maximum 3 Benefit Points */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-dark-border pt-10">
          {KEY_BENEFITS.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-bold text-white font-display">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-sm text-dark-muted leading-relaxed font-outfit">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 5. ROADMAPS (5 Equal Domain Cards) ──────────────────────────────────────
function RoadmapsSection() {
  return (
    <section
      className="py-16 lg:py-24 bg-background overflow-x-clip"
      aria-labelledby="roadmaps-heading"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 min-[480px]:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-green-accessible font-orbitron">
              Roadmaps
            </span>
            <h2
              id="roadmaps-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-foreground leading-[1.12] font-display"
            >
              Choose a domain roadmap
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl leading-relaxed font-outfit">
              Five structured learning tracks with modules, tools, tutorials,
              and project ideas.
            </p>
          </div>
          <Link
            to="/roadmaps"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline underline-offset-4 hover:text-green-accessible shrink-0 md:pb-0.5"
          >
            View all roadmaps
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 min-[1200px]:grid-cols-5 gap-4 sm:gap-5 items-stretch">
          {ROADMAP_CARDS.map((card) => (
            <article
              key={card.key}
              className="h-full rounded-2xl bg-white border border-border p-5 shadow-[0_2px_10px_rgba(23,26,32,0.04)] hover:border-muted-foreground/40 hover:shadow-[0_6px_18px_rgba(23,26,32,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-subtle-green border border-border text-green-accessible flex items-center justify-center shrink-0">
                    {DOMAIN_ICONS[card.key]}
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-background border border-border text-[11px] font-semibold text-muted-foreground whitespace-nowrap font-outfit">
                    {card.tutorialCount}{" "}
                    {card.tutorialCount === 1 ? "Tutorial" : "Tutorials"}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground leading-snug min-h-[3.1rem] font-display">
                  {card.name}
                </h3>

                <dl className="mt-2.5 space-y-1.5 text-xs text-muted-foreground font-outfit">
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="text-muted-foreground shrink-0">Duration</dt>
                    <dd className="font-semibold text-foreground text-right">
                      {card.duration}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="text-muted-foreground shrink-0">Level</dt>
                    <dd className="font-semibold text-foreground text-right">
                      {card.level}
                    </dd>
                  </div>
                </dl>

                <ul
                  className="mt-4 flex flex-wrap gap-1.5"
                  aria-label={`${card.name} key tools`}
                >
                  {card.tools.map((tool) => (
                    <li
                      key={tool}
                      className="px-2.5 py-1 rounded-md bg-background border border-border text-xs font-medium text-foreground font-outfit"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-3.5 border-t border-border">
                <Link
                  to="/learn/$slug"
                  params={{ slug: card.slug }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-green-accessible transition-colors font-outfit"
                >
                  View roadmap
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 6. INTERNSHIPS ───────────────────────────────────────────────────────────
function InternshipsSection() {
  return (
    <section
      className="py-16 lg:py-24 bg-white border-y border-border overflow-x-clip"
      aria-labelledby="internships-heading"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 min-[480px]:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-green-accessible font-orbitron">
              {INTERNSHIP_DETAILS.eyebrow}
            </span>
            <h2
              id="internships-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-foreground font-display"
            >
              {INTERNSHIP_DETAILS.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed font-outfit">
              {INTERNSHIP_DETAILS.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to={INTERNSHIP_DETAILS.applyCta.to}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
              >
                <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                {INTERNSHIP_DETAILS.applyCta.label}
              </Link>
              <Link
                to={INTERNSHIP_DETAILS.verifyLink.to}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium text-foreground hover:border-muted-foreground/40 hover:bg-background transition-colors focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 font-outfit"
              >
                <ShieldCheck className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                {INTERNSHIP_DETAILS.verifyLink.label}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {INTERNSHIP_DETAILS.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="h-full rounded-xl bg-white border border-border p-5"
                >
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground font-outfit">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-semibold text-foreground font-display">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 7. TUTORIALS (2x2 Editorial Learning Library) ─────────────────────────────
function TutorialPreview({ domain }: { domain: DomainKey }) {
  if (domain === "web") {
    return (
      <div
        className="w-full h-full bg-dark-bg px-4 py-3 text-left font-mono select-none overflow-hidden flex flex-col justify-center"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-dark-border pb-1.5 mb-2 text-[11px] text-dark-muted">
          <span>useProfile.tsx</span>
          <span className="text-primary">React</span>
        </div>
        <div className="space-y-0.5 text-[11px] leading-snug text-dark-muted">
          <p className="truncate">
            <span className="text-primary">const</span> [user, setUser] ={" "}
            <span className="text-white">useState</span>(null);
          </p>
          <p className="truncate">
            <span className="text-primary">useEffect</span>(() =&gt; fetchUser(id).then(setUser), [id]);
          </p>
          <p className="truncate">
            <span className="text-primary">return</span> user;
          </p>
        </div>
      </div>
    );
  }

  if (domain === "cloud") {
    return (
      <div
        className="w-full h-full bg-dark-bg px-4 py-3 text-left font-mono select-none overflow-hidden flex flex-col justify-center"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-dark-border pb-1.5 mb-2 text-[11px] text-dark-muted">
          <span>deploy.sh</span>
          <span className="text-primary">AWS CLI</span>
        </div>
        <div className="space-y-0.5 text-[11px] leading-snug text-dark-muted">
          <p className="truncate">
            <span className="text-primary">$</span> aws s3 sync ./dist s3://infynux-web
          </p>
          <p className="truncate text-white/90">upload: ./dist/index.html to s3://infynux-web</p>
          <p className="truncate text-primary">CloudFront invalidation complete (HTTPS)</p>
        </div>
      </div>
    );
  }

  if (domain === "app") {
    return (
      <div
        className="w-full h-full bg-dark-bg px-4 py-3 text-left font-mono select-none overflow-hidden flex flex-col justify-center"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-dark-border pb-1.5 mb-2 text-[11px] text-dark-muted">
          <span>counter_provider.dart</span>
          <span className="text-primary">Flutter</span>
        </div>
        <div className="space-y-0.5 text-[11px] leading-snug text-dark-muted">
          <p className="truncate">
            <span className="text-primary">final</span> countProvider ={" "}
            <span className="text-white">StateProvider</span>((ref) =&gt; 0);
          </p>
          <p className="truncate">
            <span className="text-primary">final</span> count = ref.watch(countProvider);
          </p>
          <p className="truncate text-white/90">
            ElevatedButton(onPressed: () =&gt; count++)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full bg-dark-bg px-4 py-3 text-left font-mono select-none overflow-hidden flex flex-col justify-center"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-dark-border pb-1.5 mb-2 text-[11px] text-dark-muted">
        <span>agent.py</span>
        <span className="text-primary">LangChain</span>
      </div>
      <div className="space-y-0.5 text-[11px] leading-snug text-dark-muted">
        <p className="truncate">
          <span className="text-primary">from</span> langchain_core.prompts{" "}
          <span className="text-primary">import</span> ChatPromptTemplate
        </p>
        <p className="truncate text-white/90">chain = prompt | model | parser</p>
        <p className="truncate">
          result = chain.<span className="text-primary">invoke</span>({"{"}&quot;topic&quot;: &quot;RAG&quot;{"}"})
        </p>
      </div>
    </div>
  );
}

function TutorialsSection() {
  const latestTutorials = TUTORIALS.slice(0, 4);

  return (
    <section
      className="py-16 lg:py-24 bg-background border-b border-border overflow-x-clip"
      aria-labelledby="tutorials-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 min-[480px]:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="LEARNING LIBRARY"
            title="Latest coding tutorials"
            subtitle={`Practical, step-by-step guides across web, cloud, mobile, and AI — ${TUTORIALS.length} tutorials available.`}
            id="tutorials-heading"
            theme="light"
          />
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-accessible underline underline-offset-4 hover:text-foreground shrink-0 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 rounded"
          >
            Browse All Tutorials
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {latestTutorials.map((t) => (
            <Link
              key={t.slug}
              to="/tutorials/$slug"
              params={{ slug: t.slug }}
              className="group h-full bg-white border border-border rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(23,26,32,0.04)] hover:border-muted-foreground/40 hover:shadow-[0_6px_18px_rgba(23,26,32,0.06)] transition-all duration-200 flex flex-col focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              {/* Compact 16:5 Dark Code Preview Thumbnail (110px–150px on desktop) */}
              <div className="w-full aspect-[16/5] min-h-[112px] max-h-[145px] border-b border-dark-border bg-dark-bg overflow-hidden shrink-0">
                <TutorialPreview domain={t.domain} />
              </div>

              <div className="flex-1 p-5 md:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="inline-flex items-center rounded-full bg-subtle-green px-3 py-1 text-[11px] font-semibold text-green-accessible border border-border uppercase tracking-wider">
                    {DOMAIN_NAME_MAP[t.domain]}
                  </span>

                  <h3 className="text-lg md:text-xl font-bold leading-snug text-foreground group-hover:text-green-accessible transition-colors font-display">
                    {t.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3 text-muted-foreground font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.readMinutes} min read
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="uppercase tracking-wider font-semibold">
                      {t.difficulty}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-semibold text-foreground group-hover:text-green-accessible transition-colors">
                    Read tutorial
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 8. STUDENT OUTCOMES (Data-driven, hidden until verified entries exist) ────
function StudentOutcomesSection() {
  const verified = STUDENT_OUTCOMES.filter(
    (item) =>
      item.name && item.roleOrCollege && (item.photo || item.linkedinUrl),
  );
  if (verified.length === 0) return null;

  return (
    <section
      className="py-20 lg:py-28 bg-dark-bg text-white"
      aria-labelledby="outcomes-heading"
    >
      <div className="container-page max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Student Outcomes"
          title="Outcomes from our learners"
          id="outcomes-heading"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {verified.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl bg-dark-card border border-dark-border p-6 flex flex-col justify-between"
            >
              <p className="text-base text-slate-300 leading-relaxed">
                "{item.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                {item.photo && (
                  <img
                    src={item.photo}
                    alt={`${item.name}, ${item.roleOrCollege}`}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="text-sm font-bold text-white">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.roleOrCollege}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 9. MENTORS / TEAM (Data-driven, hidden until real entries exist) ──────────
function MentorsSection() {
  const validMentors = MENTORS.filter((m) => m.name && m.photo && m.role);
  if (validMentors.length === 0) return null;

  return (
    <section
      className="py-20 lg:py-28 bg-slate-50"
      aria-labelledby="mentors-heading"
    >
      <div className="container-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Mentors"
          title="Meet the team"
          id="mentors-heading"
          theme="light"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {validMentors.map((mentor) => (
            <article
              key={mentor.name}
              className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm"
            >
              <img
                src={mentor.photo}
                alt={`${mentor.name} — ${mentor.role}`}
                className="w-full aspect-square rounded-2xl object-cover mb-4"
              />
              <h3 className="text-lg font-bold text-slate-900">
                {mentor.name}
              </h3>
              <p className="text-sm text-slate-600">{mentor.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 10. FAQ ──────────────────────────────────────────────────────────────────
function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      className="py-16 lg:py-24 bg-background overflow-x-clip"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-[1180px] mx-auto px-4 min-[480px]:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-8 min-[1200px]:gap-12 items-start">
          {/* Left Column (~40%) */}
          <div className="md:sticky md:top-24 space-y-6">
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-green-accessible font-orbitron">
                SUPPORT
              </span>
              <h2
                id="faq-heading"
                className="font-display text-2xl sm:text-3xl min-[1200px]:text-4xl font-bold leading-[1.15] tracking-tight text-foreground"
              >
                Frequently asked questions
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground font-outfit">
                Answers to common questions about roadmaps, tutorials, and
                remote internships.
              </p>
            </div>

            {/* Dark Charcoal Support Information Panel */}
            <div className="rounded-2xl bg-dark-bg border border-dark-border p-6 text-white space-y-4">
              <div className="w-10 h-10 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-primary">
                <HelpCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-white font-display">
                  Still have questions?
                </h3>
                <p className="text-sm text-dark-muted leading-relaxed font-outfit">
                  Reach out to our team for guidance on roadmaps or internship
                  applications.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <span className="text-xs text-dark-muted/80 font-outfit">
                  Typically replies within 24 hours
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (~60%) — Single-open Accordion */}
          <div className="space-y-3 w-full">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <details
                  key={faq.question}
                  open={isOpen}
                  className={`rounded-2xl border overflow-hidden transition-colors duration-200 ${
                    isOpen
                      ? "border-green-accessible/35 bg-subtle-green/55 shadow-[0_2px_8px_rgba(23,26,32,0.03)]"
                      : "border-border bg-white hover:border-muted-foreground/40"
                  }`}
                >
                  <summary
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenIdx(isOpen ? null : idx);
                    }}
                    aria-expanded={isOpen}
                    className="flex w-full min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-green-accessible"
                          : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 11. FINAL CTA + NEWSLETTER (Merged Single Block) ─────────────────────────
function FinalCtaSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setMsg("Please enter a valid email address.");
      setState("error");
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (res.ok) {
        setState("success");
        setMsg("You are subscribed to new roadmap and internship updates.");
        setEmail("");
      } else {
        setState("error");
        setMsg("Unable to subscribe right now. Please try again later.");
      }
    } catch {
      setState("error");
      setMsg("Unable to subscribe right now. Please try again later.");
    }
  };

  return (
    <section
      className="py-16 lg:py-24 bg-background overflow-x-clip"
      aria-labelledby="final-cta-heading"
    >
      <div className="max-w-[780px] mx-auto px-4 min-[480px]:px-6 md:px-8 relative">
        {/* Original peering photograph positioned behind the CTA panel */}
        <div className="flex justify-center -mb-[140px] md:-mb-[200px] relative z-0">
          <img
            src="/peering_man_transparent.png"
            alt="Subscribe to Infynux Academy tech roadmaps and remote internship updates"
            className="w-[360px] md:w-[560px] object-contain pointer-events-none opacity-90 select-none"
            width="560"
            height="280"
            loading="lazy"
          />
        </div>

        <div className="text-center rounded-3xl border border-dark-border bg-dark-bg p-7 sm:p-10 md:p-14 shadow-lg relative overflow-hidden z-10 mt-10">
          <div className="relative z-10">
            <span className="block text-xs font-semibold uppercase tracking-wider text-primary font-orbitron">
              {FINAL_CTA_CONTENT.eyebrow}
            </span>
            <h2
              id="final-cta-heading"
              className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-[1.15] max-w-xl mx-auto"
            >
              {FINAL_CTA_CONTENT.title}
            </h2>
            <p className="mt-4 text-dark-muted font-outfit text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
              {FINAL_CTA_CONTENT.subtitle}
            </p>

            {/* Primary CTA + Secondary Link */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={FINAL_CTA_CONTENT.primaryButton.to}
                className={`${PRIMARY_CTA_CLASS} w-full sm:w-auto`}
              >
                {FINAL_CTA_CONTENT.primaryButton.label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={FINAL_CTA_CONTENT.secondaryLink.to}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center text-sm font-semibold text-white underline underline-offset-4 hover:text-primary transition-colors font-outfit"
              >
                {FINAL_CTA_CONTENT.secondaryLink.label}
              </Link>
            </div>

            {/* Merged Newsletter Form */}
            <div className="mt-9 pt-7 border-t border-white/10">
              {state === "success" ? (
                <div className="rounded-xl border border-primary bg-primary/15 px-6 py-4 text-sm font-semibold text-white">
                  {msg}
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for updates"
                    required
                    className="flex-1 rounded-lg border border-dark-border bg-dark-card px-4 py-3 text-sm font-medium text-white placeholder:text-dark-muted/70 focus:border-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={state === "loading"}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-white text-foreground px-5 py-3 text-sm font-semibold hover:bg-subtle-green transition-colors disabled:opacity-60 whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {state === "loading" ? "Subscribing..." : "Subscribe"}
                  </button>
                </form>
              )}
              {state === "error" && (
                <p className="mt-3 text-xs text-red-400" role="alert">
                  {msg}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Shared: SectionHeader ────────────────────────────────────────────────────
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  id,
  theme = "dark",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
  theme?: "light" | "dark";
}) {
  return (
    <div className="max-w-2xl text-left space-y-2 relative z-10">
      <span
        className={`text-xs font-semibold uppercase tracking-wider font-orbitron ${theme === "dark" ? "text-primary" : "text-green-accessible"}`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight ${theme === "dark" ? "text-white" : "text-foreground"}`}
        id={id}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`leading-relaxed font-outfit text-base ${theme === "dark" ? "text-dark-muted" : "text-muted-foreground"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
