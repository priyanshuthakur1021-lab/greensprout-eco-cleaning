"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bath,
  Building2,
  Check,
  Leaf,
  Sofa,
  Utensils,
} from "lucide-react";
import EcoVisualFrame from "@/components/EcoVisualFrame";

const ROOM_TABS = [
  {
    id: "kitchen",
    label: "Kitchen",
    icon: Utensils,
    serviceId: "standard-eco-home",
    heading: "Food-Safe Kitchen Detailing",
    summary:
      "Grease, crumbs, and sticky handles lifted cleanly with plant-derived degreasers—zero bleach fumes near meals.",
    formulaNote: "Green color-coded microfiber + neutral plant degreaser",
    image:
      "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Spotless modern kitchen cleaned with food-safe plant-powered products",
    tasks: [
      "Sanitize countertops, backsplash, sink basin & chrome faucet",
      "Degrease stovetop grates, range hood exterior & microwave interior",
      "Wipe cabinet fronts, drawer pulls & stainless appliance exteriors",
      "Empty recycling & compost bins and wipe outer rims",
      "HEPA vacuum & damp microfiber mop kitchen flooring",
    ],
  },
  {
    id: "bathrooms",
    label: "Bathrooms",
    icon: Bath,
    serviceId: "deep-green-reset",
    heading: "Botanical Bath & Tile Care",
    summary:
      "Soap scum and hard-water spots gently dissolved with citric mineral cleansers that keep glass and grout sparkling.",
    formulaNote: "Dedicated amber-zone cloths + citric botanical descaler",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Clean sunlit modern bathroom with sparkling glass and natural stone finishes",
    tasks: [
      "Scrub and descale shower walls, glass doors, tubs & tile grout",
      "Disinfect toilets inside/out including base, hinges & handle",
      "Polish mirrors, vanity counters, basins & brass/chrome fixtures",
      "Dust exhaust vents, light sconces, baseboards & towel bars",
      "Sanitize and damp-mop tile floors with low-residue rinse",
    ],
  },
  {
    id: "living",
    label: "Living Areas",
    icon: Sofa,
    serviceId: "standard-eco-home",
    heading: "Allergen-Reduced Living Spaces",
    summary:
      "Crisp, calm living rooms and bedrooms freed from settled dust, pollen, and pet dander without synthetic sprays.",
    formulaNote: "True-HEPA sealed vacuum + unscented ivory dusting cloths",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Sunlit clean living room with indoor plants and warm hardwood floors",
    tasks: [
      "High-to-low dusting of ceiling fans, shelves, frames & ledges",
      "HEPA extraction of sofas, cushions, rugs & pet lounge areas",
      "Hand-wipe window sills, door frames, switches & railings",
      "Polish glass coffee tables and straighten pillows & throws",
      "Gentle damp mop safe for sealed hardwood and LVP flooring",
    ],
  },
  {
    id: "office",
    label: "Office",
    icon: Building2,
    serviceId: "commercial-office-care",
    heading: "Low-VOC Workspace & Studio Care",
    summary:
      "Fragrance-free sanitization tailored for Minneapolis offices, clinics, and studios that prioritize healthy indoor air.",
    formulaNote: "Fragrance-free botanical sanitizers + quiet HEPA floor care",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern bright office workspace maintained with low-VOC eco cleaning",
    tasks: [
      "Wipe desks, conference tables, reception counters & armrests",
      "Sanitize shared touchpoints, door handles & breakroom appliances",
      "Clean glass partition panels, monitors & entry doors streak-free",
      "Restroom disinfection and eco soap/paper supply restocking",
      "After-hours quiet HEPA vacuuming and hard-floor mopping",
    ],
  },
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

export default function RoomChecklistTabs() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTabId, setActiveTabId] = useState(ROOM_TABS[0].id);

  const activeRoom =
    ROOM_TABS.find((tab) => tab.id === activeTabId) || ROOM_TABS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
          <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Interactive Room-by-Room Checklist</span>
        </p>
        <h2
          style={HEADING_FONT}
          className="mt-2.5 text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
        >
          See What We Clean in Every Space
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
          Switch between rooms to preview our color-coded microfiber zones and
          plant-powered detailing tasks before you book.
        </p>
      </div>

      {/* Interactive Tabs with sliding layoutId pill */}
      <div className="mt-8 flex justify-center">
        <div
          role="tablist"
          aria-label="Room-by-room cleaning checklists"
          className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-1.5 shadow-xs dark:border-[#52B788]/20 dark:bg-[#0F1A14]"
        >
          {ROOM_TABS.map(({ id, label, icon: Icon }) => {
            const isActive = id === activeTabId;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`room-tab-${id}`}
                aria-selected={isActive}
                aria-controls={`room-panel-${id}`}
                onClick={() => setActiveTabId(id)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] ${
                  isActive
                    ? "text-[#FAF9F6] dark:text-[#0F1A14]"
                    : "text-[#1B4332]/80 hover:text-[#1B4332] dark:text-[#C5D6CB] dark:hover:text-[#E8F3EC]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="home-room-tab-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl bg-[#1B4332] shadow-sm dark:bg-[#52B788]"
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Active Panel */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoom.id}
            role="tabpanel"
            id={`room-panel-${activeRoom.id}`}
            aria-labelledby={`room-tab-${activeRoom.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-8 rounded-3xl border border-[#1B4332]/10 bg-[#FAF9F6] p-6 shadow-sm dark:border-[#52B788]/20 dark:bg-[#13221A] sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#40916C]/15 px-3 py-1 text-xs font-semibold text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeRoom.formulaNote}</span>
              </span>

              <h3
                style={HEADING_FONT}
                className="mt-4 text-2xl font-bold text-[#1B4332] dark:text-[#E8F3EC] sm:text-3xl"
              >
                {activeRoom.heading}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-base">
                {activeRoom.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeRoom.tasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-start gap-2.5 text-sm text-[#1E293B]/85 dark:text-[#D3E2D8]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#40916C]/15 text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/quote?service=${activeRoom.serviceId}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788]"
                >
                  <span>Estimate This Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/book?service=${activeRoom.serviceId}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-5 py-2.5 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#F1F5F2] dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#16261D]"
                >
                  <span>Book {activeRoom.label} Clean</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EcoVisualFrame
                src={activeRoom.image}
                alt={activeRoom.imageAlt}
                ratio="card"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
