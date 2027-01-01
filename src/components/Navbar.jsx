"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  FileText,
  Menu,
  Moon,
  Sprout,
  Sun,
  X,
} from "lucide-react";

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

const THEME_STORAGE_KEY = "greensprout-theme";
const THEME_CHANGE_EVENT = "greensprout-theme-change";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

function subscribeToTheme(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function getThemeSnapshot() {
  if (typeof window === "undefined") return "light";
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function getServerThemeSnapshot() {
  return "light";
}

function applyThemeToDocument(theme) {
  if (typeof window === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "dark");
}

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
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF9F6] shadow-sm transition-colors duration-200 group-hover:bg-[#40916C] dark:bg-[#40916C] dark:group-hover:bg-[#52B788]">
        <Sprout className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC]">
          GreenSprout
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
          Eco Cleaning
        </span>
      </span>
    </Link>
  );
}

function NavLinkItem({ href, label, active, mobile = false, onNavigate }) {
  const baseClasses = mobile
    ? "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors duration-150"
    : "relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150 xl:px-3";

  const stateClasses = active
    ? mobile
      ? "bg-[#40916C]/15 text-[#1B4332] font-semibold dark:bg-[#52B788]/20 dark:text-[#E8F3EC]"
      : "text-[#1B4332] font-semibold dark:text-[#E8F3EC]"
    : mobile
      ? "text-[#1B4332]/85 hover:bg-[#40916C]/10 hover:text-[#1B4332] dark:text-[#C5D6CB] dark:hover:bg-[#52B788]/15 dark:hover:text-[#E8F3EC]"
      : "text-[#1B4332]/80 hover:bg-[#40916C]/10 hover:text-[#1B4332] dark:text-[#C5D6CB] dark:hover:bg-[#52B788]/15 dark:hover:text-[#E8F3EC]";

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
          className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-[#40916C] dark:bg-[#52B788] xl:inset-x-3"
          aria-hidden="true"
        />
      )}
      {mobile && active && (
        <span
          className="h-2 w-2 rounded-full bg-[#40916C] dark:bg-[#52B788]"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

function ThemeToggleButton({ theme, onToggle, mobile = false }) {
  const isDark = theme === "dark";
  const nextLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={nextLabel}
      title={nextLabel}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#1B4332]/15 bg-[#F1F5F2] text-[#1B4332] transition-all duration-200 hover:border-[#40916C] hover:bg-[#40916C]/15 dark:border-[#52B788]/30 dark:bg-[#16261D] dark:text-[#E8F3EC] dark:hover:border-[#52B788] dark:hover:bg-[#52B788]/20 ${
        mobile ? "w-full px-4 py-2.5 text-sm font-semibold" : "h-9 w-9"
      } ${FOCUS_RING}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {mobile && <span>{isDark ? "Light Mode" : "Dark Mode"}</span>}
    </button>
  );
}

function ActionButtons({ mobile = false, onNavigate }) {
  return (
    <div
      className={
        mobile
          ? "flex flex-col gap-2.5 border-t border-[#1B4332]/10 pt-3 dark:border-[#52B788]/20"
          : "flex items-center gap-2 xl:gap-3"
      }
    >
      {ACTION_LINKS.map(({ label, href, icon: Icon, variant }) => {
        const variantClasses =
          variant === "primary"
            ? "bg-[#1B4332] text-[#FAF9F6] shadow-sm hover:-translate-y-0.5 hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788]"
            : "border border-[#40916C] bg-[#FAF9F6] text-[#1B4332] hover:-translate-y-0.5 hover:bg-[#40916C]/10 hover:border-[#1B4332] dark:border-[#52B788]/60 dark:bg-[#16261D] dark:text-[#E8F3EC] dark:hover:bg-[#52B788]/15";

        const sizeClasses = mobile
          ? "w-full justify-center px-4 py-3 text-sm"
          : "whitespace-nowrap px-3.5 py-2 text-xs font-semibold xl:px-4 xl:text-sm";

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`inline-flex items-center gap-1.5 rounded-full font-semibold transition-all duration-200 ${variantClasses} ${sizeClasses} ${FOCUS_RING}`}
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

  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleToggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
    applyThemeToDocument(nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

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
    <header className="sticky top-0 z-50 w-full border-b border-[#1B4332]/10 bg-[#FAF9F6]/95 backdrop-blur-md transition-colors duration-200 dark:border-[#52B788]/20 dark:bg-[#0F1A14]/95">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        <BrandLogo onNavigate={closeMobileMenu} />

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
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

        {/* Desktop 2-way Theme Toggle + CTA buttons */}
        <div className="hidden items-center gap-2.5 lg:flex xl:gap-3">
          <ThemeToggleButton theme={theme} onToggle={handleToggleTheme} />
          <ActionButtons />
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggleButton theme={theme} onToggle={handleToggleTheme} />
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
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B4332]/15 bg-[#FAF9F6] text-[#1B4332] transition-colors hover:bg-[#40916C]/10 dark:border-[#52B788]/25 dark:bg-[#16261D] dark:text-[#E8F3EC] dark:hover:bg-[#52B788]/20 ${FOCUS_RING}`}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#1B4332]/10 bg-[#FAF9F6] px-4 pb-5 pt-3 shadow-lg dark:border-[#52B788]/20 dark:bg-[#0F1A14] lg:hidden"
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
