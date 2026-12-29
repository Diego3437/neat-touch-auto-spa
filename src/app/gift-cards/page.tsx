import { Gift, Mail, CalendarCheck, Check } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { GiftCardForm } from "@/components/sections/GiftCardForm";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Gift Cards | Mobile Auto Detailing | Neat Touch Auto Spa",
  description:
    "Give a spotless car. Neat Touch Auto Spa gift cards for mobile interior detailing in Naperville, Aurora and the Chicago suburbs. Any amount, no expiration date, delivered by email.",
  path: "/gift-cards",
  keywords: [
    "car detailing gift card Naperville",
    "auto detailing gift certificate Chicago suburbs",
    "mobile detailing gift card",
    "car wash gift card near me",
  ],
});

const STEPS = [
  {
    icon: Gift,
    title: "Pick an amount",
    text: "Choose a service-based amount or any custom value — whatever fits.",
  },
  {
    icon: Mail,
    title: "We email the certificate",
    text: "We send payment details, then your gift certificate — ready to print or forward.",
  },
  {
    icon: CalendarCheck,
    title: "They book when ready",
    text: "They schedule online or by phone, and we come to their driveway.",
  },
];

const TERMS = [
  "Valid toward any Neat Touch Auto Spa service",
  "No expiration date",
  "Can be used in part — any remaining balance stays on the card",
  "Not redeemable for cash",
  "Service available throughout our Chicago suburbs service area",
];

export default function GiftCardsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              webPageSchema({
                name: "Gift Cards — Neat Touch Auto Spa",
                description:
                  "Mobile auto detailing gift cards for the Chicago suburbs. Any amount, no expiration, emailed certificate.",
                path: "/gift-cards",
              }),
              breadcrumbSchema([
                { name: "Home", url: "/" },
                { name: "Gift Cards", url: "/gift-cards" },
              ]),
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-black py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                Gift Cards
              </p>
              <h1
                className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Give a <span className="gold-text-gradient">Spotless Car</span>
              </h1>
              <p className="text-gray-400 text-lg mb-6">
                The gift nobody returns. We come to their home and hand back a car that looks and
                smells brand new — they don&apos;t have to drive anywhere or lift a finger.
              </p>
              <ul className="inline-flex flex-col gap-2 text-left">
                {["Any amount", "No expiration date", "Delivered by email in minutes"].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-gray-300 text-sm">
                    <Check size={16} className="text-[#C9A84C] flex-shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual gift card */}
            <div className="flex justify-center">
              <div className="w-full max-w-sm aspect-[1.6/1] rounded-2xl border border-[#C9A84C]/40 bg-gradient-to-br from-[#161616] via-black to-[#0d0d0d] p-6 shadow-2xl shadow-[#C9A84C]/10 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <p
                      className="text-white text-lg font-bold leading-none"
                      style={{ fontFamily: "var(--font-playfair, serif)" }}
                    >
                      Neat Touch
                    </p>
                    <p className="text-[#C9A84C] text-[10px] font-semibold uppercase tracking-[0.2em] mt-1">
                      Auto Spa
                    </p>
                  </div>
                  <span
                    className="flex items-center justify-center w-10 h-10 rounded-md bg-gradient-to-br from-[#E0C47A] to-[#C9A84C] text-black font-black text-sm"
                    style={{ fontFamily: "var(--font-playfair, serif)" }}
                  >
                    NT
                  </span>
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] mb-1">
                    Gift Card
                  </p>
                  <p className="text-3xl font-bold gold-text-gradient">Mobile Detailing</p>
                </div>
                <div className="flex items-end justify-between">
                  <p className="text-gray-500 text-[11px]">No expiration date</p>
                  <p className="text-gray-400 text-[11px]">{BUSINESS.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#0a0a0a] section-padding border-y border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center">
                    <s.icon size={18} className="text-[#C9A84C]" />
                  </div>
                  <span className="text-[#C9A84C] text-xs font-bold">STEP {i + 1}</span>
                </div>
                <h2 className="text-white font-semibold mb-1.5">{s.title}</h2>
                <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-[#0a0a0a] section-padding">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Request a Gift Card
            </h2>
            <p className="text-gray-400">
              Fill this out and we&apos;ll send payment details plus the certificate by email —
              usually the same day.
            </p>
          </div>

          <GiftCardForm />

          {/* Terms */}
          <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.02] p-6">
            <h3 className="text-white font-semibold mb-4">The fine print</h3>
            <ul className="space-y-2">
              {TERMS.map((t) => (
                <li key={t} className="flex items-start gap-2 text-gray-400 text-sm">
                  <Check size={15} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
