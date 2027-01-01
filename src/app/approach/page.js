import Link from "next/link";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Filter,
  HelpCircle,
  Leaf,
  PawPrint,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";
import ApproachFaqAccordion from "@/components/ApproachFaqAccordion";
import EcoVisualFrame from "@/components/EcoVisualFrame";
import { FadeIn, HeroMount, StaggerCard } from "@/components/MotionStagger";
import { BUSINESS_INFO, ECO_PILLARS } from "@/data/cleaningData";

export const metadata = {
  title: "Our Eco Approach",
  description:
    "Discover GreenSprout Eco Cleaning's plant-powered formulas, HEPA filtration standards, and pet- and kid-safe cleaning protocols in Minneapolis, MN.",
};

const PILLAR_ICONS = {
  "plant-powered": Leaf,
  "hepa-microfiber": Filter,
  "pet-kid-safe": PawPrint,
};

const SAFE_STANDARDS = [
  "EPA Safer Choice–aligned, 100% biodegradable plant surfactants",
  "Food-safe citric & botanical mineral cleaners for kitchens and baths",
  "Sealed true-HEPA vacuums capturing 99.97% of fine dust & pollen",
  "Color-coded microfiber cloths separating kitchen, bath, and living zones",
  "Fragrance-free defaults with optional pure steam or light essential oil",
];

const EXCLUDED_CHEMICALS = [
  "Chlorine bleach, ammonia, and harsh corrosive acids",
  "Synthetic fragrances, masking perfumes, and phthalates",
  "Quaternary ammonium compounds (quats) and triclosan",
  "Petroleum distillates, 2-butoxyethanol, and volatile solvents",
  "Pressurized aerosol sprays or abrasive scratching powders",
];

const VISIT_STEPS = [
  {
    step: "01",
    title: "Arrival & Walkthrough",
    description:
      "Your vetted GreenSprout team arrives on schedule, reviews your priority rooms, notes pet or nursery considerations, and confirms any special instructions.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Zone-Separated Prep",
    description:
      "We unpack fresh, laundered color-coded microfiber cloths and plant-powered solutions—keeping bathroom tools strictly separate from kitchen and nursery surfaces.",
    icon: Droplets,
  },
  {
    step: "03",
    title: "HEPA & Botanical Clean",
    description:
      "Rooms are dusted top-to-bottom, scrubbed with non-toxic formulas, and finished with sealed true-HEPA vacuuming and damp microfiber floor care.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Quality Check & Sparkle Promise",
    description:
      "We run a final room-by-room check before locking up. If anything feels missed, let us know within 24 hours and we will gladly make it right.",
    icon: ShieldCheck,
  },
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

export default function ApproachPage() {
  return (
    <div className="flex-1 bg-[#FAF9F6] text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
      {/* Page Hero */}
      <section className="border-b border-[#1B4332]/10 bg-[#F1F5F2] py-14 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <HeroMount className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#40916C]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#52B788]">
              <Sprout className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]" aria-hidden="true" />
              <span>Our Eco Standards</span>
            </p>

            <h1
              style={HEADING_FONT}
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-5xl"
            >
              A Deep Clean Without Harsh Chemical Compromise
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-lg">
              In {BUSINESS_INFO.city}, indoor air quality matters year-round—from
              winter windows sealed tight to spring pollen seasons. Our
              science-backed eco protocols protect your family, pets, and
              finishes on every visit.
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
                href="/contact"
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/60 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Ask About Our Products</span>
              </Link>
            </div>
          </HeroMount>

          <HeroMount delay={0.08} className="space-y-2.5 lg:col-span-5">
            <EcoVisualFrame
              src="https://images.pexels.com/photos/4440527/pexels-photo-4440527.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop"
              alt="Folded color-coded reusable microfiber cleaning cloths and sponge prepared on a clean marble surface"
              ratio="wide"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <p className="text-xs font-medium text-[#1B4332]/80 dark:text-[#C5D6CB]">
              Color-coded cloths &amp; eco supplies for every Minneapolis visit.
            </p>
          </HeroMount>
        </div>
      </section>

      {/* Core Eco Pillars */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Three Core Pillars</span>
            </p>
            <h2
              style={HEADING_FONT}
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
            >
              How GreenSprout Raises the Bar
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ECO_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.id] || Sprout;
              return (
                <StaggerCard key={pillar.id} index={index}>
                <article
                  className="h-full rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2] p-7 shadow-sm transition-all duration-200 hover:border-[#40916C]/50 hover:shadow-md dark:border-[#52B788]/20 dark:bg-[#16261D] dark:hover:border-[#52B788]/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FAF9F6] dark:bg-[#40916C]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                    {pillar.highlight}
                  </p>
                  <h3
                    style={HEADING_FONT}
                    className="mt-1.5 text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                    {pillar.description}
                  </p>
                </article>
                </StaggerCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ingredient & Safety Standards */}
      <section className="border-y border-[#1B4332]/10 bg-[#F1F5F2] py-16 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ingredient Transparency</span>
            </p>
            <h2
              style={HEADING_FONT}
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
            >
              Ingredient &amp; Safety Standards
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
              Every solution in our caddy is vetted for biodegradability, low
              VOCs, and safety around children, pets, and sensitive skin.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* Approved Standards */}
            <div className="rounded-3xl border border-[#40916C]/30 bg-[#FAF9F6] p-7 shadow-sm dark:border-[#52B788]/30 dark:bg-[#13221A] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#40916C]/15 text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                  <CheckCircle2 className="h-5 w-5 text-[#40916C] dark:text-[#52B788]" aria-hidden="true" />
                </span>
                <h3
                  style={HEADING_FONT}
                  className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                >
                  What Goes Into Our Caddy
                </h3>
              </div>

              <ul className="mt-6 space-y-3.5">
                {SAFE_STANDARDS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#40916C] dark:text-[#52B788]"
                      aria-hidden="true"
                    />
                    <span className="text-[#1E293B]/85 dark:text-[#D3E2D8]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Excluded Chemicals */}
            <div className="rounded-3xl border border-[#D97706]/30 bg-[#FAF9F6] p-7 shadow-sm dark:border-[#D97706]/40 dark:bg-[#13221A] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#D97706]">
                  <Ban className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3
                  style={HEADING_FONT}
                  className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                >
                  What We Never Bring Inside
                </h3>
              </div>

              <ul className="mt-6 space-y-3.5">
                {EXCLUDED_CHEMICALS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Ban
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
                      aria-hidden="true"
                    />
                    <span className="text-[#1E293B]/85 dark:text-[#D3E2D8]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How a Visit Works */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Visit Workflow</span>
            </p>
            <h2
              style={HEADING_FONT}
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
            >
              How a GreenSprout Visit Works
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
              Consistent, respectful care from the moment our team arrives to
              our final inspection.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VISIT_STEPS.map(({ step, title, description, icon: Icon }, index) => (
              <StaggerCard key={step} index={index}>
              <div
                className="flex h-full flex-col rounded-2xl border border-[#1B4332]/10 bg-[#F1F5F2] p-6 transition-all duration-200 hover:border-[#40916C]/50 hover:shadow-md dark:border-[#52B788]/20 dark:bg-[#16261D] dark:hover:border-[#52B788]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF9F6] dark:bg-[#40916C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    style={HEADING_FONT}
                    className="text-2xl font-extrabold text-[#40916C]/50 dark:text-[#52B788]/50"
                  >
                    {step}
                  </span>
                </div>

                <h3
                  style={HEADING_FONT}
                  className="mt-5 text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                >
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                  {description}
                </p>
              </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Eco Standards & Protocols Accordion */}
      <section className="border-t border-[#1B4332]/10 bg-[#F1F5F2] py-16 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Eco Standards &amp; FAQs</span>
            </p>
            <h2
              style={HEADING_FONT}
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
            >
              Room-by-Room Protocols &amp; Safety Details
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
              Expand any standard below to inspect how we protect indoor air,
              stone &amp; wood surfaces, children, and pets.
            </p>
          </div>

          <FadeIn className="mt-10">
            <ApproachFaqAccordion />
          </FadeIn>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#1B4332] px-6 py-10 text-center text-[#FAF9F6] shadow-md dark:border dark:border-[#52B788]/25 dark:bg-[#162C21] sm:px-12">
            <h2
              style={HEADING_FONT}
              className="text-2xl font-bold tracking-tight text-[#FAF9F6] sm:text-3xl"
            >
              Have Specific Allergies or Surface Questions?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF9F6]/85 sm:text-base">
              Reach out to {BUSINESS_INFO.contactPerson} and our Minneapolis
              team for full ingredient sheets, custom scent-free preferences, or
              a tailored quote.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] px-7 py-3 text-sm font-semibold text-[#FAF9F6] transition-opacity hover:opacity-90 sm:w-auto"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FAF9F6]/30 px-7 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] sm:w-auto"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
