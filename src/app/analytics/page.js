import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Percent,
  Sprout,
  Tag,
  TrendingUp,
  Users,
} from "lucide-react";
import { BUSINESS_INFO, OFFERS, SERVICES } from "@/data/cleaningData";

export const metadata = {
  title: "Sample Analytics",
  description:
    "Illustrative customer data collection and sample booking analytics preview for GreenSprout Eco Cleaning in Minneapolis, MN.",
};

const KPI_CARDS = [
  {
    label: "Sample Quote Requests",
    value: "148",
    subtext: "+18% vs. prior 30-day sample window",
    icon: Users,
  },
  {
    label: "Recurring vs. One-Time Split",
    value: "72% / 28%",
    subtext: "Bi-weekly leads recurring plan sign-ups",
    icon: TrendingUp,
  },
  {
    label: "Top Requested Service",
    value: "Standard Eco Home",
    subtext: "46% of sample residential inquiries",
    icon: Sprout,
  },
  {
    label: "Promo Code Redemptions",
    value: "41",
    subtext: "Across SPROUT35, BIWEEKLY15 & FRESHMOVE",
    icon: Percent,
  },
];

const SERVICE_DEMAND = [
  {
    id: SERVICES[0].id,
    title: SERVICES[0].title,
    share: 46,
    requests: 68,
  },
  {
    id: SERVICES[1].id,
    title: SERVICES[1].title,
    share: 27,
    requests: 40,
  },
  {
    id: SERVICES[2].id,
    title: SERVICES[2].title,
    share: 15,
    requests: 22,
  },
  {
    id: SERVICES[3].id,
    title: SERVICES[3].title,
    share: 12,
    requests: 18,
  },
];

const PROMO_USAGE = [
  {
    code: OFFERS[0].code,
    title: OFFERS[0].title,
    uses: 21,
    share: 51,
  },
  {
    code: OFFERS[1].code,
    title: OFFERS[1].title,
    uses: 13,
    share: 32,
  },
  {
    code: OFFERS[2].code,
    title: OFFERS[2].title,
    uses: 7,
    share: 17,
  },
];

const SAMPLE_ENTRIES = [
  {
    id: "GSB-482190",
    neighborhood: "North Loop",
    service: "Standard Eco Home Cleaning",
    frequency: "Bi-Weekly",
    promo: "BIWEEKLY15",
    channel: "Online Booking",
    status: "Confirmed",
  },
  {
    id: "GSQ-482174",
    neighborhood: "Linden Hills",
    service: "Deep Green Reset Cleaning",
    frequency: "One-Time",
    promo: "SPROUT35",
    channel: "Quote Form",
    status: "Quote Sent",
  },
  {
    id: "GSB-482151",
    neighborhood: "Edina",
    service: "Commercial & Office Eco Care",
    frequency: "Weekly",
    promo: "—",
    channel: "Online Booking",
    status: "Scheduled",
  },
  {
    id: "GSQ-482128",
    neighborhood: "Uptown / Lake Harriet",
    service: "Move-In / Move-Out Eco Clean",
    frequency: "One-Time",
    promo: "FRESHMOVE",
    channel: "Quote Form",
    status: "Quote Sent",
  },
  {
    id: "GSB-482103",
    neighborhood: "Northeast Minneapolis",
    service: "Standard Eco Home Cleaning",
    frequency: "Monthly",
    promo: "—",
    channel: "Online Booking",
    status: "Confirmed",
  },
];

const HEADING_FONT = {
  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
};

export default function AnalyticsPage() {
  return (
    <div className="flex-1 bg-[#FAF9F6] text-[#1E293B] dark:bg-[#0F1A14] dark:text-[#E8F3EC]">
      {/* Page Hero */}
      <section className="border-b border-[#1B4332]/10 bg-[#F1F5F2] py-12 dark:border-[#52B788]/20 dark:bg-[#16261D] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-[#40916C]/30 bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:border-[#52B788]/30 dark:bg-[#0F1A14] dark:text-[#52B788]">
                <BarChart3
                  className="h-3.5 w-3.5 text-[#40916C] dark:text-[#52B788]"
                  aria-hidden="true"
                />
                <span>Operations Preview</span>
              </p>

              <h1
                style={HEADING_FONT}
                className="mt-4 text-3xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] sm:text-4xl"
              >
                Customer Inquiry &amp; Booking Analytics
              </h1>

              <p className="mt-3 text-base leading-relaxed text-[#1E293B]/80 dark:text-[#C5D6CB]">
                A preview of how quote requests, recurring plan selections, and
                promotional redemptions are organized for {BUSINESS_INFO.name}{" "}
                in {BUSINESS_INFO.city}.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#40916C] dark:bg-[#40916C] dark:hover:bg-[#52B788]"
              >
                <span>Open Quote Form</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full border border-[#40916C] bg-[#FAF9F6] px-5 py-2.5 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF9F6]/80 dark:border-[#52B788]/50 dark:bg-[#0F1A14] dark:text-[#E8F3EC]"
              >
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Booking Form</span>
              </Link>
            </div>
          </div>

          {/* Illustrative / Sample Data Notice */}
          <div
            role="note"
            className="mt-8 flex items-start gap-3 rounded-2xl border border-[#D97706]/40 bg-[#D97706]/10 px-4 py-3.5 text-sm text-[#1B4332] dark:border-[#D97706]/50 dark:bg-[#D97706]/15 dark:text-[#FAF9F6]"
          >
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]"
              aria-hidden="true"
            />
            <div>
              <p className="font-bold">Illustrative / Sample Data</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#1E293B]/80 dark:text-[#D3E2D8]">
                All metrics, redemptions, and enquiry records shown below are
                illustrative sample data demonstrating how customer intake from{" "}
                <code className="rounded bg-[#1B4332]/10 px-1 py-0.5 font-mono text-[11px] dark:bg-[#FAF9F6]/10">
                  /quote
                </code>{" "}
                and{" "}
                <code className="rounded bg-[#1B4332]/10 px-1 py-0.5 font-mono text-[11px] dark:bg-[#FAF9F6]/10">
                  /book
                </code>{" "}
                can be summarized for {BUSINESS_INFO.contactPerson} and the
                Minneapolis dispatch team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {KPI_CARDS.map(({ label, value, subtext, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#1B4332]/10 bg-[#F1F5F2] p-6 shadow-sm dark:border-[#52B788]/20 dark:bg-[#16261D]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#40916C] dark:text-[#52B788]">
                    {label}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF9F6] dark:bg-[#40916C]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p
                  style={HEADING_FONT}
                  className="mt-4 text-2xl font-extrabold text-[#1B4332] dark:text-[#E8F3EC]"
                >
                  {value}
                </p>
                <p className="mt-1.5 text-xs text-[#1E293B]/75 dark:text-[#C5D6CB]">
                  {subtext}
                </p>
              </div>
            ))}
          </div>

          {/* Breakdown Row */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Service Breakdown */}
            <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/80 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] lg:col-span-7">
              <h2
                style={HEADING_FONT}
                className="text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]"
              >
                Sample Service Demand Breakdown
              </h2>
              <p className="mt-1 text-xs text-[#1E293B]/70 dark:text-[#C5D6CB]">
                Distribution across the 4 core residential and commercial
                services
              </p>

              <div className="mt-6 space-y-4">
                {SERVICE_DEMAND.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                        {item.title}
                      </span>
                      <span className="text-xs font-medium text-[#1E293B]/75 dark:text-[#C5D6CB]">
                        {item.requests} requests ({item.share}%)
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#1B4332]/10 dark:bg-[#0F1A14]">
                      <div
                        className="h-full rounded-full bg-[#40916C] dark:bg-[#52B788]"
                        style={{ width: `${item.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo Redemptions */}
            <div className="rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/80 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D] lg:col-span-5">
              <h2
                style={HEADING_FONT}
                className="text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]"
              >
                Sample Promo Code Redemptions
              </h2>
              <p className="mt-1 text-xs text-[#1E293B]/70 dark:text-[#C5D6CB]">
                41 total redemptions from seasonal Minneapolis offers
              </p>

              <div className="mt-6 space-y-4">
                {PROMO_USAGE.map((promo) => (
                  <div
                    key={promo.code}
                    className="rounded-2xl border border-[#1B4332]/10 bg-[#FAF9F6] p-4 dark:border-[#52B788]/20 dark:bg-[#13221A]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                        <Tag
                          className="h-3.5 w-3.5 text-[#D97706]"
                          aria-hidden="true"
                        />
                        <span>{promo.code}</span>
                      </span>
                      <span className="rounded-full bg-[#D97706]/15 px-2.5 py-0.5 text-xs font-semibold text-[#D97706]">
                        {promo.uses} uses
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#1E293B]/75 dark:text-[#C5D6CB]">
                      {promo.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Sample Enquiries & Bookings Table */}
          <div className="mt-8 rounded-3xl border border-[#1B4332]/10 bg-[#F1F5F2]/80 p-6 dark:border-[#52B788]/20 dark:bg-[#16261D]">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2
                  style={HEADING_FONT}
                  className="text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]"
                >
                  Recent Sample Enquiries &amp; Bookings
                </h2>
                <p className="mt-0.5 text-xs text-[#1E293B]/70 dark:text-[#C5D6CB]">
                  Illustrative intake log across Minneapolis neighborhoods
                </p>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-[#40916C]/15 px-3 py-1 text-xs font-semibold text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                Sample Preview
              </span>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#1B4332]/15 text-xs uppercase tracking-wider text-[#1E293B]/65 dark:border-[#52B788]/25 dark:text-[#C5D6CB]/80">
                    <th className="py-3 pr-4 font-semibold">Reference</th>
                    <th className="py-3 pr-4 font-semibold">Neighborhood</th>
                    <th className="py-3 pr-4 font-semibold">Service</th>
                    <th className="py-3 pr-4 font-semibold">Frequency</th>
                    <th className="py-3 pr-4 font-semibold">Promo</th>
                    <th className="py-3 pr-4 font-semibold">Channel</th>
                    <th className="py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B4332]/10 dark:divide-[#52B788]/15">
                  {SAMPLE_ENTRIES.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                        {row.id}
                      </td>
                      <td className="py-3.5 pr-4 text-[#1E293B]/85 dark:text-[#D3E2D8]">
                        {row.neighborhood}
                      </td>
                      <td className="py-3.5 pr-4 font-medium text-[#1B4332] dark:text-[#E8F3EC]">
                        {row.service}
                      </td>
                      <td className="py-3.5 pr-4 text-[#1E293B]/80 dark:text-[#C5D6CB]">
                        {row.frequency}
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-xs text-[#D97706]">
                        {row.promo}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#1E293B]/75 dark:text-[#C5D6CB]">
                        {row.channel}
                      </td>
                      <td className="py-3.5">
                        <span className="inline-flex rounded-full bg-[#40916C]/15 px-2.5 py-0.5 text-xs font-semibold text-[#1B4332] dark:bg-[#52B788]/20 dark:text-[#52B788]">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
