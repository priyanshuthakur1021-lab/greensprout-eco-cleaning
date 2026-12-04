export const BUSINESS_INFO = {
  name: "GreenSprout Eco Cleaning",
  city: "Minneapolis, MN",
  address: "1300 Lake Street, Minneapolis, MN 55401",
  phone: "(612) 555-0108",
  email: "hello@greensproutcleaning.com",
  contactPerson: "Charlotte Bailey",
  hours: "Mon–Sat: 7:30 AM – 6:30 PM",
  serviceArea: "Minneapolis, North Loop, Linden Hills, Edina & Twin Cities Metro",
};

export const SERVICES = [
  {
    id: "standard-eco-home",
    slug: "standard-eco-home-cleaning",
    title: "Standard Eco Home Cleaning",
    category: "Residential",
    shortDescription:
      "Consistent, plant-powered upkeep for kitchens, baths, bedrooms, and living areas—leaving your home fresh without harsh chemical residue.",
    startingPrice: 145,
    duration: "2.5–3.5 hrs",
    highlights: [
      "HEPA vacuuming & damp microfiber mopping of all floors",
      "Non-toxic sanitizing of kitchen counters, sinks & appliance exteriors",
      "Botanical bathroom scrub for tubs, tile, glass & fixtures",
      "High-touch surface dusting & tidy bed-making",
    ],
  },
  {
    id: "deep-green-reset",
    slug: "deep-green-reset-cleaning",
    title: "Deep Green Reset Cleaning",
    category: "Residential",
    shortDescription:
      "A top-to-bottom seasonal refresh targeting built-up grime, baseboards, vents, and detailed corners using biodegradable formulas.",
    startingPrice: 245,
    duration: "4–6 hrs",
    highlights: [
      "Hand-wiped baseboards, window sills, doors & trim",
      "Detailed degreasing of range hood, backsplash & cabinet fronts",
      "Deep descaling of shower glass, grout lines & chrome fixtures",
      "Under-furniture HEPA extraction & ceiling fan dusting",
    ],
  },
  {
    id: "move-in-move-out",
    slug: "move-in-move-out-eco-clean",
    title: "Move-In / Move-Out Eco Clean",
    category: "Residential",
    shortDescription:
      "Thorough empty-home preparation designed for renters, homeowners, and realtors wanting a spotless, allergen-free handover.",
    startingPrice: 295,
    duration: "4.5–6.5 hrs",
    highlights: [
      "Inside & outside wipe-down of all empty cabinets & drawers",
      "Interior refrigerator & oven eco-degreasing treatment",
      "Closet shelving, laundry alcove & light fixture detailing",
      "Full-home HEPA floor & baseboard restoration",
    ],
  },
  {
    id: "commercial-office-care",
    slug: "commercial-office-eco-care",
    title: "Commercial & Office Eco Care",
    category: "Commercial",
    shortDescription:
      "Reliable, low-VOC cleaning for studios, medical offices, and workspaces in Minneapolis that value healthier indoor air.",
    startingPrice: 185,
    duration: "Flexible after-hours",
    highlights: [
      "Fragrance-free sanitization of desks, conference rooms & reception",
      "Breakroom & kitchenette surface care with food-safe cleaners",
      "Restroom disinfection & eco-friendly paper/soap restocking",
      "Quiet HEPA floor care tailored to hardwood, tile & carpet",
    ],
  },
];

export const FREQUENCIES = [
  {
    id: "one-time",
    label: "One-Time",
    savingsBadge: "Standard rate",
    discountPercent: 0,
    description:
      "Ideal for seasonal resets, hosting guests, or trying GreenSprout with zero commitment.",
  },
  {
    id: "weekly",
    label: "Weekly",
    savingsBadge: "Save 20%",
    discountPercent: 20,
    description:
      "Our highest savings for busy households and active offices that stay effortlessly fresh.",
  },
  {
    id: "bi-weekly",
    label: "Bi-Weekly",
    savingsBadge: "Save 15%",
    discountPercent: 15,
    popular: true,
    description:
      "Our most popular Twin Cities plan—keeps allergens, dust, and buildup away every two weeks.",
  },
  {
    id: "monthly",
    label: "Monthly",
    savingsBadge: "Save 10%",
    discountPercent: 10,
    description:
      "A dependable monthly deep touch-up to complement your everyday tidying routine.",
  },
];

export const ECO_PILLARS = [
  {
    id: "plant-powered",
    title: "Plant-Powered & Non-Toxic Formulas",
    description:
      "Every cleaner in our caddy is 100% biodegradable, EPA Safer Choice–aligned, and free of chlorine bleach, ammonia, phthalates, and synthetic fragrances.",
    highlight: "Zero harsh fumes or VOCs",
  },
  {
    id: "hepa-microfiber",
    title: "HEPA Filtration & Microfiber Systems",
    description:
      "We pair sealed true-HEPA vacuums with color-coded microfiber cloths to trap 99.97% of fine dust, pollen, and pet dander without cross-contamination.",
    highlight: "Cleaner indoor air quality",
  },
  {
    id: "pet-kid-safe",
    title: "Pet- & Kid-Safe Protocols",
    description:
      "From nursery floors to curious paws, our technicians follow strict rinse-free, food-safe surface protocols so your family can enjoy every room immediately.",
    highlight: "Safe on paws & little hands",
  },
];

export const OFFERS = [
  {
    id: "first-time-deep-clean",
    title: "First-Time Deep Green Clean",
    discount: "$35 Off",
    code: "SPROUT35",
    description:
      "New residential clients in Minneapolis receive $35 off their first Deep Green Reset Cleaning.",
    validLabel: "New clients • Residential",
  },
  {
    id: "biweekly-recurring",
    title: "Recurring Bi-Weekly Plan",
    discount: "15% Off",
    code: "BIWEEKLY15",
    description:
      "Lock in 15% savings on every visit when you start a recurring bi-weekly eco cleaning schedule.",
    validLabel: "Ongoing plan savings",
  },
  {
    id: "move-in-out-bundle",
    title: "Move-In / Move-Out Appliance Bundle",
    discount: "$50 Off",
    code: "FRESHMOVE",
    description:
      "Save $50 when pairing inside-oven and inside-refrigerator eco detailing with any Move-In / Move-Out clean.",
    validLabel: "Limited seasonal bundle",
  },
];

export const TESTIMONIALS = [
  {
    id: "north-loop-review",
    clientName: "Hannah Lindqvist",
    neighborhood: "North Loop",
    serviceUsed: "Standard Eco Home Cleaning",
    rating: 5,
    quote:
      "Our loft has never smelled cleaner—without that chemical headache other services leave behind. Charlotte’s team is punctual, meticulous, and genuinely thoughtful around our golden retriever.",
  },
  {
    id: "linden-hills-review",
    clientName: "Marcus & Priya Patel",
    neighborhood: "Linden Hills",
    serviceUsed: "Deep Green Reset Cleaning",
    rating: 5,
    quote:
      "With two toddlers at home, finding a truly non-toxic service mattered most to us. They transformed our kitchen tile, woodwork, and baths in one afternoon. We signed up for bi-weekly visits right away.",
  },
  {
    id: "edina-review",
    clientName: "David Halvorsen",
    neighborhood: "Edina",
    serviceUsed: "Commercial & Office Eco Care",
    rating: 5,
    quote:
      "GreenSprout keeps our dental and wellness studio spotless week after week. Patients frequently notice how fresh and calm the space feels, and communication with their team is effortless.",
  },
];
