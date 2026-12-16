import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Search, BookOpen, ArrowRight, ChevronRight } from "lucide-react";
import { TUTORIALS, DOMAINS, type DomainKey } from "@/data/content";
import { cn } from "@/lib/utils";
import { createSeoHead, getBreadcrumbSchema } from "@/lib/seo";
import { TUTORIALS_PAGE_KEYWORDS } from "@/lib/seo-keywords";
import { JsonLd } from "@/components/site/JsonLd";

type TutorialsSearch = {
  filter?: Filter;
};

export const Route = createFileRoute("/tutorials")({
  validateSearch: (search: Record<string, unknown>): TutorialsSearch => {
    return {
      filter: (search.filter as Filter) || undefined,
    };
  },
  head: () =>
    createSeoHead({
      title: "Free Coding Tutorials & Developer Guides 2026 | Infynux Academy",
      description:
        "Browse free step-by-step programming tutorials with real-world code snippets and production deployment guides across React, TypeScript, AWS, Flutter, Kotlin, Python, and SEO.",
      path: "/tutorials",
      keywords: TUTORIALS_PAGE_KEYWORDS,
      category: "Software Engineering Tutorials & Guides",
    }),
  component: TutorialsPage,
});

type Filter = "all" | DomainKey;
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  ...DOMAINS.map((d) => ({ key: d.key as Filter, label: d.short })),
];

const DOMAIN_LABEL_MAP: Record<DomainKey, string> = DOMAINS.reduce(
  (acc, d) => {
    acc[d.key] = d.short;
    return acc;
  },
  {} as Record<DomainKey, string>,
);

function TutorialThumbnail({
  domain,
  slug,
  featured = false,
}: {
  domain: DomainKey;
  slug: string;
  featured?: boolean;
}) {
  const isDark = domain === "web" || domain === "ai";
  const heightClass = featured ? "h-full min-h-[220px]" : "aspect-[16/9] w-full";

  return (
    <div
      className={cn(
        "relative overflow-hidden border-b lg:border-b-0 border-[#E5E7EB] flex items-center justify-center p-5",
        !featured && "border-b",
        heightClass,
        isDark ? "bg-[#101112] text-white" : "bg-[#F5F6F3] text-[#101112]",
      )}
      aria-hidden="true"
    >
      {domain === "web" && (
        <div className="w-full max-w-[340px] rounded-lg border border-[#23262B] bg-[#16181C] p-3.5 font-mono text-[11px] leading-[1.6] text-[#D1D5DB]">
          <div className="mb-2 flex items-center justify-between border-b border-[#23262B] pb-2 text-[10px] text-[#9CA3AF]">
            <span>{slug}.tsx</span>
            <span className="text-[#84966B]">TSX</span>
          </div>
          <p>
            <span className="text-[#84966B]">import</span> {"{ useState }"}{" "}
            <span className="text-[#84966B]">from</span>{" "}
            <span className="text-[#9CA3AF]">&quot;react&quot;</span>;
          </p>
          <p>
            <span className="text-[#84966B]">export function</span>{" "}
            <span className="text-white">GuideModule</span>() {"{"}
          </p>
          <p className="pl-3 text-[#9CA3AF]">
            const [ready, setReady] = useState(true);
          </p>
          <p>{"}"}</p>
        </div>
      )}

      {domain === "cloud" && (
        <div className="w-full max-w-[320px] space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
            <span>AWS Architecture</span>
            <span className="text-[#84966B]">Production</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-2 text-center">
              <span className="block text-[9px] font-mono text-[#84966B]">EDGE</span>
              <span className="text-[11px] font-semibold text-[#101112]">CloudFront</span>
            </div>
            <div className="h-px w-4 bg-[#CBD5E1]" />
            <div className="flex-1 rounded-md border border-[#101112] bg-[#101112] px-2.5 py-2 text-center">
              <span className="block text-[9px] font-mono text-[#84966B]">HOST</span>
              <span className="text-[11px] font-semibold text-white">S3 / Lambda</span>
            </div>
          </div>
        </div>
      )}

      {domain === "app" && (
        <div className="flex items-end justify-center gap-3 w-full max-w-[280px]">
          <div className="flex-1 space-y-1.5 pb-1">
            <span className="block text-[10px] font-mono uppercase text-[#64748B]">
              Mobile UI
            </span>
            <div className="rounded border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[10px] font-mono text-[#101112]">
              StateProvider
            </div>
            <div className="rounded border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[10px] font-mono text-[#64748B]">
              WidgetTree
            </div>
          </div>
          <div className="w-20 h-24 shrink-0 rounded-t-xl border-2 border-b-0 border-[#101112] bg-white p-2">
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
        <div className="w-full max-w-[320px] space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
            <span>ML / LLM Pipeline</span>
            <span className="text-[#84966B]">Python</span>
          </div>
          <svg viewBox="0 0 240 66" className="w-full h-16" fill="none">
            <line x1="34" y1="18" x2="112" y2="33" stroke="#2B3038" strokeWidth="1.5" />
            <line x1="34" y1="48" x2="112" y2="33" stroke="#2B3038" strokeWidth="1.5" />
            <line x1="112" y1="33" x2="196" y2="18" stroke="#84966B" strokeWidth="1.5" />
            <line x1="112" y1="33" x2="196" y2="48" stroke="#2B3038" strokeWidth="1.5" />
            <circle cx="34" cy="18" r="5" fill="#16181C" stroke="#4B5563" strokeWidth="1.5" />
            <circle cx="34" cy="48" r="5" fill="#16181C" stroke="#4B5563" strokeWidth="1.5" />
            <circle cx="112" cy="33" r="9" fill="#16181C" stroke="#84966B" strokeWidth="1.75" />
            <circle cx="112" cy="33" r="3" fill="#84966B" />
            <circle cx="196" cy="18" r="5" fill="#FFFFFF" />
            <circle cx="196" cy="48" r="5" fill="#16181C" stroke="#4B5563" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {domain === "marketing" && (
        <div className="w-full max-w-[300px] flex items-end justify-between gap-3">
          <div className="flex-1 flex items-end gap-2 h-16">
            <div className="flex-1 rounded-t bg-[#D5DBD0] h-5" />
            <div className="flex-1 rounded-t bg-[#B8C2AE] h-8" />
            <div className="flex-1 rounded-t bg-[#84966B] h-11" />
            <div className="flex-1 rounded-t bg-[#101112] h-14" />
            <div className="flex-1 rounded-t bg-[#84966B] h-12" />
          </div>
          <div className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-2 text-right">
            <span className="block text-[9px] font-mono uppercase text-[#64748B]">
              Analytics
            </span>
            <span className="text-xs font-semibold text-[#101112]">SEO / GA4</span>
          </div>
        </div>
      )}
    </div>
  );
}

function TutorialsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [filter, setFilter] = useState<Filter>(search.filter || "all");
  const [query, setQuery] = useState("");

  const handleSetFilter = (f: Filter) => {
    setFilter(f);
    navigate({ search: { filter: f === "all" ? undefined : f } });
  };

  const filtered = useMemo(() => {
    return TUTORIALS.filter((t) => {
      if (filter !== "all" && t.domain !== filter) return false;
      if (
        query &&
        !`${t.title} ${t.description}`.toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [filter, query]);

  const showFeatured = filter === "all" && !query.trim() && filtered.length > 0;
  const featuredTutorial = showFeatured ? filtered[0] : null;
  const gridTutorials = showFeatured ? filtered.slice(1) : filtered;
  const countLabel = String(TUTORIALS.length).padStart(2, "0");

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Tutorials", path: "/tutorials" },
  ]);

  return (
    <div id="tutorials-top" className="bg-white min-h-screen">
      <JsonLd schema={breadcrumbSchema} />

      {/* 1. Editorial White + Curved Half-Black Hero */}
      <header className="relative overflow-hidden bg-white text-[#101112] border-b border-[#E5E7EB] py-14 sm:py-16 lg:py-24 lg:min-h-[420px] flex items-center">
        {/* Desktop right-side dark panel with distinct sweeping curve */}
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
            <path d="M0,0 L145,0 C110,140 55,280 95,430 C125,540 90,640 40,720 L0,720 Z" />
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
                <span className="text-[#84966B]">Tutorials</span>
              </nav>

              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#84966B]">
                LEARNING LIBRARY
              </p>

              <h1 className="mt-3 font-sans text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-[#101112]">
                Learn something.
                <br />
                Build something<span className="text-[#84966B]">.</span>
              </h1>

              <p className="mt-4 font-sans text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Practical tutorials to help you develop real-world technology
                skills.
              </p>
            </div>

            {/* Right Column: Tutorial Highlights on Dark Panel */}
            <div className="lg:col-span-5 lg:pl-14">
              <div className="rounded-xl bg-[#0E1315] p-6 border border-[#23262B] lg:bg-transparent lg:p-0 lg:border-0 text-left">
                <div className="border-l-2 border-[#84966B] pl-4 py-1">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#84966B]">
                    {countLabel} Free Tutorials
                  </p>
                  <p className="mt-1 text-sm text-[#D1D5DB]">
                    Step-by-step developer guides
                  </p>
                </div>

                <div className="mt-5 space-y-2.5">
                  {TUTORIALS.slice(0, 3).map((t) => (
                    <Link
                      key={t.slug}
                      to="/tutorials/$slug"
                      params={{ slug: t.slug }}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-[#262D32] bg-[#161B1E] px-3.5 py-2.5 text-xs text-white transition-colors hover:border-[#84966B]"
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-medium text-white">
                          {t.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#9CA3AF]">
                          {DOMAIN_LABEL_MAP[t.domain]} · {t.readMinutes} min read
                        </span>
                      </div>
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

      {/* 2. Search & Filter Discovery Toolbar */}
      <section
        id="tutorials-library"
        className="border-b border-[#E5E7EB] bg-white py-5"
        aria-label="Filter tutorials"
      >
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search tutorials..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-[#E5E7EB] bg-[#F5F6F3] pl-10 pr-4 py-2.5 text-sm text-[#101112] placeholder:text-[#64748B] focus:outline-none focus:border-[#101112] focus:bg-white transition-colors"
              aria-label="Search tutorials"
            />
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
            role="tablist"
            aria-label="Tutorial categories"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSetFilter(f.key)}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors border shrink-0 cursor-pointer",
                    active
                      ? "bg-[#101112] text-white border-[#101112]"
                      : "bg-[#F5F6F3] border-[#E5E7EB] text-[#64748B] hover:border-[#101112]/30 hover:text-[#101112] hover:bg-white",
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 & 4. Featured Tutorial + All Tutorials Grid */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          {/* Featured Editorial Tutorial */}
          {featuredTutorial && (
            <div className="mb-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#84966B] mb-4">
                Featured Tutorial
              </p>
              <Link
                to="/tutorials/$slug"
                params={{ slug: featuredTutorial.slug }}
                className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-[#E5E7EB] bg-[#F5F6F3] overflow-hidden transition-colors duration-200 hover:border-[#101112]/35 focus-visible:outline-2 focus-visible:outline-[#101112] focus-visible:outline-offset-2"
              >
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#64748B]">
                      <span className="font-mono text-[#84966B] uppercase tracking-wider">
                        {DOMAIN_LABEL_MAP[featuredTutorial.domain]}
                      </span>
                      <span>·</span>
                      <span>{featuredTutorial.difficulty}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {featuredTutorial.readMinutes} min read
                      </span>
                    </div>

                    <h2 className="mt-4 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#101112]">
                      {featuredTutorial.title}
                    </h2>

                    <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#64748B] max-w-xl">
                      {featuredTutorial.description}
                    </p>
                  </div>

                  <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#101112]">
                    <span>Read Tutorial</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <TutorialThumbnail
                    domain={featuredTutorial.domain}
                    slug={featuredTutorial.slug}
                    featured
                  />
                </div>
              </Link>
            </div>
          )}

          {/* Tutorials Grid */}
          {gridTutorials.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-[#F5F6F3] px-6 py-16 text-center">
              <BookOpen className="mx-auto h-10 w-10 text-[#64748B]" />
              <h2 className="mt-4 text-lg font-semibold text-[#101112]">
                No tutorials found
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Try adjusting your search or category filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridTutorials.map((t) => (
                <Link
                  key={t.slug}
                  to="/tutorials/$slug"
                  params={{ slug: t.slug }}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white overflow-hidden transition-all duration-200 hover:border-[#101112]/35 hover:shadow-[0_8px_20px_rgba(16,17,18,0.06)] focus-visible:outline-2 focus-visible:outline-[#101112] focus-visible:outline-offset-2"
                >
                  <div>
                    <TutorialThumbnail domain={t.domain} slug={t.slug} />

                    <div className="p-6 pb-4">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="font-mono uppercase tracking-wider text-[#84966B]">
                          {DOMAIN_LABEL_MAP[t.domain]}
                        </span>
                        <span className="text-[#64748B]">{t.difficulty}</span>
                      </div>

                      <h3 className="mt-3 font-sans text-lg font-semibold tracking-tight leading-snug text-[#101112] line-clamp-2">
                        {t.title}
                      </h3>

                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#64748B] line-clamp-2">
                        {t.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-medium text-[#64748B]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.readMinutes} min read
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#101112]">
                        Read Tutorial
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. Bottom Learning CTA */}
      <section className="bg-[#101112] text-white border-t border-[#23262B] py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Your next skill starts here.
            </h2>
            <p className="mt-2 font-sans text-sm sm:text-base text-[#9CA3AF]">
              Explore our free tutorials and keep building.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#tutorials-library"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#101112] hover:bg-[#F5F6F3] transition-colors"
            >
              Explore Tutorials
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/roadmaps"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#2B2F36] bg-[#16181C] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#84966B] transition-colors"
            >
              Browse Roadmaps
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
