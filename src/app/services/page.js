"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  Clock,
  Home,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sprout,
} from "lucide-react";
import EcoVisualFrame from "@/components/EcoVisualFrame";
import { HeroMount, StaggerCard } from "@/components/MotionStagger";
import { BUSINESS_INFO, FREQUENCIES, SERVICES } from "@/data/cleaningData";

const CATEGORIES = ["All", "Residential", "Commercial"];

const CATEGORY_VISUALS = {
  Residential: {
    src: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80",
    alt: "Bright residential kitchen and living space cleaned with plant-powered products",
    label: "Residential Homes",
    icon: Home,
  },
  Commercial: {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern commercial office and studio workspace maintained with low-VOC eco care",
    label: "Commercial Offices",
    icon: Building2,
  },
};

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

function ServicesContent() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(() =>
    CATEGORIES.includes(initialCategoryParam) ? initialCategoryParam : "All"
  );

  const filteredServices =
    selectedCategory === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  const categoryCounts = {
    All: SERVICES.length,
    Residential: SERVICES.filter((s) => s.category === "Residential").length,
    Commercial: SERVICES.filter((s) => s.category === "Commercial").length,
  };

  const activeVisual = CATEGORY_VISUALS[selectedCategory] || null;
  const VisualIcon = activeVisual?.icon || null;

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex-1 bg-[#FAF9F6] text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
      {/* Page Hero */}
      <section className="border-b border-[#1B4332]/10 bg-[#F1F5F2] py-14 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <HeroMount className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#40916C]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#52B788]">
              <Sprout
                className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                aria-hidden="true"
              />
              <span>Eco Cleaning Services</span>
            </p>

            <h1
              style={HEADING_FONT}
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-5xl"
            >
              Non-Toxic Cleaning Tailored to Your Space
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-lg">
              From weekly Minneapolis home upkeep to after-hours commercial
              office care, every GreenSprout visit uses plant-powered formulas,
              HEPA filtration, and detailed checklists.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/quote"
                className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/book"
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/60 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book a Cleaning</span>
              </Link>
            </div>
          </HeroMount>

          <HeroMount delay={0.08} className="space-y-2.5 lg:col-span-5">
            <EcoVisualFrame
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80"
              alt="Sunlit modern Minneapolis home interior with natural light, indoor plants, and clean living spaces"
              ratio="wide"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <p className="text-xs font-medium text-[#1B4332]/80 dark:text-[#C5D6CB]">
              Non-toxic, plant-powered eco care for {BUSINESS_INFO.city} homes
              and workspaces.
            </p>
          </HeroMount>
        </div>
      </section>

      {/* Services Showcase + Category Filter */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#1B4332]/10 pb-8 dark:border-[#52B788]/20 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Service Menu</span>
              </p>
              <h2
                style={HEADING_FONT}
                className="mt-2 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC]"
              >
                Choose the Right Eco Clean
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#1B4332]/10 bg-[#F1F5F2] p-1.5 dark:border-[#52B788]/20 dark:bg-[#16261D]"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                      isSelected
                        ? "text-[#FAF9F6] dark:text-[#0F1A14]"
                        : "text-[#1B4332]/80 hover:text-[#1B4332] dark:text-[#C5D6CB] dark:hover:text-[#E8F3EC]"
                    } ${FOCUS_RING}`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="services-category-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-[#1B4332] shadow-sm dark:bg-[#52B788]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 text-[11px] ${
                        isSelected
                          ? "bg-[#40916C] text-[#FAF9F6] dark:bg-[#0F1A14] dark:text-[#E8F3EC]"
                          : "bg-[#1B4332]/10 text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#E8F3EC]"
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Service Cards */}
          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {filteredServices.map((service, index) => {
              const CategoryIcon =
                service.category === "Commercial" ? Building2 : Home;

              return (
                <StaggerCard key={service.id} index={index}>
                <article
                  className="flex h-full flex-col justify-between rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 shadow-sm transition-all duration-200 hover:border-[#40916C]/50 hover:shadow-md dark:border-[#52B788]/20 dark:bg-[#16261D] dark:hover:border-[#52B788]/60 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#40916C]/15 px-3 py-1 text-xs font-semibold text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                        <CategoryIcon
                          className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                          aria-hidden="true"
                        />
                        <span>{service.category}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1B4332]/10 bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#1E293B]/75 dark:border-[#52B788]/20 dark:bg-[#13221A] dark:text-[#C5D6CB]">
                        <Clock
                          className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                          aria-hidden="true"
                        />
                        <span>Est. {service.duration}</span>
                      </span>
                    </div>

                    <h3
                      style={HEADING_FONT}
                      className="mt-5 text-2xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-base">
                      {service.shortDescription}
                    </p>

                    <div className="mt-6 rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-5 dark:border-[#52B788]/20 dark:bg-[#13221A]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                        Included Checklist Highlights
                      </p>
                      <ul className="mt-3.5 space-y-2.5">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#1E293B]/85 dark:text-[#D3E2D8]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#40916C]/15 text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-[#1B4332]/10 pt-5 dark:border-[#52B788]/20 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="block text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                        Starting Price
                      </span>
                      <span
                        style={HEADING_FONT}
                        className="text-2xl font-extrabold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        ${service.startingPrice}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/quote?service=${service.id}`}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[#40916C] bg-[#FAF9F6] px-4 py-2.5 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#F1F5F2] dark:border-[#52B788]/60 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
                      >
                        <span>Request Quote</span>
                      </Link>
                      <Link
                        href={`/book?service=${service.id}`}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
                      >
                        <span>Book Service</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
                </StaggerCard>
              );
            })}

            {activeVisual && VisualIcon && (
              <aside className="flex h-full flex-col justify-between rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 shadow-sm dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                <EcoVisualFrame
                  src={activeVisual.src}
                  alt={activeVisual.alt}
                  ratio="card"
                  className="w-full flex-1 min-h-[240px] aspect-auto"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="mt-6 border-t border-[#1B4332]/10 pt-5 dark:border-[#52B788]/20">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                    <VisualIcon
                      className="h-4 w-4 text-[#40916C] dark:text-[#52B788]"
                      aria-hidden="true"
                    />
                    <span>{activeVisual.label}</span>
                  </p>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Frequencies Comparison Cards */}
      <section className="border-y border-[#1B4332]/10 bg-[#F1F5F2] py-16 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cleaning Frequency Comparison</span>
            </p>
            <h2
              style={HEADING_FONT}
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
            >
              Flexible Plans That Reward Routine Care
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
              Lock in recurring savings with zero lock-in contracts. Reschedule,
              skip, or adjust your cadence anytime.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FREQUENCIES.map((plan, index) => (
              <StaggerCard key={plan.id} index={index}>
              <div
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all hover:border-[#40916C] hover:shadow-md ${
                  plan.popular
                    ? "border-[#40916C] bg-[#FAF9F6] shadow-md dark:border-[#52B788] dark:bg-[#13221A]"
                    : "border-[#1B4332]/10 bg-[#FAF9F6] shadow-sm dark:border-[#52B788]/20 dark:bg-[#13221A]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      style={HEADING_FONT}
                      className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      {plan.label}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        plan.discountPercent > 0
                          ? "bg-[#D97706]/15 text-[#D97706]"
                          : "bg-[#1B4332]/10 text-[#1B4332] dark:bg-[#52B788]/15 dark:text-[#C5D6CB]"
                      }`}
                    >
                      {plan.savingsBadge}
                    </span>
                  </div>

                  {plan.popular && (
                    <p className="mt-2 inline-block rounded-full bg-[#40916C]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                      Most Popular in {BUSINESS_INFO.city}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1B4332]/10 pt-4 dark:border-[#52B788]/20">
                  <Link
                    href={`/book?frequency=${plan.id}`}
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                      plan.popular
                        ? "bg-[#1B4332] text-[#FAF9F6] hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788]"
                        : "border border-[#40916C] text-[#1B4332] hover:bg-[#F1F5F2] dark:border-[#52B788]/60 dark:text-[#E8F3EC] dark:hover:bg-[#16261D]"
                    } ${FOCUS_RING}`}
                  >
                    <span>Select {plan.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#1B4332] p-8 text-center text-[#FAF9F6] shadow-md dark:border dark:border-[#52B788]/25 dark:bg-[#162C21] sm:p-10 lg:flex-row lg:text-left">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/80">
                <ShieldCheck
                  className="h-4 w-4 text-[#40916C] dark:text-[#52B788]"
                  aria-hidden="true"
                />
                <span>24-Hour Sparkle Guarantee</span>
              </span>
              <h2
                style={HEADING_FONT}
                className="mt-2 text-2xl font-bold tracking-tight text-[#FAF9F6] sm:text-3xl"
              >
                Need a Custom Estimate for Your Home or Office?
              </h2>
              <p className="mt-2 text-sm text-[#FAF9F6]/80">
                Tell us your square footage, priorities, and preferred schedule
                to get transparent pricing within minutes.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-opacity hover:opacity-90"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF9F6]/30 px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C]"
              >
                <span>Book a Cleaning</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
    </MotionConfig>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 bg-[#FAF9F6] px-4 py-20 text-center text-sm text-[#1B4332] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
          Loading eco cleaning services...
        </div>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
