"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import EcoVisualFrame from "@/components/EcoVisualFrame";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  Clock,
  Filter,
  HeartHandshake,
  Home,
  Leaf,
  MapPin,
  PawPrint,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Tag,
} from "lucide-react";
import {
  BUSINESS_INFO,
  ECO_PILLARS,
  FREQUENCIES,
  OFFERS,
  SERVICES,
  TESTIMONIALS,
} from "@/data/cleaningData";

const TRUST_BADGES = [
  { label: "Insured & Bonded", icon: ShieldCheck },
  { label: "Pet & Kid Safe", icon: HeartHandshake },
  { label: "100% Plant-Powered", icon: Sprout },
];

const PILLAR_ICONS = {
  "plant-powered": Leaf,
  "hepa-microfiber": Filter,
  "pet-kid-safe": PawPrint,
};

const FADE_UP = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: "easeOut" },
};

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C]">
        <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2
        style={HEADING_FONT}
        className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#1E293B]/80">
          {description}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const featuredOffer = OFFERS[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-1 bg-[#FAF9F6] text-[#1E293B]">
        {/* Hero Section */}
        <section className="border-b border-[#1B4332]/10 bg-[#FAF9F6]">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-start lg:px-8 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#40916C]/30 bg-[#F1F5F2] px-3.5 py-1.5 text-xs font-semibold text-[#1B4332]">
                <MapPin
                  className="h-3.5 w-3.5 text-[#40916C]"
                  aria-hidden="true"
                />
                <span>Trusted Eco Cleaning in {BUSINESS_INFO.city}</span>
              </div>

              <h1
                style={HEADING_FONT}
                className="mt-5 text-4xl font-extrabold tracking-tight text-[#1B4332] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
              >
                Spotless Homes &amp; Workspaces,{" "}
                <span className="text-[#40916C]">Naturally Cleaned.</span>
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#1E293B]/80">
                GreenSprout Eco Cleaning delivers non-toxic, plant-powered
                residential and commercial cleaning across Minneapolis—leaving
                every room crisp, allergen-reduced, and safe for kids and pets.
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-all duration-200 hover:bg-[#40916C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-7 py-3.5 text-sm font-semibold text-[#1B4332] transition-all duration-200 hover:border-[#1B4332] hover:bg-[#F1F5F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Cleaning</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <ul className="mt-9 flex flex-wrap items-center gap-3">
                {TRUST_BADGES.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1B4332]/10 bg-[#F1F5F2] px-3.5 py-2 text-xs font-semibold text-[#1B4332]"
                  >
                    <Icon
                      className="h-4 w-4 text-[#40916C]"
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Hero Visual & Feature Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="space-y-4 lg:col-span-5"
            >
              <EcoVisualFrame
                src="https://images.pexels.com/photos/4740529/pexels-photo-4740529.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Sunlit, plant-filled modern Minneapolis living room cleaned with non-toxic eco products"
                ratio="wide"
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-auto h-[210px] w-full"
              />

              <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2] p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-[#1B4332]/10 pb-3.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#40916C]">
                      Minneapolis Eco Standard
                    </p>
                    <p
                      style={HEADING_FONT}
                      className="mt-0.5 text-lg font-bold text-[#1B4332]"
                    >
                      Every Visit Includes
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF9F6]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {[
                    "EPA Safer Choice–aligned, biodegradable solutions",
                    "Sealed true-HEPA vacuums & color-coded microfiber",
                    "Vetted, background-checked local cleaning pros",
                    "24-hour Sparkle Promise if anything feels missed",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#40916C]/20 text-[#1B4332]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="text-[#1E293B]/90">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] px-4 py-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#1E293B]/70">
                      New Client Seasonal Offer
                    </p>
                    <p className="text-sm font-bold text-[#1B4332]">
                      {featuredOffer.discount} Your First Deep Clean
                    </p>
                  </div>
                  <Link
                    href="/offers"
                    className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-3.5 py-1.5 text-xs font-semibold text-[#FAF9F6] transition-opacity hover:opacity-90"
                  >
                    <span>Claim</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Services Preview */}
        <section className="bg-[#F1F5F2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Our Services"
                title="Tailored Eco Cleaning for Every Space"
                description="Transparent starting rates, detailed room-by-room checklists, and zero synthetic residue—whether you need weekly upkeep or a commercial care plan."
              />
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#1B4332] transition-colors hover:text-[#40916C] md:self-end"
              >
                <span>Explore all services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <motion.div
              {...FADE_UP}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
            >
              {SERVICES.map((service) => {
                const CategoryIcon =
                  service.category === "Commercial" ? Building2 : Home;

                return (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#40916C]/15 px-2.5 py-1 text-xs font-semibold text-[#1B4332]">
                          <CategoryIcon
                            className="h-3.5 w-3.5 text-[#40916C]"
                            aria-hidden="true"
                          />
                          {service.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1E293B]/65">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {service.duration}
                        </span>
                      </div>

                      <h3
                        style={HEADING_FONT}
                        className="mt-4 text-xl font-bold text-[#1B4332]"
                      >
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/80">
                        {service.shortDescription}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#1B4332]/10 pt-4">
                        {service.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B]/85"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#40916C]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#1B4332]/10 pt-4">
                      <div>
                        <span className="block text-[11px] font-medium uppercase tracking-wider text-[#1E293B]/60">
                          Starting at
                        </span>
                        <span
                          style={HEADING_FONT}
                          className="text-xl font-bold text-[#1B4332]"
                        >
                          ${service.startingPrice}
                        </span>
                      </div>

                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 rounded-full bg-[#1B4332] px-4 py-2 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C]"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Flexible Cleaning Plans / Frequencies Strip */}
        <section className="border-y border-[#1B4332]/10 bg-[#FAF9F6] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Flexible Cleaning Plans"
              title="Save More With a Routine Schedule"
              description="Choose a one-time visit or lock in recurring savings with no long-term contracts—pause or adjust anytime."
              centered
            />

            <motion.div
              {...FADE_UP}
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {FREQUENCIES.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl border p-5 transition-colors ${
                    plan.popular
                      ? "border-[#40916C] bg-[#F1F5F2] shadow-sm"
                      : "border-[#1B4332]/10 bg-[#FAF9F6]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      style={HEADING_FONT}
                      className="text-lg font-bold text-[#1B4332]"
                    >
                      {plan.label}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        plan.discountPercent > 0
                          ? "bg-[#D97706]/15 text-[#D97706]"
                          : "bg-[#1B4332]/10 text-[#1B4332]"
                      }`}
                    >
                      {plan.savingsBadge}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]/80">
                    {plan.description}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why GreenSprout (Our Approach Preview) */}
        <section className="bg-[#FAF9F6] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Our Approach"
                title="Why Minneapolis Families Choose GreenSprout"
                description="Clean should never mean breathing harsh fumes. Every tool and solution we bring into your home is chosen for human and environmental health."
              />
              <Link
                href="/approach"
                className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#1B4332] transition-colors hover:text-[#40916C] md:self-end"
              >
                <span>Read our eco standards</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <motion.div
              {...FADE_UP}
              className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
            >
              {ECO_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || Sprout;

                return (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-[#1B4332]/10 bg-[#F1F5F2] p-7"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FAF9F6]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#40916C]">
                      {pillar.highlight}
                    </p>
                    <h3
                      style={HEADING_FONT}
                      className="mt-1.5 text-xl font-bold text-[#1B4332]"
                    >
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#1E293B]/80">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Seasonal Offer Banner + Minneapolis Testimonials */}
        <section className="bg-[#F1F5F2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Seasonal Offer Banner */}
            <motion.div
              {...FADE_UP}
              className="rounded-3xl bg-[#1B4332] p-7 text-[#FAF9F6] shadow-md sm:p-10"
            >
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D97706] px-3 py-1 text-xs font-semibold text-[#FAF9F6]">
                    <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Seasonal Minneapolis Offers</span>
                  </span>
                  <h2
                    style={HEADING_FONT}
                    className="mt-4 text-2xl font-bold tracking-tight text-[#FAF9F6] sm:text-3xl"
                  >
                    Enjoy {featuredOffer.discount} Your First Deep Green Reset
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FAF9F6]/85 sm:text-base">
                    {featuredOffer.description} Use code{" "}
                    <span className="rounded bg-[#40916C]/30 px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#FAF9F6]">
                      {featuredOffer.code}
                    </span>{" "}
                    when requesting your custom quote.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                  <Link
                    href="/offers"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-opacity hover:opacity-90"
                  >
                    <span>View All Offers</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/quote"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF9F6]/30 px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C]"
                  >
                    <span>Apply to Quote</span>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Minneapolis Testimonials */}
            <div className="mt-16">
              <SectionHeading
                eyebrow="Local Reviews"
                title="Loved Across Minneapolis Neighborhoods"
                description="Real feedback from homeowners and local businesses in North Loop, Linden Hills, and Edina."
                centered
              />

              <motion.div
                {...FADE_UP}
                className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
              >
                {TESTIMONIALS.map((review) => (
                  <figure
                    key={review.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-6 shadow-sm"
                  >
                    <div>
                      <div
                        className="flex items-center gap-1 text-[#D97706]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-[#D97706]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <blockquote className="mt-4 text-sm leading-relaxed text-[#1E293B]/85">
                        “{review.quote}”
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 border-t border-[#1B4332]/10 pt-4">
                      <p
                        style={HEADING_FONT}
                        className="text-sm font-bold text-[#1B4332]"
                      >
                        {review.clientName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#40916C] font-medium">
                        {review.neighborhood} • {review.serviceUsed}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final Call-to-Action Section */}
        <section className="bg-[#FAF9F6] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div
              {...FADE_UP}
              className="rounded-3xl border border-[#1B4332]/15 bg-[#F1F5F2] px-6 py-12 text-center shadow-sm sm:px-12"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#40916C]/15 px-3.5 py-1 text-xs font-semibold text-[#1B4332]">
                <Sprout className="h-3.5 w-3.5 text-[#40916C]" aria-hidden="true" />
                <span>Ready for a Healthier Clean?</span>
              </span>

              <h2
                style={HEADING_FONT}
                className="mt-4 text-3xl font-bold tracking-tight text-[#1B4332] sm:text-4xl"
              >
                Request Your Custom Minneapolis Quote Today
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#1E293B]/80">
                Tell us about your home or workspace and receive a transparent,
                no-obligation estimate—or reach {BUSINESS_INFO.contactPerson} and
                our local team directly at{" "}
                <a
                  href="tel:+16125550108"
                  className="font-semibold text-[#1B4332] underline decoration-[#40916C] underline-offset-4 hover:text-[#40916C]"
                >
                  {BUSINESS_INFO.phone}
                </a>
                .
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/quote"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-colors hover:bg-[#40916C] sm:w-auto"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-7 py-3.5 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#FAF9F6]/80 sm:w-auto"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
