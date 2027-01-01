"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  PawPrint,
  Phone,
  RotateCcw,
  Sprout,
  Tag,
} from "lucide-react";
import {
  BUSINESS_INFO,
  FREQUENCIES,
  OFFERS,
  SERVICES,
} from "@/data/cleaningData";

const TIME_WINDOWS = [
  {
    id: "morning",
    label: "Morning Arrival",
    hours: "8:00 AM – 10:00 AM",
  },
  {
    id: "midday",
    label: "Midday Arrival",
    hours: "11:00 AM – 1:00 PM",
  },
  {
    id: "afternoon",
    label: "Afternoon Arrival",
    hours: "2:00 PM – 4:00 PM",
  },
];

const NEIGHBORHOODS = [
  "North Loop",
  "Linden Hills",
  "Edina",
  "Uptown / Lake Harriet",
  "Northeast Minneapolis",
  "St. Louis Park",
  "Other Minneapolis / Twin Cities",
];

const ECO_PREFERENCES = [
  "Pets in home",
  "Unscented / Fragrance-free",
  "Baby / Nursery safe focus",
  "Entry code / Lockbox access",
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] placeholder:text-[#1E293B]/45 focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/30 dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:placeholder:text-[#9DB5A6] dark:focus:border-[#52B788]";

let bookingSequence = 482200;

function nextBookingReference() {
  bookingSequence += 1;
  return `GSB-${bookingSequence}`;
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

function BookingFlow() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const frequencyParam = searchParams.get("frequency");
  const promoParam = searchParams.get("promo");

  const [minDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [selectedServiceId, setSelectedServiceId] = useState(() =>
    resolveServiceId(serviceParam)
  );
  const [selectedFrequencyId, setSelectedFrequencyId] = useState(() =>
    resolveFrequencyId(frequencyParam)
  );
  const [promoCode, setPromoCode] = useState(() =>
    promoParam ? promoParam.trim().toUpperCase() : ""
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [timeWindowId, setTimeWindowId] = useState(TIME_WINDOWS[0].id);
  const [selectedPrefs, setSelectedPrefs] = useState(["Pets in home"]);
  const [bookingDetails, setBookingDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    streetAddress: "",
    neighborhood: NEIGHBORHOODS[0],
    notes: "",
  });
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const selectedService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
  const selectedFrequency =
    FREQUENCIES.find((f) => f.id === selectedFrequencyId) || FREQUENCIES[0];
  const selectedTimeWindow =
    TIME_WINDOWS.find((t) => t.id === timeWindowId) || TIME_WINDOWS[0];

  const afterFrequencyRate = Math.round(
    selectedService.startingPrice *
      (1 - selectedFrequency.discountPercent / 100)
  );

  const normalizedPromo = promoCode.trim().toUpperCase();
  const matchedOffer = OFFERS.find((o) => o.code === normalizedPromo) || null;

  let promoDiscountAmount = 0;
  if (matchedOffer) {
    if (matchedOffer.code === "SPROUT35") {
      promoDiscountAmount = 35;
    } else if (matchedOffer.code === "FRESHMOVE") {
      promoDiscountAmount = 50;
    } else if (
      matchedOffer.code === "BIWEEKLY15" &&
      selectedFrequency.id !== "bi-weekly"
    ) {
      promoDiscountAmount = Math.round(afterFrequencyRate * 0.15);
    }
  }

  const estimatedStartRate = Math.max(
    95,
    afterFrequencyRate - promoDiscountAmount
  );

  const togglePreference = (pref) => {
    setSelectedPrefs((prev) =>
      prev.includes(pref) ? prev.filter((item) => item !== pref) : [...prev, pref]
    );
  };

  const handleFieldChange = (field) => (event) => {
    setBookingDetails((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setConfirmedBooking({
      confirmationCode: nextBookingReference(),
      service: selectedService,
      frequency: selectedFrequency,
      matchedOffer,
      estimatedStartRate,
      preferredDate,
      timeWindow: selectedTimeWindow,
      preferences: [...selectedPrefs],
      details: { ...bookingDetails },
    });
  };

  return (
    <div className="flex-1 bg-[#FAF9F6] text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
      {/* Page Header */}
      <section className="border-b border-[#1B4332]/10 bg-[#F1F5F2] py-12 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#40916C]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#52B788]">
              <CalendarCheck
                className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                aria-hidden="true"
              />
              <span>Online Scheduling</span>
            </p>
            <h1
              style={HEADING_FONT}
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-5xl"
            >
              Book Your GreenSprout Eco Cleaning
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-lg">
              Reserve your preferred Minneapolis arrival window in minutes. All
              visits include plant-powered products, HEPA filtration, and our
              24-hour Sparkle Promise.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {confirmedBooking ? (
            <div className="mx-auto max-w-3xl rounded-3xl border border-[#40916C]/30 bg-[#F1F5F2] p-7 shadow-sm dark:border-[#52B788]/30 dark:bg-[#16261D] sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FAF9F6] dark:bg-[#40916C]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                    Booking Request Confirmed •{" "}
                    {confirmedBooking.confirmationCode}
                  </p>
                  <h2
                    style={HEADING_FONT}
                    className="mt-1 text-2xl font-bold text-[#1B4332] dark:text-[#E8F3EC] sm:text-3xl"
                  >
                    We Have Reserved Your Request,{" "}
                    {confirmedBooking.details.fullName}!
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                    {BUSINESS_INFO.contactPerson} and our Minneapolis dispatch
                    team will send your calendar confirmation and crew arrival
                    notice to{" "}
                    <span className="font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                      {confirmedBooking.details.email}
                    </span>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-6 dark:border-[#52B788]/20 dark:bg-[#13221A] sm:grid-cols-2">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Service &amp; Plan
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                    {confirmedBooking.service.title}
                  </p>
                  <p className="text-xs font-medium text-[#40916C] dark:text-[#52B788]">
                    {confirmedBooking.frequency.label} •{" "}
                    {confirmedBooking.frequency.savingsBadge}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Preferred Schedule
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                    {confirmedBooking.preferredDate}
                  </p>
                  <p className="text-xs text-[#1E293B]/75 dark:text-[#C5D6CB]">
                    {confirmedBooking.timeWindow.label} (
                    {confirmedBooking.timeWindow.hours})
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Minneapolis Address
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                    {confirmedBooking.details.streetAddress}
                  </p>
                  <p className="text-xs text-[#1E293B]/75 dark:text-[#C5D6CB]">
                    {confirmedBooking.details.neighborhood}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Estimated Starting Rate
                  </span>
                  <p
                    style={HEADING_FONT}
                    className="mt-1 text-lg font-extrabold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    From ${confirmedBooking.estimatedStartRate}
                  </p>
                  {confirmedBooking.matchedOffer && (
                    <p className="mt-0.5 text-xs font-semibold text-[#D97706]">
                      Promo applied: {confirmedBooking.matchedOffer.code}
                    </p>
                  )}
                </div>
                {(confirmedBooking.preferences.length > 0 ||
                  confirmedBooking.details.notes) && (
                  <div className="border-t border-[#1B4332]/10 pt-4 dark:border-[#52B788]/20 sm:col-span-2">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                      Pet &amp; Eco Notes
                    </span>
                    {confirmedBooking.preferences.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {confirmedBooking.preferences.map((pref) => (
                          <span
                            key={pref}
                            className="rounded-full bg-[#40916C]/15 px-3 py-1 text-xs font-semibold text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#E8F3EC]"
                          >
                            {pref}
                          </span>
                        ))}
                      </div>
                    )}
                    {confirmedBooking.details.notes && (
                      <p className="mt-2 text-xs text-[#1E293B]/80 dark:text-[#C5D6CB]">
                        {confirmedBooking.details.notes}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
                >
                  <span>View Service Checklists</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Book Another Visit</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Booking Form Steps */}
              <div className="space-y-8 lg:col-span-8">
                {/* Service, Frequency & Promo */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    1. Select Service &amp; Frequency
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
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            isSelected
                              ? "border-[#1B4332] bg-[#FAF9F6] ring-2 ring-[#40916C]/30 dark:border-[#52B788] dark:bg-[#13221A] dark:ring-[#52B788]/30"
                              : "border-[#1B4332]/10 bg-[#FAF9F6]/80 hover:border-[#40916C] dark:border-[#52B788]/20 dark:bg-[#0F1A14]/70 dark:hover:border-[#52B788]"
                          } ${FOCUS_RING}`}
                        >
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
                          <p className="mt-1 text-xs text-[#1E293B]/70 dark:text-[#C5D6CB]">
                            {service.duration}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 border-t border-[#1B4332]/10 pt-5 dark:border-[#52B788]/20">
                    <p className="text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                      Cleaning Frequency
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {FREQUENCIES.map((freq) => {
                        const isSelected = freq.id === selectedFrequencyId;
                        return (
                          <button
                            key={freq.id}
                            type="button"
                            onClick={() => setSelectedFrequencyId(freq.id)}
                            aria-pressed={isSelected}
                            className={`rounded-2xl border p-3.5 text-left transition-all ${
                              isSelected
                                ? "border-[#1B4332] bg-[#FAF9F6] ring-2 ring-[#40916C]/30 dark:border-[#52B788] dark:bg-[#13221A] dark:ring-[#52B788]/30"
                                : "border-[#1B4332]/10 bg-[#FAF9F6]/80 hover:border-[#40916C] dark:border-[#52B788]/20 dark:bg-[#0F1A14]/70 dark:hover:border-[#52B788]"
                            } ${FOCUS_RING}`}
                          >
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                freq.discountPercent > 0
                                  ? "bg-[#D97706]/15 text-[#D97706]"
                                  : "bg-[#1B4332]/10 text-[#1B4332] dark:bg-[#52B788]/15 dark:text-[#C5D6CB]"
                              }`}
                            >
                              {freq.savingsBadge}
                            </span>
                            <p
                              style={HEADING_FONT}
                              className="mt-2 text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                            >
                              {freq.label}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Promo Code */}
                  <div className="mt-6 border-t border-[#1B4332]/10 pt-5 dark:border-[#52B788]/20">
                    <label
                      htmlFor="book-promo-code"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Optional Promo Code
                    </label>
                    <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <input
                        id="book-promo-code"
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
                          matchedOffer
                            ? "text-[#40916C] dark:text-[#52B788]"
                            : "text-[#D97706]"
                        }`}
                      >
                        {matchedOffer
                          ? `Applied ${matchedOffer.title} (${matchedOffer.discount}).`
                          : "Code not recognized—check our Offers page for active Minneapolis codes."}
                      </p>
                    )}
                  </div>
                </div>

                {/* Date & Time Window */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    2. Preferred Date &amp; Arrival Window
                  </h2>

                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="book-date"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="book-date"
                        type="date"
                        required
                        min={minDate}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="sm:col-span-7">
                      <span className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                        Arrival Window
                      </span>
                      <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {TIME_WINDOWS.map((slot) => {
                          const isSelected = slot.id === timeWindowId;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setTimeWindowId(slot.id)}
                              aria-pressed={isSelected}
                              className={`rounded-xl border p-3 text-left transition-all ${
                                isSelected
                                  ? "border-[#1B4332] bg-[#FAF9F6] ring-2 ring-[#40916C]/30 dark:border-[#52B788] dark:bg-[#13221A] dark:ring-[#52B788]/30"
                                  : "border-[#1B4332]/15 bg-[#FAF9F6]/80 hover:border-[#40916C] dark:border-[#52B788]/20 dark:bg-[#0F1A14]/70 dark:hover:border-[#52B788]"
                              } ${FOCUS_RING}`}
                            >
                              <p className="text-xs font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                                {slot.label}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#1E293B]/70 dark:text-[#C5D6CB]">
                                {slot.hours}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Minneapolis Address & Contact */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    3. Minneapolis Address &amp; Contact Info
                  </h2>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="book-address"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Street Address *
                      </label>
                      <input
                        id="book-address"
                        type="text"
                        required
                        value={bookingDetails.streetAddress}
                        onChange={handleFieldChange("streetAddress")}
                        placeholder="e.g. 214 N 3rd Ave, Apt 402"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-neighborhood"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Minneapolis Neighborhood *
                      </label>
                      <select
                        id="book-neighborhood"
                        value={bookingDetails.neighborhood}
                        onChange={handleFieldChange("neighborhood")}
                        className={INPUT_CLASS}
                      >
                        {NEIGHBORHOODS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="book-name"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        required
                        value={bookingDetails.fullName}
                        onChange={handleFieldChange("fullName")}
                        placeholder="Your full name"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-email"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="book-email"
                        type="email"
                        required
                        value={bookingDetails.email}
                        onChange={handleFieldChange("email")}
                        placeholder="you@example.com"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-phone"
                        className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="book-phone"
                        type="tel"
                        required
                        value={bookingDetails.phone}
                        onChange={handleFieldChange("phone")}
                        placeholder="(612) 555-0199"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>

                {/* Pet & Eco Notes */}
                <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/70 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8">
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                  >
                    4. Pet &amp; Eco Preferences
                  </h2>
                  <p className="mt-1.5 text-sm text-[#1E293B]/75 dark:text-[#C5D6CB]">
                    Select any household preferences so your GreenSprout crew
                    arrives prepared.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {ECO_PREFERENCES.map((pref) => {
                      const active = selectedPrefs.includes(pref);
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => togglePreference(pref)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#1B4332] bg-[#1B4332] text-[#FAF9F6] dark:border-[#52B788] dark:bg-[#52B788] dark:text-[#0F1A14]"
                              : "border-[#1B4332]/20 bg-[#FAF9F6] text-[#1B4332] hover:border-[#40916C] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:border-[#52B788]"
                          } ${FOCUS_RING}`}
                        >
                          {active && (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{pref}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="book-notes"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Additional Access, Pet, or Cleaning Notes
                    </label>
                    <textarea
                      id="book-notes"
                      rows={3}
                      value={bookingDetails.notes}
                      onChange={handleFieldChange("notes")}
                      placeholder="Parking tips, pet names, allergies, or specific rooms to prioritize..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>

              {/* Live Booking Summary */}
              <aside className="lg:col-span-4">
                <div className="sticky top-24 rounded-3xl border border-[#1B4332]/15 bg-[#1B4332] p-6 text-[#FAF9F6] shadow-md dark:border-[#52B788]/25 dark:bg-[#162C21] sm:p-7">
                  <div className="flex items-center justify-between border-b border-[#FAF9F6]/15 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                        Live Booking Summary
                      </p>
                      <h2
                        style={HEADING_FONT}
                        className="mt-1 text-xl font-bold text-[#FAF9F6]"
                      >
                        Your Eco Visit
                      </h2>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#40916C] text-[#FAF9F6]">
                      <Sprout className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <dl className="mt-5 space-y-3.5 text-sm">
                    <div>
                      <dt className="text-xs text-[#FAF9F6]/65">Service</dt>
                      <dd className="mt-0.5 font-semibold text-[#FAF9F6]">
                        {selectedService.title}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#FAF9F6]/75">Frequency</dt>
                      <dd className="font-semibold text-[#D97706]">
                        {selectedFrequency.label} (
                        {selectedFrequency.savingsBadge})
                      </dd>
                    </div>
                    {matchedOffer && (
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[#FAF9F6]/75">Promo Code</dt>
                        <dd className="font-mono text-xs font-semibold text-[#D97706]">
                          {matchedOffer.code} ({matchedOffer.discount})
                        </dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-[#FAF9F6]/75">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Date</span>
                      </dt>
                      <dd className="font-semibold text-[#FAF9F6]">
                        {preferredDate || "Select a date"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-[#FAF9F6]/75">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Window</span>
                      </dt>
                      <dd className="text-right text-xs font-semibold text-[#FAF9F6]">
                        {selectedTimeWindow.hours}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-[#FAF9F6]/75">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Area</span>
                      </dt>
                      <dd className="text-right text-xs font-semibold text-[#FAF9F6]">
                        {bookingDetails.neighborhood}
                      </dd>
                    </div>
                  </dl>

                  {selectedPrefs.length > 0 && (
                    <div className="mt-5 border-t border-[#FAF9F6]/15 pt-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF9F6]/75">
                        <PawPrint
                          className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                          aria-hidden="true"
                        />
                        <span>Selected Eco / Pet Notes</span>
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedPrefs.map((pref) => (
                          <span
                            key={pref}
                            className="rounded-full bg-[#40916C]/25 px-2.5 py-0.5 text-[11px] font-medium text-[#FAF9F6]"
                          >
                            {pref}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-5 rounded-2xl bg-[#FAF9F6]/10 p-4">
                    <span className="text-xs text-[#FAF9F6]/75">
                      Estimated Starting Rate
                    </span>
                    <p
                      style={HEADING_FONT}
                      className="mt-0.5 text-2xl font-extrabold text-[#FAF9F6]"
                    >
                      From ${estimatedStartRate}
                    </p>
                    <p className="mt-1 text-[11px] text-[#FAF9F6]/70">
                      Est. duration: {selectedService.duration}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
                  >
                    <span>Confirm Booking Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <p className="mt-4 text-center text-xs text-[#FAF9F6]/70">
                    Questions before booking? Call{" "}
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

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 bg-[#FAF9F6] px-4 py-20 text-center text-sm text-[#1B4332] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
          Loading booking scheduler...
        </div>
      }
    >
      <BookingFlow />
    </Suspense>
  );
}
