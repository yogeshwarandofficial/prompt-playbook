import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { DOMAINS, ROADMAPS } from "@/data/content";
import { createSeoHead, getBreadcrumbSchema } from "@/lib/seo";
import { ROADMAPS_PAGE_KEYWORDS } from "@/lib/seo-keywords";
import { JsonLd } from "@/components/site/JsonLd";

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/roadmaps")({
  loader: async () => {
    return { roadmaps: ROADMAPS };
  },
  head: () =>
    createSeoHead({
      title: "Tech Career Roadmaps 2026 | Web, Cloud AWS, Flutter & AI | Infynux Academy",
      description:
        "Master high-demand tech skills with free structured developer career roadmaps. Step-by-step curricula in Full Stack Web Dev, Cloud AWS, Flutter, Kotlin, AI & Automation for college students and freshers in India.",
      path: "/roadmaps",
      keywords: ROADMAPS_PAGE_KEYWORDS,
      category: "Software Engineering Career Roadmaps",
    }),
  component: RoadmapsPage,
});

const DOMAIN_LABELS: Record<string, string> = {
  web: "Web Development",
  cloud: "Cloud AWS",
  app: "App Development",
  ai: "AI & Automation",
  marketing: "Digital Marketing",
};

function CardVisual({
  domain,
  indexLabel,
}: {
  domain: string;
  indexLabel: string;
}) {
  const domainLabel = DOMAIN_LABELS[domain] ?? "Engineering";
  const isDark = domain === "web" || domain === "ai";

  return (
    <div
      className={`relative h-40 w-full border-b border-[#E5E7EB] px-5 pt-4 pb-5 flex flex-col justify-between overflow-hidden ${
        isDark ? "bg-[#101112] text-white" : "bg-[#F5F6F3] text-[#101112]"
      }`}
    >
      {/* Top Bar: Index + Domain Label */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono">
        <span className="font-semibold text-[#84966B]">{indexLabel}</span>
        <span
          className={`uppercase tracking-[0.12em] ${
            isDark ? "text-[#9CA3AF]" : "text-[#64748B]"
          }`}
        >
          {domainLabel}
        </span>
      </div>

      {/* Domain-Specific Restrained Visual */}
      {domain === "web" && (
        <div className="relative z-10 rounded-lg border border-[#23262B] bg-[#16181C] px-3.5 py-2.5 font-mono text-[11px] leading-[1.55] text-[#D1D5DB]">
          <p>
            <span className="text-[#84966B]">const</span>{" "}
            <span className="text-white">api</span> = createRouter();
          </p>
          <p>
            <span className="text-white">api</span>.get(
            <span className="text-[#9CA3AF]">&quot;/projects&quot;</span>, auth);
          </p>
          <p className="text-[#9CA3AF]">
            <span className="text-[#84966B]">export default</span> App;
          </p>
        </div>
      )}

      {domain === "cloud" && (
        <div className="relative z-10 flex items-center justify-between gap-2 px-1">
          <div className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-2 text-center shadow-2xs">
            <span className="block text-[9px] font-mono uppercase text-[#84966B]">
              Edge
            </span>
            <span className="block text-[11px] font-semibold text-[#101112]">
              CDN
            </span>
          </div>
          <div className="h-px flex-1 bg-[#CBD5E1]" />
          <div className="rounded-md border border-[#101112] bg-[#101112] px-3 py-2 text-center">
            <span className="block text-[9px] font-mono uppercase text-[#84966B]">
              Compute
            </span>
            <span className="block text-[11px] font-semibold text-white">
              AWS
            </span>
          </div>
          <div className="h-px flex-1 bg-[#CBD5E1]" />
          <div className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-2 text-center shadow-2xs">
            <span className="block text-[9px] font-mono uppercase text-[#84966B]">
              Store
            </span>
            <span className="block text-[11px] font-semibold text-[#101112]">
              S3 / DB
            </span>
          </div>
        </div>
      )}

      {domain === "app" && (
        <div className="relative z-10 flex items-end justify-center gap-3 pt-1">
          <div className="w-24 space-y-1.5 pb-1">
            <div className="h-2 w-14 rounded-sm bg-[#D5DBD0]" />
            <div className="h-6 rounded border border-[#E5E7EB] bg-white px-2 flex items-center">
              <span className="h-1.5 w-10 rounded-full bg-[#84966B]" />
            </div>
            <div className="h-6 rounded border border-[#E5E7EB] bg-white px-2 flex items-center">
              <span className="h-1.5 w-12 rounded-full bg-[#CBD5E1]" />
            </div>
          </div>
          <div className="w-20 h-24 rounded-t-xl border-2 border-b-0 border-[#101112] bg-white p-2 shadow-xs">
            <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-[#E5E7EB]" />
            <div className="h-5 rounded bg-[#101112] mb-1.5" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-7 rounded bg-[#F5F6F3] border border-[#E5E7EB]" />
              <div className="h-7 rounded bg-[#F5F6F3] border border-[#E5E7EB]" />
            </div>
          </div>
        </div>
      )}

      {domain === "ai" && (
        <div className="relative z-10 flex items-center justify-center py-1">
          <svg
            viewBox="0 0 240 72"
            className="w-full h-[76px]"
            fill="none"
            aria-hidden="true"
          >
            <line x1="36" y1="20" x2="112" y2="36" stroke="#2B3038" strokeWidth="1.5" />
            <line x1="36" y1="54" x2="112" y2="36" stroke="#2B3038" strokeWidth="1.5" />
            <line x1="112" y1="36" x2="196" y2="20" stroke="#84966B" strokeWidth="1.5" />
            <line x1="112" y1="36" x2="196" y2="54" stroke="#2B3038" strokeWidth="1.5" />
            <circle cx="36" cy="20" r="6" fill="#16181C" stroke="#4B5563" strokeWidth="1.5" />
            <circle cx="36" cy="54" r="6" fill="#16181C" stroke="#4B5563" strokeWidth="1.5" />
            <circle cx="112" cy="36" r="10" fill="#16181C" stroke="#84966B" strokeWidth="1.75" />
            <circle cx="112" cy="36" r="3" fill="#84966B" />
            <circle cx="196" cy="20" r="6" fill="#FFFFFF" />
            <circle cx="196" cy="54" r="6" fill="#16181C" stroke="#4B5563" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {domain === "marketing" && (
        <div className="relative z-10 flex items-end justify-between gap-2 px-2 pt-2">
          <div className="flex-1 flex items-end gap-2 h-16">
            <div className="flex-1 rounded-t bg-[#D5DBD0] h-5" />
            <div className="flex-1 rounded-t bg-[#B8C2AE] h-8" />
            <div className="flex-1 rounded-t bg-[#84966B] h-11" />
            <div className="flex-1 rounded-t bg-[#101112] h-15" />
            <div className="flex-1 rounded-t bg-[#84966B] h-12" />
          </div>
          <div className="w-16 shrink-0 rounded-md border border-[#E5E7EB] bg-white px-2 py-2 text-right">
            <span className="block text-[9px] font-mono uppercase text-[#64748B]">
              Growth
            </span>
            <span className="block text-xs font-semibold text-[#101112]">
              SEO
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function RoadmapsPage() {
  const { roadmaps } = Route.useLoaderData();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Roadmaps", path: "/roadmaps" },
  ]);

  const countLabel = String(roadmaps.length).padStart(2, "0");

  return (
    <div className="bg-white min-h-screen">
      <JsonLd schema={breadcrumbSchema} />

      {/* 1. Spacious White Editorial Hero with Half-Black Curved Panel */}
      <header className="relative overflow-hidden bg-white text-[#101112] border-b border-[#E5E7EB] py-16 sm:py-20 lg:py-28 min-[1200px]:py-32 lg:min-h-[460px] min-[1200px]:min-h-[500px] flex items-center">
        {/* Desktop right-side dark panel with organic curved boundary */}
        <div
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[44%] xl:w-[43%] bg-[#0E1315]"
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
            <div className="lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
              >
                <Link to="/" className="hover:text-[#101112] transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" aria-hidden="true" />
                <span className="text-[#84966B]">Roadmaps</span>
              </nav>

              <h1 className="mt-7 font-sans text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.06] text-[#101112]">
                Developer Career Roadmaps<span className="text-[#84966B]">.</span>
              </h1>

              <p className="mt-5 font-sans text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Follow structured, rigorous learning tracks from absolute
                fundamentals to architect-level engineering. Built for the
                modern tech industry in India.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-14">
              <div className="rounded-xl bg-[#0E1315] p-6 border border-[#23262B] lg:bg-transparent lg:p-0 lg:border-0 text-left">
                <div className="border-l-2 border-[#84966B] pl-4 py-1">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#84966B]">
                    {countLabel} Learning Domains
                  </p>
                  <p className="mt-1.5 text-sm text-[#D1D5DB]">
                    Web · Cloud AWS · App · AI · Marketing
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {roadmaps.map((r, idx) => (
                    <Link
                      key={r.slug}
                      to="/learn/$slug"
                      params={{ slug: r.slug }}
                      className="group flex items-center justify-between rounded-lg border border-[#262D32] bg-[#161B1E] px-3 py-2.5 text-xs text-white transition-colors hover:border-[#84966B]"
                    >
                      <span className="truncate font-medium">
                        {String(idx + 1).padStart(2, "0")} · {DOMAIN_LABELS[r.domain] ?? r.title}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF] transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Roadmap Section Introduction + 3-Column Grid */}
      <section
        className="w-full bg-white py-12 sm:py-16 lg:py-20"
        aria-labelledby="explore-paths-heading"
      >
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          {/* Compact Section Introduction */}
          <div className="mb-8 sm:mb-10 pb-6 border-b border-[#E5E7EB] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="explore-paths-heading"
                className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#101112]"
              >
                Explore Learning Paths
              </h2>
              <p className="mt-1.5 font-sans text-sm sm:text-base text-[#64748B]">
                Choose a domain and follow a structured path to develop
                practical skills.
              </p>
            </div>

            <span className="inline-flex items-center self-start sm:self-auto rounded-md border border-[#E5E7EB] bg-[#F5F6F3] px-3 py-1.5 font-mono text-xs font-medium text-[#84966B] shrink-0">
              {countLabel} Learning Domains
            </span>
          </div>

          {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roadmaps.map((r, idx) => {
              const d = DOMAINS.find((x) => x.key === r.domain);
              const indexLabel = String(idx + 1).padStart(2, "0");
              const skills = d?.skills.slice(0, 4) ?? [];

              return (
                <Link
                  key={r.slug}
                  to="/learn/$slug"
                  params={{ slug: r.slug }}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white overflow-hidden shadow-[0_1px_2px_rgba(16,17,18,0.03)] transition-all duration-200 hover:border-[#101112]/35 hover:shadow-[0_8px_20px_rgba(16,17,18,0.06)] focus-visible:outline-2 focus-visible:outline-[#101112] focus-visible:outline-offset-2"
                >
                  {/* TOP: Dedicated Visual Area */}
                  <div>
                    <CardVisual domain={r.domain} indexLabel={indexLabel} />

                    {/* MIDDLE: Title & Short Description */}
                    <div className="p-6 pb-4">
                      <h3 className="font-sans text-xl font-semibold tracking-tight text-[#101112]">
                        {r.title}
                      </h3>

                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#64748B]">
                        {d?.description || r.description}
                      </p>
                    </div>
                  </div>

                  {/* BOTTOM: Tech Tags + Duration & Difficulty + Arrow */}
                  <div className="px-6 pb-6 pt-1">
                    {skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-[#E5E7EB] bg-[#F5F6F3] px-2.5 py-0.5 text-[11.5px] font-medium text-[#101112]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#64748B]">
                        {r.duration} · {r.difficulty}
                      </span>

                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#101112] transition-all duration-200 group-hover:border-[#101112] group-hover:bg-[#101112] group-hover:text-white group-hover:translate-x-0.5">
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}



export function PageHeader({
  crumbs, title, subtitle, theme = "dark", rightElement
}: {
  crumbs: { label: string; to?: string }[];
  title: string;
  subtitle?: string;
  theme?: "dark" | "light";
  rightElement?: React.ReactNode;
}) {
  if (theme === "light") {
    return (
      <section className="bg-white pt-32 pb-12 md:pt-40 md:pb-16 border-b border-slate-200">
        <div className="container-page text-left relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              <ol className="flex flex-wrap items-center gap-1.5">
                {crumbs.map((c, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    {c.to ? (
                      <Link to={c.to} className="hover:text-indigo-600 transition-colors">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-slate-600">{c.label}</span>
                    )}
                    {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3 text-slate-300" />}
                  </li>
                ))}
              </ol>
            </nav>
            <h1 className="mt-6 text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl tracking-tight leading-tight">
              {title}
            </h1>
            {subtitle && <p className="mt-4 max-w-2xl text-slate-600 text-lg leading-relaxed">{subtitle}</p>}
          </div>
          {rightElement && (
            <div className="flex-shrink-0 mt-4 md:mt-0">
              {rightElement}
            </div>
          )}
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden border-b-2 border-[#222] bg-[#0A0A0A]">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="container-page pb-12 pt-32 md:pb-16 md:pt-40 text-left relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-[#C7CBCE]/70 font-orbitron">
            <ol className="flex flex-wrap items-center gap-1.5">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {c.to ? (
                    <Link to={c.to} className="hover:text-primary transition-colors">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-[#C7CBCE]">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3 text-[#333]" />}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-4 font-display text-4xl font-black text-white sm:text-5xl lg:text-6xl font-orbitron tracking-wide">
            {title}
          </h1>
          {subtitle && <p className="mt-4 max-w-2xl text-[#C7CBCE] text-sm md:text-lg font-outfit font-bold">{subtitle}</p>}
        </div>
        {rightElement && (
          <div className="flex-shrink-0 mt-2 md:mt-0 mb-1">
            {rightElement}
          </div>
        )}
      </div>
    </section>
  );
}

