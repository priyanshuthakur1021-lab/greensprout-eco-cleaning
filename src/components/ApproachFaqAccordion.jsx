"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Leaf } from "lucide-react";

const ACCORDION_ITEMS = [
  {
    id: "ingredient-transparency",
    category: "Ingredient Transparency",
    title: "What plant-derived ingredients are in GreenSprout's formulas?",
    summary:
      "Every cleaner in our Minneapolis caddy uses EPA Safer Choice–aligned surfactants made from coconut, corn, and plant glucosides alongside food-grade citric acid and botanical mineral polishers.",
    checklist: [
      "Zero chlorine bleach, ammonia, phthalates, or quaternary ammonium compounds",
      "Unscented neutral pH stone & hardwood cleansers safe for sealed natural wood and quartz",
      "Full Safety Data Sheets (SDS) available on request from Charlotte Bailey and our team",
    ],
  },
  {
    id: "room-by-room-protocols",
    category: "Room-by-Room Protocols",
    title: "How do color-coded microfiber zones prevent cross-contamination?",
    summary:
      "Our technicians strictly separate freshly laundered cloths by room zone—never carrying bathroom cloths into kitchens, dining spaces, or nurseries.",
    checklist: [
      "Green cloths: Kitchen countertops, stainless appliances, and food-prep surfaces",
      "Blue cloths: Glass, mirrors, interior windows, and chrome fixtures",
      "Amber/Gold cloths: Restroom vanities, tile, tubs, and high-touch bath hardware",
      "Neutral ivory cloths: Living rooms, bedrooms, woodwork, and nursery furniture",
    ],
  },
  {
    id: "air-quality-allergens",
    category: "HEPA & Allergen Care",
    title: "How does your system reduce indoor dust, pollen, and pet dander?",
    summary:
      "Traditional dry dusting pushes allergens back into the air. We combine damp microfiber capture with sealed true-HEPA filtration rated to trap 99.97% of particles down to 0.3 microns.",
    checklist: [
      "Top-to-bottom dusting before floor extraction so settled particles are captured",
      "Multi-surface HEPA tools for upholstery crevices, baseboards, and air return vents",
      "Rinse-free, low-moisture mopping that leaves hardwood and LVP streak-free",
    ],
  },
  {
    id: "pet-kid-readiness",
    category: "Pet- & Kid-Safe Standards",
    title: "Can pets and children use floors and play areas immediately after cleaning?",
    summary:
      "Yes. Because our solutions contain zero volatile solvents, synthetic masking perfumes, or corrosive residues, floors and low surfaces are safe as soon as they dry.",
    checklist: [
      "Fragrance-free default option for sensitive airways, infants, and curious pets",
      "Quiet vacuuming cadence and door-check protocols for indoor cats and dogs",
      "Non-toxic degreasing around high chairs, pet bowls, and nursery changing areas",
    ],
  },
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

export default function ApproachFaqAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState(ACCORDION_ITEMS[0].id);

  const handleToggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-3.5">
      {ACCORDION_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `approach-panel-${item.id}`;
        const buttonId = `approach-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? "border-[#40916C] bg-[#FAF9F6] shadow-sm dark:border-[#52B788]/60 dark:bg-[#13221A]"
                : "border-[#1B4332]/15 bg-[#FAF9F6]/80 hover:border-[#40916C]/60 dark:border-[#52B788]/20 dark:bg-[#0F1A14] dark:hover:border-[#52B788]/50"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14] sm:px-6 sm:py-5"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                    <Leaf className="h-3 w-3" aria-hidden="true" />
                    <span>{item.category}</span>
                  </span>
                  <span
                    style={HEADING_FONT}
                    className="mt-1 block text-base font-bold text-[#1B4332] dark:text-[#E8F3EC] sm:text-lg"
                  >
                    {item.title}
                  </span>
                </div>

                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 ${
                    isOpen
                      ? "rotate-180 border-[#40916C]/40 bg-[#40916C]/15 text-[#1B4332] dark:border-[#52B788]/40 dark:bg-[#52B788]/20 dark:text-[#E8F3EC]"
                      : "border-[#1B4332]/15 bg-[#F1F5F2] text-[#1B4332] dark:border-[#52B788]/25 dark:bg-[#16261D] dark:text-[#C5D6CB]"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#1B4332]/10 px-5 pb-5 pt-4 dark:border-[#52B788]/20 sm:px-6 sm:pb-6">
                    <p className="text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {item.checklist.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#1E293B]/85 dark:text-[#E8F3EC]/90"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#40916C]/15 text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
