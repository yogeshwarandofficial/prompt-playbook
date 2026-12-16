import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Calendar,
  ExternalLink,
  ChevronRight,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { createSeoHead, getBreadcrumbSchema } from "@/lib/seo";
import { EVENTS_PAGE_KEYWORDS } from "@/lib/seo-keywords";
import { JsonLd } from "@/components/site/JsonLd";

export const Route = createFileRoute("/events")({
  head: () =>
    createSeoHead({
      title: "Tech Workshops, Webinars & Developer Events 2026 | Infynux Academy",
      description:
        "Join free interactive tech webinars, live coding workshops, and developer bootcamps hosted by Infynux Academy mentors. Master full stack web development, AWS cloud, and AI engineering.",
      path: "/events",
      keywords: EVENTS_PAGE_KEYWORDS,
      category: "Tech Webinars & Student Workshops",
    }),
  component: EventsPage,
});

interface AcademyEvent {
  id: string;
  title: string;
  description?: string | null;
  date: string;
  imageUrl?: string | null;
  link?: string | null;
  slug?: string | null;
}

export const DEFAULT_EVENTS: AcademyEvent[] = [
  {
    id: "tech-webinar-1",
    title: "Mastering Full Stack Web Development",
    description:
      "Join our interactive webinar to explore the modern tech stack including React, Node.js, and MongoDB. Learn how to build scalable applications from scratch.",
    date: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    imageUrl: "/ui_web.png",
    link: "https://infynux.com",
    slug: "mastering-full-stack-web-development",
  },
  {
    id: "cloud-workshop-1",
    title: "AWS Cloud Infrastructure Workshop",
    description:
      "A hands-on workshop covering AWS core services, serverless architecture, and deployment strategies. Perfect for beginners and intermediate developers.",
    date: new Date(new Date().getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    imageUrl: "/ui_cloud.png",
    link: "https://infynux.com",
    slug: "aws-cloud-infrastructure-workshop",
  },
  {
    id: "ai-talk-1",
    title: "The Future of AI & Automation",
    description:
      "Discover how AI is shaping the future of tech. We'll discuss LLMs, prompt engineering, and building intelligent automated workflows.",
    date: new Date(new Date().getTime() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    imageUrl: "/ui_ai.png",
    link: "https://infynux.com",
    slug: "future-of-ai-and-automation",
  },
  {
    id: "infyhackathon-1",
    title: "INFYHACKATHON 1.0 - AI & Cloud Innovation",
    description: "",
    date: "2026-02-15T09:00:00.000Z",
    imageUrl: null,
    link: "100% Online (Discord & Zoom)",
    slug: "infyhackathon-1-0",
  },
];

function formatEventLocation(link?: string | null): string {
  if (!link || link.trim() === "") return "100% Online";
  if (link.startsWith("http://") || link.startsWith("https://")) {
    return "100% Online (Virtual)";
  }
  return link;
}

function EventsPage() {
  const [events, setEvents] = useState<AcademyEvent[] | null>(null);
  const [loading, setLoading] = useState(true);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
  ]);

  useEffect(() => {
    const fetchEvents = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      try {
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
        const res = await fetch(`${API_URL}/api/events`, {
          signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setEvents(data);
            return;
          }
        }
        setEvents(DEFAULT_EVENTS);
      } catch (e) {
        console.error("Failed to fetch events:", e);
        setEvents(DEFAULT_EVENTS);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const allEvents = events || DEFAULT_EVENTS;
  const now = new Date().getTime();

  const upcomingEvents = allEvents.filter(
    (e) => new Date(e.date).getTime() >= now,
  );
  const completedEvents = allEvents.filter(
    (e) => new Date(e.date).getTime() < now,
  );

  return (
    <div className="min-h-screen bg-white font-sans">
      <JsonLd schema={breadcrumbSchema} />

      {/* 1. Editorial Conference Hero (#101112) */}
      <header className="bg-[#101112] text-white border-b border-[#23262B] py-14 sm:py-16 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-8 text-left">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF]"
              >
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#4B5563]"
                  aria-hidden="true"
                />
                <span className="text-[#84966B]">Events</span>
              </nav>

              <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#84966B]">
                INFYNUX ACADEMY / EVENTS
              </p>

              <h1 className="mt-3 font-sans text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.06] text-white">
                Ideas become experiences<span className="text-[#84966B]">.</span>
              </h1>

              <p className="mt-5 font-sans text-base sm:text-lg text-[#9CA3AF] leading-relaxed max-w-2xl">
                Workshops, hackathons and technology sessions designed to bring
                learners together.
              </p>

              <p className="mt-7 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#84966B]">
                WORKSHOPS · WEBINARS · HACKATHONS
              </p>
            </div>

            {/* Subtle Abstract Event Grid Motif */}
            <div className="hidden lg:block lg:col-span-4" aria-hidden="true">
              <div className="rounded-xl border border-[#23262B] bg-[#16181C] p-6">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="h-14 rounded-lg border border-[#23262B] bg-[#101112]" />
                  <div className="h-14 rounded-lg border border-[#84966B]/40 bg-[#84966B]/10 flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-[#84966B]" />
                  </div>
                  <div className="h-14 rounded-lg border border-[#23262B] bg-[#101112]" />
                  <div className="col-span-2 h-14 rounded-lg border border-[#23262B] bg-[#101112] px-3 flex items-center">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#9CA3AF]">
                      Community Sessions
                    </span>
                  </div>
                  <div className="h-14 rounded-lg border border-[#23262B] bg-[#101112]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Upcoming Events (#F5F6F3) */}
      <section
        className="border-b border-[#E5E7EB] bg-[#F5F6F3] py-12 sm:py-16"
        aria-labelledby="upcoming-events-heading"
      >
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="upcoming-events-heading"
                className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#101112]"
              >
                Upcoming events
              </h2>
              <p className="mt-1.5 font-sans text-sm sm:text-base text-[#64748B]">
                Discover upcoming workshops, webinars and hackathons.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 animate-pulse">
              <div className="h-5 w-48 rounded bg-[#E5E7EB]" />
              <div className="mt-3 h-4 w-72 rounded bg-[#F5F6F3]" />
            </div>
          ) : upcomingEvents.length === 0 ? (
            <div className="rounded-xl border border-[#E5E7EB] bg-white px-6 py-8 sm:px-8 flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F5F6F3] text-[#101112]">
                <Calendar className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-sans text-base sm:text-lg font-semibold text-[#101112]">
                  Something exciting is being planned.
                </h3>
                <p className="mt-1 font-sans text-sm text-[#64748B]">
                  New workshops, webinars and hackathons will be announced here.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <article
                  key={event.id}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-[#101112]/35"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#84966B]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {new Date(event.date).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight text-[#101112]">
                      {event.title}
                    </h3>
                    {event.description && (
                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#64748B] line-clamp-3">
                        {event.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                    {event.slug ? (
                      <Link
                        to="/events/$slug"
                        params={{ slug: event.slug }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#101112] hover:text-[#84966B] transition-colors"
                      >
                        View Details
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ) : (
                      event.link && (
                        <a
                          href={event.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#101112] hover:text-[#84966B] transition-colors"
                        >
                          View Details
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Completed Events (#FFFFFF with Dark Editorial Cards) */}
      <section
        className="w-full bg-white py-14 sm:py-20 lg:py-24"
        aria-labelledby="past-experiences-heading"
      >
        <div className="max-w-[1160px] mx-auto px-4 min-[480px]:px-6 md:px-8">
          <div className="mb-10">
            <h2
              id="past-experiences-heading"
              className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight text-[#101112]"
            >
              Past experiences.
            </h2>
            <p className="mt-2 font-sans text-sm sm:text-base text-[#64748B]">
              A look back at our community events.
            </p>
          </div>

          {completedEvents.length === 0 ? (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F5F6F3] px-6 py-12 text-center">
              <p className="text-sm text-[#64748B]">
                No completed events in the archive yet.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {completedEvents.map((event) => (
                <article
                  key={event.id}
                  className="grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-[#23262B] bg-[#101112] text-white overflow-hidden"
                >
                  {/* Left Editorial Details */}
                  <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#2B2F36] bg-[#16181C] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#84966B]">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Conducted
                      </span>

                      <h3 className="mt-5 font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                        {event.title}
                      </h3>

                      {event.description && (
                        <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#9CA3AF] max-w-xl">
                          {event.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#23262B] flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#9CA3AF]">
                      <div className="flex items-center gap-2">
                        <Calendar
                          className="h-4 w-4 text-[#84966B] shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {new Date(event.date).toLocaleDateString(undefined, {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin
                          className="h-4 w-4 text-[#84966B] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{formatEventLocation(event.link)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Abstract Hackathon Code Visual */}
                  <div
                    className="lg:col-span-5 bg-[#16181C] border-t lg:border-t-0 lg:border-l border-[#23262B] p-6 sm:p-8 flex flex-col justify-between"
                    aria-hidden="true"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#9CA3AF] mb-4">
                      <span>EVENT ARCHIVE</span>
                      <span className="text-[#84966B]">VIRTUAL</span>
                    </div>

                    <div className="rounded-lg border border-[#23262B] bg-[#101112] p-4 font-mono text-xs leading-relaxed text-[#D1D5DB]">
                      <p className="text-[#84966B]">{"// hackathon.session"}</p>
                      <p>
                        <span className="text-white">event</span>:{" "}
                        <span className="text-[#9CA3AF]">
                          &quot;{event.title}&quot;
                        </span>
                      </p>
                      <p>
                        <span className="text-white">format</span>:{" "}
                        <span className="text-[#9CA3AF]">
                          &quot;{formatEventLocation(event.link)}&quot;
                        </span>
                      </p>
                      <p>
                        <span className="text-white">status</span>:{" "}
                        <span className="text-[#84966B]">&quot;conducted&quot;</span>
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <span className="h-1.5 flex-1 rounded-full bg-[#23262B]" />
                      <span className="h-1.5 w-12 rounded-full bg-[#84966B]" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
