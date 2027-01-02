"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  Sprout,
  User,
} from "lucide-react";
import { MotionConfig } from "framer-motion";
import EcoVisualFrame from "@/components/EcoVisualFrame";
import { HeroMount } from "@/components/MotionStagger";
import { BUSINESS_INFO } from "@/data/cleaningData";

let ticketSequence = 482300;

function nextTicketReference() {
  ticketSequence += 1;
  return `GSC-${ticketSequence}`;
}

const INQUIRY_TOPICS = [
  "General Question",
  "Residential Eco Cleaning",
  "Commercial & Office Care",
  "Ingredient & Allergy Standards",
  "Existing Booking or Schedule",
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#0F1A14]";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] placeholder:text-[#1E293B]/45 focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/30 dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:placeholder:text-[#9DB5A6] dark:focus:border-[#52B788]";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    fullName: "",
    email: "",
    phone: "",
    topic: INQUIRY_TOPICS[0],
    message: "",
  });
  const [submittedInquiry, setSubmittedInquiry] = useState(null);

  const handleChange = (field) => (event) => {
    setFormState((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedInquiry({
      ticketId: nextTicketReference(),
      ...formState,
    });
  };

  const handleReset = () => {
    setFormState({
      fullName: "",
      email: "",
      phone: "",
      topic: INQUIRY_TOPICS[0],
      message: "",
    });
    setSubmittedInquiry(null);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex-1 bg-[#FAF9F6] text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
      {/* Page Header */}
      <section className="border-b border-[#1B4332]/10 bg-[#F1F5F2] py-12 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <HeroMount className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#40916C]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#52B788]">
              <MessageSquare
                className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                aria-hidden="true"
              />
              <span>Get in Touch</span>
            </p>
            <h1
              style={HEADING_FONT}
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-5xl"
            >
              Contact {BUSINESS_INFO.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB] sm:text-lg">
              Have a question about our plant-powered ingredients, commercial
              schedules, or neighborhood availability in {BUSINESS_INFO.city}?
              Reach out to {BUSINESS_INFO.contactPerson} and our local team.
            </p>
          </HeroMount>

          <HeroMount delay={0.08} className="space-y-2.5 lg:col-span-5">
            <EcoVisualFrame
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
              alt="GreenSprout Eco Cleaning Minneapolis office and scheduling workspace"
              ratio="wide"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </HeroMount>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Inquiry Form / Confirmation */}
            <div className="lg:col-span-7">
            {submittedInquiry ? (
              <div className="rounded-3xl border border-[#40916C]/30 bg-[#F1F5F2] p-7 shadow-sm dark:border-[#52B788]/30 dark:bg-[#16261D] sm:p-10">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B4332] text-[#FAF9F6] dark:bg-[#40916C]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                      Message Received • {submittedInquiry.ticketId}
                    </p>
                    <h2
                      style={HEADING_FONT}
                      className="mt-1 text-2xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Thank You, {submittedInquiry.fullName}!
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                      Your message regarding{" "}
                      <span className="font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                        {submittedInquiry.topic}
                      </span>{" "}
                      has been sent to {BUSINESS_INFO.contactPerson} and our
                      Minneapolis team. We reply to all inquiries within one
                      business day at{" "}
                      <span className="font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                        {submittedInquiry.email}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-5 text-sm dark:border-[#52B788]/20 dark:bg-[#13221A]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]/60 dark:text-[#C5D6CB]/75">
                    Your Message
                  </span>
                  <p className="mt-2 leading-relaxed text-[#1E293B]/85 dark:text-[#E8F3EC]/90">
                    {submittedInquiry.message}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleReset}
                    className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Send Another Inquiry</span>
                  </button>
                  <Link
                    href="/quote"
                    className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC] dark:hover:bg-[#13221A] ${FOCUS_RING}`}
                  >
                    <span>Estimate a Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/80 p-6 shadow-sm dark:border-[#52B788]/20 dark:bg-[#16261D] sm:p-8"
              >
                <h2
                  style={HEADING_FONT}
                  className="text-2xl font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                >
                  Send Us a Message
                </h2>
                <p className="mt-1.5 text-sm text-[#1E293B]/75 dark:text-[#C5D6CB]">
                  Tell us how we can help—we typically respond the same business
                  day.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={handleChange("fullName")}
                      placeholder="Your full name"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange("email")}
                      placeholder="you@example.com"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={handleChange("phone")}
                      placeholder="(612) 555-0199"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formState.topic}
                      onChange={handleChange("topic")}
                      className={INPUT_CLASS}
                    >
                      {INQUIRY_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={handleChange("message")}
                      placeholder="Share your questions, home or office details, or preferred callback time..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#1E293B]/65 dark:text-[#C5D6CB]/80">
                    We respect your privacy and never share your contact details.
                  </p>
                  <button
                    type="submit"
                    className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788] ${FOCUS_RING}`}
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Business Details Sidebar */}
          <aside className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#1B4332] p-7 text-[#FAF9F6] shadow-md dark:border dark:border-[#52B788]/25 dark:bg-[#162C21] sm:p-8">
              <div className="flex items-center gap-3 border-b border-[#FAF9F6]/15 pb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#40916C] text-[#FAF9F6]">
                  <Sprout className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                    Local Office
                  </p>
                  <h2
                    style={HEADING_FONT}
                    className="text-xl font-bold text-[#FAF9F6]"
                  >
                    {BUSINESS_INFO.name}
                  </h2>
                </div>
              </div>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#40916C]/25">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-[#FAF9F6]/65">
                      Primary Contact
                    </span>
                    <span className="font-semibold text-[#FAF9F6]">
                      {BUSINESS_INFO.contactPerson}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#40916C]/25">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-[#FAF9F6]/65">
                      Address
                    </span>
                    <span className="font-semibold text-[#FAF9F6]">
                      {BUSINESS_INFO.address}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#40916C]/25">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-[#FAF9F6]/65">
                      Phone
                    </span>
                    <a
                      href="tel:+16125550108"
                      className="font-semibold text-[#FAF9F6] underline decoration-[#40916C] underline-offset-4 hover:text-[#FAF9F6]/85"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#40916C]/25">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-[#FAF9F6]/65">
                      Email
                    </span>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="font-semibold text-[#FAF9F6] underline decoration-[#40916C] underline-offset-4 hover:text-[#FAF9F6]/85"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#40916C]/25">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-[#FAF9F6]/65">
                      Business Hours
                    </span>
                    <span className="font-semibold text-[#FAF9F6]">
                      {BUSINESS_INFO.hours}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-[#40916C]/40 bg-[#40916C]/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/80">
                  Service Area
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#FAF9F6]">
                  {BUSINESS_INFO.serviceArea}
                </p>
              </div>
            </div>
          </aside>
          </div>

          {/* Full-Width Quick Action Banner */}
          <div className="flex flex-col gap-4 rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2] p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h3
                style={HEADING_FONT}
                className="text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]"
              >
                Ready to Schedule Right Away?
              </h3>
              <p className="mt-1.5 text-sm text-[#1E293B]/80 dark:text-[#C5D6CB]">
                Use our instant quote estimator or pick an arrival window
                online.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <Link
                href="/quote"
                className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D97706] px-6 py-3 text-xs font-semibold text-[#FAF9F6] transition-opacity hover:opacity-90 ${FOCUS_RING}`}
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/book"
                className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[#40916C] bg-[#FAF9F6] px-6 py-3 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC] ${FOCUS_RING}`}
              >
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Book Now</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
    </MotionConfig>
  );
}
