"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Calculator,
  CalendarCheck,
  Check,
  CheckCircle2,
  Home,
  Phone,
  RotateCcw,
  Sparkles,
  Sprout,
  Tag,
} from "lucide-react";
import {
  BUSINESS_INFO,
  FREQUENCIES,
  OFFERS,
  SERVICES,
} from "@/data/cleaningData";

const SIZE_TIERS = [
  {
    id: "compact",
    label: "Studio / 1-Bed",
    detail: "Up to 900 sq ft",
    multiplier: 1.0,
  },
  {
    id: "medium",
    label: "2–3 Bed Home",
    detail: "900–1,800 sq ft",
    multiplier: 1.25,
  },
  {
    id: "large",
    label: "3–4 Bed Home",
    detail: "1,800–2,800 sq ft",
    multiplier: 1.55,
  },
  {
    id: "estate",
    label: "Large / Commercial",
    detail: "2,800+ sq ft",
    multiplier: 1.9,
  },
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] placeholder:text-[#1E293B]/45 focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/30 dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:placeholder:text-[#9DB5A6] dark:focus:border-[#52B788]";

function calculateEstimate(service, sizeTier, frequency, promoCodeInput) {
  const scaledBase = Math.round(service.startingPrice * sizeTier.multiplier);
  const afterFrequency = Math.round(
    scaledBase * (1 - frequency.discountPercent / 100)
  );
  const frequencySavings = scaledBase - afterFrequency;

  const normalizedCode = promoCodeInput.trim().toUpperCase();
  const matchedOffer = OFFERS.find((o) => o.code === normalizedCode) || null;

  let promoDiscountAmount = 0;
  let promoNote = null;

  if (matchedOffer) {
    if (matchedOffer.code === "SPROUT35") {
      promoDiscountAmount = 35;
      promoNote = "$35 off applied";
    } else if (matchedOffer.code === "FRESHMOVE") {
      promoDiscountAmount = 50;
      promoNote = "$50 bundle discount applied";
    } else if (matchedOffer.code === "BIWEEKLY15") {
      if (frequency.id === "bi-weekly") {
        promoNote = "15% bi-weekly savings active";
      } else {
        promoDiscountAmount = Math.round(afterFrequency * 0.15);
        promoNote = "15% introductory savings applied";
      }
    }
  }

  const finalBase = Math.max(95, afterFrequency - promoDiscountAmount);
  const rangeHigh = Math.ceil((finalBase * 1.15) / 5) * 5;

  return {
    scaledBase,
    frequencySavings,
    matchedOffer,
    promoDiscountAmount,
    promoNote,
    rangeLow: finalBase,
    rangeHigh,
  };
}

let quoteSequence = 482100;

function nextQuoteReference() {
  quoteSequence += 1;
  return `GSQ-${quoteSequence}`;
}

function resolveServiceId(param) {
  if (!param) return SERVICES[0].id;
  const matched = SERVICES.find((s) => s.id === param || s.slug === param);
  return matched ? matched.id : SERVICES[0].id;
}

function resolveFrequencyId(param) {
  if (!param) return FREQUENCIES[2].id;
  const matched = FREQUENCIES.find((f) => f.id === param);
  return matched ? matched.id : FREQUENCIES[2].id;
}

function QuoteEstimator() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const frequencyParam = searchParams.get("frequency");
  const promoParam = searchParams.get("promo");

  const [selectedServiceId, setSelectedServiceId] = useState(() =>
    resolveServiceId(serviceParam)
  );
  const [selectedSizeId, setSelectedSizeId] = useState(SIZE_TIERS[1].id);
  const [selectedFrequencyId, setSelectedFrequencyId] = useState(() =>
    resolveFrequencyId(frequencyParam)
  );
  const [promoCode, setPromoCode] = useState(() =>
    promoParam ? promoParam.trim().toUpperCase() : ""
  );
  const [contact, setContact] = useState({
    fullName: "",
    email: "",
    phone: "",
    neighborhood: "",
    notes: "",
  });
  const [submittedQuote, setSubmittedQuote] = useState(null);

  const selectedService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
  const selectedSize =
    SIZE_TIERS.find((t) => t.id === selectedSizeId) || SIZE_TIERS[0];
  const selectedFrequency =
    FREQUENCIES.find((f) => f.id === selectedFrequencyId) || FREQUENCIES[0];

  const estimate = calculateEstimate(
    selectedService,
    selectedSize,
    selectedFrequency,
    promoCode
  );

  const handleContactChange = (field) => (event) => {
    setContact((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedQuote({
      referenceId: nextQuoteReference(),
      service: selectedService,
      size: selectedSize,
      frequency: selectedFrequency,
      estimate,
      promoCode: promoCode.trim().toUpperCase(),
      contact: { ...contact },
    });
  };

  const handleReset = () => {
    setSubmittedQuote(null);
  };

  const bookForwardQuery = new URLSearchParams({
    service: selectedService.id,
    frequency: selectedFrequency.id,
    ...(promoCode.trim() ? { promo: promoCode.trim().toUpperCase() } : {}),
  }).toString();

  return (
    <div className="flex-1 bg-[#FAF9F6] text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
      {/* Page Header */}
      <section className="border-b border-[#1B4332]/10 bg-[#F1F5F2] py-12 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#40916C]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#52B788]">
              <Calculator
                className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                aria-hidden="true"
              />
              <span>Instant Quote Estimator</span>
            </p>
            <h1
              style={HEADING_FONT}
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-5xl"
            >
              Get Your Custom Minneapolis Eco Cleaning Quote
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-lg">
              Select your service, home or office size, and preferred frequency
              to see an instant estimated range—then send your details for a
              tailored confirmation from our local team.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {submittedQuote ? (
            <div className="mx-auto max-w-3xl rounded-3xl border border-[#40916C]/30 bg-[#F1F5F2] p-7 shadow-sm dark:border-[#52B788]/30 dark:bg-[#16261D] sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FAF9F6] dark:bg-[#40916C]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                    Quote Request Received • {submittedQuote.referenceId}
                  </p>
                  <h2
                    style={HEADING_FONT}
                    className="mt-1 text-2xl font-bold text-[#1B4332] dark:text-[#E8F3EC] sm:text-3xl"
                  >
                    Thank You, {submittedQuote.contact.fullName}!
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                    {BUSINESS_INFO.contactPerson} and our {BUSINESS_INFO.city}{" "}
                    team have received your quote request and will follow up at{" "}
                    <span className="font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                      {submittedQuote.contact.email}
                    </span>{" "}
                    with a finalized checklist and availability.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-6 dark:border-[#52B788]/20 dark:bg-[#13221A] sm:grid-cols-2">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Selected Service
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                    {submittedQuote.service.title}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Space Size
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                    {submittedQuote.size.label} ({submittedQuote.size.detail})
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Frequency Plan
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                    {submittedQuote.frequency.label} (
                    {submittedQuote.frequency.savingsBadge})
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Estimated Range
                  </span>
                  <p
                    style={HEADING_FONT}
                    className="mt-1 text-lg font-extrabold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    ${submittedQuote.estimate.rangeLow} – $
                    {submittedQuote.estimate.rangeHigh}
                  </p>
                </div>
                {submittedQuote.estimate.matchedOffer && (
                  <div className="sm:col-span-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D97706]/15 px-3 py-1 text-xs font-semibold text-[#D97706]">
                      <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        Promo Applied: {submittedQuote.estimate.matchedOffer.code}{" "}
                        ({submittedQuote.estimate.promoNote})
                      </span>
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/book?${bookForwardQuery}`}
                  className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Proceed to Book a Cleaning</span>
                </Link>
                <button
                  type="button"
                  onClick={handleReset}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Adjust Estimate</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Left Column: Estimator Controls & Contact Form */}
              <div className="space-y-8 lg:col-span-8">
                {/* Step 1: Service Selection */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    1. Choose Your Service
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {SERVICES.map((service) => {
                      const isSelected = service.id === selectedServiceId;
                      const CategoryIcon =
                        service.category === "Commercial" ? Building2 : Home;

                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setSelectedServiceId(service.id)}
                          aria-pressed={isSelected}
                          className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                            isSelected
                              ? "border-[#1B4332] bg-[#FAF9F6] ring-2 ring-[#40916C]/30 dark:border-[#52B788] dark:bg-[#13221A] dark:ring-[#52B788]/30"
                              : "border-[#1B4332]/10 bg-[#FAF9F6]/80 hover:border-[#40916C] dark:border-[#52B788]/20 dark:bg-[#0F1A14]/70 dark:hover:border-[#52B788]"
                          } ${FOCUS_RING}`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#40916C] dark:text-[#52B788]">
                                <CategoryIcon
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>{service.category}</span>
                              </span>
                              <span className="text-xs font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                                From ${service.startingPrice}
                              </span>
                            </div>
                            <p
                              style={HEADING_FONT}
                              className="mt-2 text-base font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                            >
                              {service.title}
                            </p>
                          </div>
                          <p className="mt-2 text-xs text-[#1E293B]/70 dark:text-[#C5D6CB]">
                            Est. {service.duration}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Home / Space Size */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    2. Select Home or Space Size
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {SIZE_TIERS.map((tier) => {
                      const isSelected = tier.id === selectedSizeId;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedSizeId(tier.id)}
                          aria-pressed={isSelected}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            isSelected
                              ? "border-[#1B4332] bg-[#FAF9F6] ring-2 ring-[#40916C]/30 dark:border-[#52B788] dark:bg-[#13221A] dark:ring-[#52B788]/30"
                              : "border-[#1B4332]/10 bg-[#FAF9F6]/80 hover:border-[#40916C] dark:border-[#52B788]/20 dark:bg-[#0F1A14]/70 dark:hover:border-[#52B788]"
                          } ${FOCUS_RING}`}
                        >
                          <p
                            style={HEADING_FONT}
                            className="text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                          >
                            {tier.label}
                          </p>
                          <p className="mt-1 text-xs text-[#1E293B]/70 dark:text-[#C5D6CB]">
                            {tier.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Frequency & Promo Code */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    3. Cleaning Frequency &amp; Promo Code
                  </h2>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {FREQUENCIES.map((freq) => {
                      const isSelected = freq.id === selectedFrequencyId;
                      return (
                        <button
                          key={freq.id}
                          type="button"
                          onClick={() => setSelectedFrequencyId(freq.id)}
                          aria-pressed={isSelected}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            isSelected
                              ? "border-[#1B4332] bg-[#FAF9F6] ring-2 ring-[#40916C]/30 dark:border-[#52B788] dark:bg-[#13221A] dark:ring-[#52B788]/30"
                              : "border-[#1B4332]/10 bg-[#FAF9F6]/80 hover:border-[#40916C] dark:border-[#52B788]/20 dark:bg-[#0F1A14]/70 dark:hover:border-[#52B788]"
                          } ${FOCUS_RING}`}
                        >
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              freq.discountPercent > 0
                                ? "bg-[#D97706]/15 text-[#D97706]"
                                : "bg-[#1B4332]/10 text-[#1B4332] dark:bg-[#52B788]/15 dark:text-[#C5D6CB]"
                            }`}
                          >
                            {freq.savingsBadge}
                          </span>
                          <p
                            style={HEADING_FONT}
                            className="mt-2.5 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                          >
                            {freq.label}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Promo Code */}
                  <div className="mt-6 border-t border-[#1B4332]/10 pt-5 dark:border-[#52B788]/20">
                    <label
                      htmlFor="quote-promo-code"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Optional Promo Code
                    </label>
                    <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <input
                        id="quote-promo-code"
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code (e.g. SPROUT35)"
                        className="w-full rounded-xl border border-[#1B4332]/20 bg-[#FAF9F6] px-4 py-2.5 font-mono text-sm uppercase text-[#1E293B] placeholder:font-sans placeholder:normal-case placeholder:text-[#1E293B]/45 focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/30 dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:placeholder:text-[#9DB5A6] sm:max-w-xs"
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        {OFFERS.map((offer) => (
                          <button
                            key={offer.id}
                            type="button"
                            onClick={() => setPromoCode(offer.code)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#40916C]/40 bg-[#FAF9F6] px-3 py-1 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#40916C]/15 dark:border-[#52B788]/40 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#52B788]/20"
                          >
                            <Tag
                              className="h-3 w-3 text-[#D97706]"
                              aria-hidden="true"
                            />
                            <span>{offer.code}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    {promoCode.trim() && (
                      <p
                        className={`mt-2 text-xs font-medium ${
                          estimate.matchedOffer
                            ? "text-[#40916C] dark:text-[#52B788]"
                            : "text-[#D97706]"
                        }`}
                      >
                        {estimate.matchedOffer
                          ? `Applied ${estimate.matchedOffer.title}: ${estimate.promoNote}.`
                          : "Code not recognized—check our Offers page for active Minneapolis codes."}
                      </p>
                    )}
                  </div>
                </div>

                {/* Step 4: Contact Details */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    4. Your Contact Details
                  </h2>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={contact.fullName}
                        onChange={handleContactChange("fullName")}
                        placeholder="Jane Doe"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={contact.email}
                        onChange={handleContactChange("email")}
                        placeholder="you@example.com"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={contact.phone}
                        onChange={handleContactChange("phone")}
                        placeholder="(612) 555-0199"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-neighborhood"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Minneapolis Neighborhood / ZIP
                      </label>
                      <input
                        id="quote-neighborhood"
                        type="text"
                        value={contact.neighborhood}
                        onChange={handleContactChange("neighborhood")}
                        placeholder="e.g. Linden Hills, 55410"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quote-notes"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Priority Rooms, Pets, or Eco Preferences
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={3}
                        value={contact.notes}
                        onChange={handleContactChange("notes")}
                        placeholder="Let us know about pets, unscented preferences, or focus areas..."
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Estimate Summary */}
              <aside className="lg:col-span-4">
                <div className="sticky top-24 rounded-3xl border border-[#1B4332]/15 bg-[#1B4332] p-6 text-[#FAF9F6] shadow-md dark:border-[#52B788]/25 dark:bg-[#162C21] sm:p-7">
                  <div className="flex items-center justify-between border-b border-[#FAF9F6]/15 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                        Live Quote Estimate
                      </p>
                      <h2
                        style={HEADING_FONT}
                        className="mt-1 text-xl font-bold text-[#FAF9F6]"
                      >
                        Estimated Investment
                      </h2>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#40916C] text-[#FAF9F6]">
                      <Sprout className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5 rounded-2xl bg-[#FAF9F6]/10 p-4">
                    <span className="text-xs font-medium text-[#FAF9F6]/75">
                      Estimated Per-Visit Range
                    </span>
                    <p
                      style={HEADING_FONT}
                      className="mt-1 text-3xl font-extrabold text-[#FAF9F6]"
                    >
                      ${estimate.rangeLow} – ${estimate.rangeHigh}
                    </p>
                    <p className="mt-1 text-xs text-[#FAF9F6]/70">
                      Includes plant-powered supplies &amp; HEPA equipment
                    </p>
                  </div>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#FAF9F6]/75">Service</dt>
                      <dd className="text-right font-semibold text-[#FAF9F6]">
                        {selectedService.title}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#FAF9F6]/75">Size Tier</dt>
                      <dd className="font-semibold text-[#FAF9F6]">
                        {selectedSize.label}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#FAF9F6]/75">Base Rate</dt>
                      <dd className="font-semibold text-[#FAF9F6]">
                        ${estimate.scaledBase}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#FAF9F6]/75">
                        {selectedFrequency.label} Plan
                      </dt>
                      <dd className="font-semibold text-[#D97706]">
                        {estimate.frequencySavings > 0
                          ? `-$${estimate.frequencySavings} (${selectedFrequency.savingsBadge})`
                          : "Standard rate"}
                      </dd>
                    </div>
                    {estimate.promoDiscountAmount > 0 && (
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[#FAF9F6]/75">
                          Promo ({estimate.matchedOffer.code})
                        </dt>
                        <dd className="font-semibold text-[#D97706]">
                          -${estimate.promoDiscountAmount}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <ul className="mt-6 space-y-2 border-t border-[#FAF9F6]/15 pt-5 text-xs text-[#FAF9F6]/80">
                    <li className="flex items-center gap-2">
                      <Check
                        className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                        aria-hidden="true"
                      />
                      <span>No obligation—transparent custom confirmation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Sparkles
                        className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                        aria-hidden="true"
                      />
                      <span>100% non-toxic &amp; pet-safe protocols</span>
                    </li>
                  </ul>

                  <button
                    type="submit"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
                  >
                    <span>Request My Custom Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <p className="mt-4 text-center text-xs text-[#FAF9F6]/70">
                    Prefer to talk? Call{" "}
                    <a
                      href="tel:+16125550108"
                      className="inline-flex items-center gap-1 font-semibold text-[#FAF9F6] underline decoration-[#40916C] underline-offset-2"
                    >
                      <Phone className="h-3 w-3" aria-hidden="true" />
                      {BUSINESS_INFO.phone}
                    </a>
                  </p>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default function QuotePage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 bg-[#FAF9F6] px-4 py-20 text-center text-sm text-[#1B4332] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
          Loading quote estimator...
        </div>
      }
    >
      <QuoteEstimator />
    </Suspense>
  );
}
