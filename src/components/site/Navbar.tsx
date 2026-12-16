import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HEADER_CTA, HEADER_NAV_LINKS } from "@/data/homepage";

const NAV_LINKS = HEADER_NAV_LINKS;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const el = drawerRef.current;
    if (!el) return;
    const focusables = el.querySelectorAll<HTMLElement>(
      'a, button, input, [tabindex]:not([tabindex="-1"])',
    );
    focusables[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        hamburgerRef.current?.focus();
      }
      if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "top-0 z-50 w-full transition-all duration-200",
          pathname === "/"
            ? scrolled
              ? "fixed left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-border shadow-[0_1px_12px_rgba(23,26,32,0.06)]"
              : "fixed left-0 right-0 bg-transparent border-b border-transparent"
            : scrolled
              ? "sticky bg-white/95 backdrop-blur-sm border-b border-border shadow-[0_1px_12px_rgba(23,26,32,0.06)]"
              : "sticky bg-white/95 backdrop-blur-sm border-b border-border/80",
        )}
        role="banner"
      >
        <nav
          className="mx-auto flex min-[992px]:grid min-[992px]:grid-cols-[1fr_auto_1fr] w-full items-center justify-between gap-4 min-[992px]:gap-6 min-[1200px]:gap-8 h-[56px] px-4 min-[480px]:h-[60px] min-[480px]:px-6 md:h-[64px] md:px-8 min-[992px]:h-[68px] min-[1200px]:h-[72px] min-[1200px]:px-10"
          aria-label="Main navigation"
        >
          {/* Left Corner: Logo */}
          <Link
            to="/"
            className="flex shrink-0 justify-self-start items-center gap-2.5 text-foreground hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 rounded"
            aria-label="Infynux Academy home"
          >
            <img
              src="/INfynux-Logo 1.png"
              alt="Infynux Academy Logo"
              className="h-8 w-auto object-contain min-[480px]:h-9 min-[992px]:h-10"
            />
            <span className="text-lg font-bold tracking-tight whitespace-nowrap text-foreground min-[480px]:text-xl">
              Infynux{" "}
              <span className="bg-[#B4F34A]/45 px-1.5 py-0.5 rounded-[4px] text-foreground">
                Academy
              </span>
            </span>
          </Link>

          {/* Center: Floating Nav Pill (>= 992px) */}
          <ul
            className="hidden min-[992px]:flex items-center gap-0.5 justify-self-center rounded-full border border-dark-border bg-dark-bg px-1.5 py-1 shadow-[0_2px_10px_rgba(16,17,20,0.12)]"
            role="list"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname.startsWith(link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={cn(
                      "inline-flex min-h-[36px] items-center rounded-full px-3 min-[1200px]:px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2",
                      isActive
                        ? "bg-white text-[#101114] font-semibold"
                        : "text-dark-muted hover:text-white hover:bg-white/15",
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Corner: CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 justify-self-end">
            <Link
              to={HEADER_CTA.to}
              className="hidden min-[992px]:inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
            >
              {HEADER_CTA.label}
            </Link>

            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-white text-foreground hover:bg-subtle-green/60 min-[992px]:hidden transition-colors focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile & Tablet Navigation Panel (< 992px) */}
        {open && (
          <div
            id="mobile-nav"
            ref={drawerRef}
            role="region"
            aria-label="Mobile navigation"
            className="border-t border-border bg-white px-4 py-4 min-[480px]:px-6 md:px-8 min-[992px]:hidden shadow-md"
          >
            <ul className="flex flex-col space-y-1" role="list">
              {NAV_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.to);
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
                        isActive
                          ? "bg-subtle-green text-foreground font-semibold"
                          : "text-foreground hover:bg-subtle-green/60",
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-4 border-t border-border">
              <Link
                to={HEADER_CTA.to}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
              >
                {HEADER_CTA.label}
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
