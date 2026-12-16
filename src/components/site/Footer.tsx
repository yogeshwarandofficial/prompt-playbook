import { Link } from "@tanstack/react-router";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Youtube,
} from "lucide-react";

const NAV_SECTIONS = [
  {
    title: "Explore",
    links: [
      { label: "Roadmaps", to: "/roadmaps" },
      { label: "Tutorials", to: "/tutorials" },
      { label: "Events", to: "/events" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Internships", to: "/internships" },
      { label: "Verify Certificate", to: "/verify" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", to: "/contact" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms of Service", to: "/terms-of-service" },
    ],
  },
] as const;

const SOCIALS = [
  { href: "https://www.instagram.com/infynuxacademy/", label: "Instagram", Icon: Instagram },
  { href: "https://whatsapp.com/channel/0029VbCVGAtBVJkxGWCc4002", label: "WhatsApp", Icon: MessageCircle },
  { href: "https://www.facebook.com/share/1BpJDJeTC2/", label: "Facebook", Icon: Facebook },
  { href: "https://linkedin.com/company/infynux-solutions/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.youtube.com/@Infynuxsolutions", label: "YouTube", Icon: Youtube },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t border-[#26292B] bg-[#101112] text-white overflow-x-clip"
      aria-label="Site footer"
    >
      <div className="max-w-[1200px] mx-auto px-4 min-[480px]:px-6 md:px-8 pt-16 pb-10 lg:pt-24 lg:pb-12">
        {/* Top Grid: Editorial Intro & Contact on Left, Clean Link Columns on Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand & Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 font-display font-bold hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-[#A3E635] focus-visible:outline-offset-2 rounded"
                aria-label="Infynux Academy home"
              >
                <img
                  src="/INfynux-Logo 1.png"
                  alt="Infynux Academy Logo"
                  className="h-9 w-auto object-contain"
                />
                <span className="font-orbitron text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap text-white">
                  Infynux{" "}
                  <span className="bg-[#A3E635] px-1.5 py-0.5 rounded-[4px] text-[#101112]">
                    Academy
                  </span>
                </span>
              </Link>

              <p className="mt-4 max-w-sm text-base sm:text-lg font-medium leading-snug text-white font-display">
                Your next chapter starts with learning.
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9CA3AF] font-outfit">
                Learn by building. Grow through practice. Prepare for the
                technology industry.
              </p>
            </div>

            <ul className="space-y-1.5 text-sm text-[#D1D5DB] font-outfit" role="list">
              <li>
                <a
                  href="mailto:support@infynuxsolutions.in"
                  className="inline-flex min-h-[32px] items-center gap-2 hover:text-[#A3E635] transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9CA3AF]" strokeWidth={1.75} aria-hidden="true" />
                  support@infynuxsolutions.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+917010850923"
                  className="inline-flex min-h-[32px] items-center gap-2 hover:text-[#A3E635] transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9CA3AF]" strokeWidth={1.75} aria-hidden="true" />
                  +91 70108 50923
                </a>
              </li>
              <li>
                <span className="inline-flex min-h-[32px] items-center gap-2 text-[#9CA3AF]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#9CA3AF]" strokeWidth={1.75} aria-hidden="true" />
                  India (Remote-first)
                </span>
              </li>
            </ul>
          </div>

          {/* Right Column: Clean Stacked Navigation Lists */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-10">
            {NAV_SECTIONS.map((section) => (
              <div key={section.title}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] font-outfit">
                  {section.title}
                </h3>
                <ul className="space-y-1" role="list">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="inline-flex min-h-[38px] items-center text-[15px] font-medium text-[#E5E7EB] transition-colors hover:text-[#A3E635] font-outfit focus-visible:outline-2 focus-visible:outline-[#A3E635] focus-visible:outline-offset-2 rounded"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Giant Editorial Wordmark (Antigravity-inspired) */}
        <div
          className="mt-14 mb-10 sm:mt-20 sm:mb-14 select-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="font-display font-bold tracking-[-0.045em] leading-[0.9] text-white text-[clamp(2.35rem,9.2vw,8rem)] whitespace-nowrap">
            Infynux<span className="text-[#A3E635]">.</span>Academy
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="flex flex-col gap-5 border-t border-[#26292B] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9CA3AF] font-outfit">
            <span className="font-semibold text-white">
              © {year} Infynux Solutions
            </span>
            <Link
              to="/contact"
              className="hover:text-[#A3E635] transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/privacy-policy"
              className="hover:text-[#A3E635] transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/terms-of-service"
              className="hover:text-[#A3E635] transition-colors"
            >
              Terms
            </Link>
          </div>

          <ul className="flex items-center gap-1.5" role="list">
            {SOCIALS.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg text-[#9CA3AF] transition-colors hover:bg-[#1A1D20] hover:text-[#A3E635] focus-visible:outline-2 focus-visible:outline-[#A3E635] focus-visible:outline-offset-2"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
