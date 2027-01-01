import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  CalendarCheck,
  Check,
  Info,
  Sparkles,
  Sprout,
  Tag,
} from "lucide-react";
import CopyPromoButton from "@/components/CopyPromoButton";
import EcoVisualFrame from "@/components/EcoVisualFrame";
import { HeroMount, StaggerCard } from "@/components/MotionStagger";
import { BUSINESS_INFO, FREQUENCIES, OFFERS } from "@/data/cleaningData";

export const metadata = {
  title: "Offers & Plan Savings",
  description:
    "Explore GreenSprout Eco Cleaning seasonal promotions, recurring plan discounts, and promo codes for Minneapolis homes and offices.",
};

const OFFER_ELIGIBILITY = {
  "first-time-deep-clean":
    "Valid for first-time residential Deep Green Reset bookings in Minneapolis & Twin Cities Metro. Cannot be combined with other promo codes.",
  "biweekly-recurring":
    "15% recurring discount applies automatically starting on your second scheduled bi-weekly cleaning after initial setup.",
  "move-in-out-bundle":
    "Applies when inside-oven and inside-refrigerator eco detailing are booked alongside a Move-In / Move-Out Eco Clean.",
};

const OFFER_QUERY_EXTRAS = {
  "first-time-deep-clean": "&service=deep-green-reset",
  "biweekly-recurring": "&frequency=bi-weekly",
  "move-in-out-bundle": "&service=move-in-move-out",
};

const GENERAL_TERMS = [
  "One promotional code may be applied per booking or quote request.",
  `Offers apply to addresses within our ${BUSINESS_INFO.city} & Twin Cities service area.`,
  "Recurring frequency discounts remain active with zero long-term contracts—pause or adjust anytime.",
  "Mention your promo code on the quote form or when booking by phone.",
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

export default function OffersPage() {
  const recurringPlans = FREQUENCIES.filter((plan) => plan.discountPercent > 0);
  const heroPromoCode = OFFERS[0].code;

  return (
    <div className="flex-1 bg-[#FAF9F6] text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
      {/* Page Hero */}
      <section className="border-b border-[#1B4332]/10 bg-[#F1F5F2] py-14 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <HeroMount className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#D97706]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
              <Tag className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              <span>Seasonal Offers &amp; Savings</span>
            </p>

            <h1
              style={HEADING_FONT}
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-5xl"
            >
              Special Eco Cleaning Offers in {BUSINESS_INFO.city}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-lg">
              Enjoy seasonal savings on your first deep green reset, move-out
              appliances, or ongoing recurring visits—backed by our 100%
              plant-powered cleaning standard.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href={`/quote?promo=${heroPromoCode}`}
                className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
              >
                <span>Get a Quote With Offer</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/book?promo=${heroPromoCode}`}
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/60 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book a Cleaning</span>
              </Link>
            </div>
          </HeroMount>

          <HeroMount delay={0.08} className="space-y-2.5 lg:col-span-5">
            <EcoVisualFrame
              src="https://images.unsplash.com/photo-1565183928294-7063f23ce0f8?auto=format&fit=crop&w=1200&q=80"
              alt="Bright freshly cleaned modern kitchen showcasing spotless non-toxic home care"
              ratio="wide"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <p className="text-xs font-medium text-[#1B4332]/80 dark:text-[#C5D6CB]">
              Lock in seasonal savings on deep resets, move-in/out bundles, and
              recurring home plans.
            </p>
          </HeroMount>
        </div>
      </section>

      {/* Featured Promo Offers */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
              <BadgePercent className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Active Promotions</span>
            </p>
            <h2
              style={HEADING_FONT}
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
            >
              Current Promo Codes &amp; Bundles
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {OFFERS.map((offer, index) => {
              const queryExtra = OFFER_QUERY_EXTRAS[offer.id] || "";
              return (
                <StaggerCard key={offer.id} index={index}>
                <article
                  className="flex h-full flex-col justify-between rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2] p-7 shadow-sm transition-all duration-200 hover:border-[#40916C]/50 hover:shadow-md dark:border-[#52B788]/20 dark:bg-[#16261D] dark:hover:border-[#52B788]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D97706] px-3.5 py-1 text-xs font-bold text-[#FAF9F6]">
                        <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{offer.discount}</span>
                      </span>

                      <span className="text-xs font-semibold text-[#40916C] dark:text-[#52B788]">
                        {offer.validLabel}
                      </span>
                    </div>

                    <h3
                      style={HEADING_FONT}
                      className="mt-5 text-2xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      {offer.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                      {offer.description}
                    </p>

                    {/* Promo Code Box with One-Click Copy */}
                    <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[#40916C] bg-[#FAF9F6] px-4 py-3 dark:border-[#52B788]/50 dark:bg-[#13221A]">
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                          Promo Code
                        </span>
                        <span className="mt-0.5 block font-mono text-lg font-bold tracking-wider text-[#1B4332] dark:text-[#E8F3EC]">
                          {offer.code}
                        </span>
                      </div>
                      <CopyPromoButton code={offer.code} />
                    </div>

                    {/* Eligibility Note */}
                    <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#1E293B]/75 dark:text-[#C5D6CB]">
                      <Info
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#40916C] dark:text-[#52B788]"
                        aria-hidden="true"
                      />
                      <p>{OFFER_ELIGIBILITY[offer.id]}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-[#1B4332]/10 pt-5 dark:border-[#52B788]/20 sm:flex-row">
                    <Link
                      href={`/quote?promo=${offer.code}${queryExtra}`}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
                    >
                      <span>Claim in Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/book?promo=${offer.code}${queryExtra}`}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#40916C] bg-[#FAF9F6] px-4 py-2.5 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#F1F5F2] dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
                    >
                      <span>Book Now</span>
                    </Link>
                  </div>
                </article>
                </StaggerCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recurring Plan Savings & Terms */}
      <section className="border-t border-[#1B4332]/10 bg-[#F1F5F2] py-16 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Recurring Plan Tiers */}
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Everyday Plan Discounts</span>
              </p>
              <h2
                style={HEADING_FONT}
                className="mt-2 text-2xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-3xl"
              >
                Save Automatically on Recurring Visits
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {recurringPlans.map((plan, index) => (
                  <StaggerCard key={plan.id} index={index}>
                  <Link
                    href={`/book?frequency=${plan.id}`}
                    className={`group block h-full rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-5 transition-all hover:border-[#40916C] hover:shadow-md dark:border-[#52B788]/20 dark:bg-[#13221A] dark:hover:border-[#52B788] ${FOCUS_RING}`}
                  >
                    <span className="inline-block rounded-full bg-[#D97706]/15 px-2.5 py-0.5 text-xs font-bold text-[#D97706]">
                      {plan.savingsBadge}
                    </span>
                    <h3
                      style={HEADING_FONT}
                      className="mt-3 text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      {plan.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                      {plan.description}
                    </p>
                  </Link>
                  </StaggerCard>
                ))}
              </div>
            </div>

            {/* Terms & Eligibility Card */}
            <div className="rounded-3xl border border-[#1B4332]/10 bg-[#FAF9F6] p-7 dark:border-[#52B788]/20 dark:bg-[#13221A] lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF9F6] dark:bg-[#40916C]">
                  <Sprout className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3
                  style={HEADING_FONT}
                  className="text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                >
                  Offer Terms &amp; Eligibility
                </h3>
              </div>

              <ul className="mt-5 space-y-3">
                {GENERAL_TERMS.map((term) => (
                  <li key={term} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#40916C] dark:text-[#52B788]"
                      aria-hidden="true"
                    />
                    <span className="text-[#1E293B]/80 dark:text-[#C5D6CB]">
                      {term}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#1B4332]/10 pt-5 dark:border-[#52B788]/20">
                <Link
                  href="/quote"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-5 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
                >
                  <span>Start Your Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
