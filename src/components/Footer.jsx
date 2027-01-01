import Link from "next/link";
import { Leaf, Mail, MapPin, Phone, Sprout, User } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
];

const BOOKING_LINKS = [
  { label: "Get a Quote", href: "/quote" },
  { label: "Book a Cleaning", href: "/book" },
];

const BUSINESS_DETAILS = [
  {
    icon: MapPin,
    label: "Address",
    value: "1300 Lake Street, Minneapolis, MN 55401",
    href: null,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(612) 555-0108",
    href: "tel:+16125550108",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@greensproutcleaning.com",
    href: "mailto:hello@greensproutcleaning.com",
  },
  {
    icon: User,
    label: "Primary Contact",
    value: "Charlotte Bailey",
    href: null,
  },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B4332]";

function FooterLinkList({ title, links }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className={`inline-block rounded text-sm text-[#FAF9F6]/85 transition-colors duration-150 hover:text-[#FAF9F6] hover:underline hover:decoration-[#40916C] hover:underline-offset-4 ${FOCUS_RING}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[#40916C]/30 bg-[#1B4332] text-[#FAF9F6] dark:border-[#52B788]/25 dark:bg-[#09120D]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className={`inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90 ${FOCUS_RING}`}
              aria-label="GreenSprout Eco Cleaning Home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#40916C] text-[#FAF9F6] shadow-sm">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-tight text-[#FAF9F6]">
                  GreenSprout
                </span>
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#FAF9F6]/80">
                  Eco Cleaning
                </span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/80">
              Thoughtful, plant-powered residential and commercial cleaning
              across Minneapolis. Safe for families, pets, and the planet
              without sacrificing a spotless shine.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#40916C]/50 bg-[#40916C]/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF9F6]">
              <Leaf className="h-3.5 w-3.5 text-[#FAF9F6]" aria-hidden="true" />
              <span>100% Biodegradable &amp; Non-Toxic Products</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <FooterLinkList title="Quick Links" links={QUICK_LINKS} />
            <FooterLinkList title="Get Started" links={BOOKING_LINKS} />
          </div>

          {/* Business & Contact Details */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3">
              {BUSINESS_DETAILS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#40916C]/25 text-[#FAF9F6]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-snug">
                    <span className="block text-xs font-medium text-[#FAF9F6]/65">
                      {label}
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className={`rounded text-[#FAF9F6]/90 transition-colors hover:text-[#FAF9F6] hover:underline hover:decoration-[#40916C] hover:underline-offset-4 ${FOCUS_RING}`}
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-[#FAF9F6]/90">{value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#FAF9F6]/15 pt-6 text-center text-xs text-[#FAF9F6]/75 sm:flex-row sm:text-left">
          <p>© 2026 GreenSprout Eco Cleaning. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[#FAF9F6]/65 sm:justify-end">
            <span>Serving Minneapolis &amp; surrounding neighborhoods</span>
            <Link
              href="/analytics"
              className={`rounded text-[#FAF9F6]/70 underline decoration-[#40916C]/60 underline-offset-4 transition-colors hover:text-[#FAF9F6] ${FOCUS_RING}`}
            >
              Sample Analytics
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
