import Link from "next/link";
import { ArrowRight, Compass, Home, Sparkles, Sprout } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found. Return to GreenSprout Eco Cleaning in Minneapolis, MN.",
};

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center bg-[#FAF9F6] px-4 py-20 text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC] sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl rounded-3xl border border-[#1B4332]/15 bg-[#F1F5F2] p-8 text-center shadow-sm dark:border-[#52B788]/25 dark:bg-[#16261D] sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FAF9F6] shadow-sm dark:bg-[#40916C]">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#40916C]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#52B788]">
          <Sprout className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]" aria-hidden="true" />
          <span>404 • Page Not Found</span>
        </p>

        <h1
          style={HEADING_FONT}
          className="mt-4 text-3xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
        >
          Looks Like This Room Was Already Tidied Away
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
          The page you are looking for may have moved or does not exist. Let us
          guide you back to our Minneapolis eco cleaning services or a custom
          quote.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] sm:w-auto ${FOCUS_RING}`}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] sm:w-auto ${FOCUS_RING}`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Explore Services</span>
          </Link>
          <Link
            href="/quote"
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-opacity hover:opacity-90 sm:w-auto ${FOCUS_RING}`}
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
