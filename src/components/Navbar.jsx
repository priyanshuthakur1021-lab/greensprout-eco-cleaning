"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, FileText, Menu, Sprout, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
];

const ACTION_LINKS = [
  {
    label: "Get a Quote",
    href: "/quote",
    icon: FileText,
    variant: "secondary",
  },
  {
    label: "Book a Cleaning",
    href: "/book",
    icon: CalendarCheck,
    variant: "primary",
  },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]";

function isActiveRoute(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function BrandLogo({ onNavigate }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={`group flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90 ${FOCUS_RING}`}
      aria-label="GreenSprout Eco Cleaning Home"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF9F6] shadow-sm transition-colors duration-200 group-hover:bg-[#40916C]">
        <Sprout className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-bold tracking-tight text-[#1B4332]">
          GreenSprout
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#40916C]">
          Eco Cleaning
        </span>
      </span>
    </Link>
  );
}

function NavLinkItem({ href, label, active, mobile = false, onNavigate }) {
  const baseClasses = mobile
    ? "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors duration-150"
    : "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150";

  const stateClasses = active
    ? mobile
      ? "bg-[#40916C]/15 text-[#1B4332] font-semibold"
      : "text-[#1B4332] font-semibold"
    : mobile
      ? "text-[#1B4332]/85 hover:bg-[#40916C]/10 hover:text-[#1B4332]"
      : "text-[#1B4332]/80 hover:bg-[#40916C]/10 hover:text-[#1B4332]";

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`${baseClasses} ${stateClasses} ${FOCUS_RING}`}
    >
      <span>{label}</span>
      {!mobile && active && (
        <span
          className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[#40916C]"
          aria-hidden="true"
        />
      )}
      {mobile && active && (
        <span
          className="h-2 w-2 rounded-full bg-[#40916C]"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

function ActionButtons({ mobile = false, onNavigate }) {
  return (
    <div
      className={
        mobile
          ? "flex flex-col gap-2.5 pt-3 border-t border-[#1B4332]/10"
          : "flex items-center gap-3"
      }
    >
      {ACTION_LINKS.map(({ label, href, icon: Icon, variant }) => {
        const variantClasses =
          variant === "primary"
            ? "bg-[#1B4332] text-[#FAF9F6] shadow-sm hover:bg-[#40916C]"
            : "border border-[#40916C] bg-[#FAF9F6] text-[#1B4332] hover:bg-[#40916C]/10 hover:border-[#1B4332]";

        const sizeClasses = mobile
          ? "w-full justify-center px-4 py-3 text-sm"
          : "px-4 py-2 text-sm";

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-200 ${variantClasses} ${sizeClasses} ${FOCUS_RING}`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1B4332]/10 bg-[#FAF9F6]/95 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <BrandLogo onNavigate={closeMobileMenu} />

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <NavLinkItem
                href={href}
                label={label}
                active={isActiveRoute(pathname, href)}
              />
            </li>
          ))}
        </ul>

        {/* Desktop CTA buttons */}
        <div className="hidden lg:block">
          <ActionButtons />
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            isMobileMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B4332]/15 bg-[#FAF9F6] text-[#1B4332] transition-colors hover:bg-[#40916C]/10 lg:hidden ${FOCUS_RING}`}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#1B4332]/10 bg-[#FAF9F6] px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1 pb-3">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <NavLinkItem
                  href={href}
                  label={label}
                  active={isActiveRoute(pathname, href)}
                  mobile
                  onNavigate={closeMobileMenu}
                />
              </li>
            ))}
          </ul>
          <ActionButtons mobile onNavigate={closeMobileMenu} />
        </div>
      )}
    </header>
  );
}
