import Link from "next/link";
import { Snowflake, Plug, Droplets, Check } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

const POINTS = [
  "Road salt and grit pulled out of carpets and floor mats",
  "Salt staining treated with hot-water carpet extraction",
  "Slush and moisture removed so the cabin stops smelling damp",
  "Leather cleaned and conditioned against dry winter air",
];

export function WinterSection() {
  return (
    <section className="bg-gradient-to-b from-[#0b1016] to-[#0a0a0a] section-padding border-y border-[#C9A84C]/15">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="inline-flex items-center gap-2 text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            <Snowflake size={16} />
            Winter Service
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Winter Interior Detail — Done in Your Garage
          </h2>
          <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Chicago winters grind road salt, slush and grit deep into your carpets and floor
            mats. Left alone it dries into white stains and slowly breaks down the fibers. We
            come to you and reset the whole interior — no need to drive anywhere in the cold.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <ul className="space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-gray-300 text-sm">
                <Check size={16} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>

          <div className="rounded-xl border border-[#C9A84C]/30 bg-white/[0.03] p-6">
            <h3 className="text-white font-semibold mb-4">Winter is easier than you think</h3>
            <div className="flex items-start gap-3 mb-4">
              <Plug size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
              <p className="text-gray-400 text-sm">
                <strong className="text-white">All we need is an outlet.</strong> For an interior
                detail we work right inside your garage — a standard outlet is enough.
              </p>
            </div>
            <div className="flex items-start gap-3 mb-6">
              <Droplets size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
              <p className="text-gray-400 text-sm">
                <strong className="text-white">No hose needed.</strong> Outdoor water is only for
                exterior washes — your interior detail happens warm and dry indoors.
              </p>
            </div>
            <a
              href={BUSINESS.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-[#C9A84C] hover:bg-[#E0C47A] text-black font-semibold px-6 py-3 rounded-sm transition-colors"
            >
              Book a Winter Interior Detail
            </a>
            <p className="text-gray-500 text-xs text-center mt-3">
              Buying for someone else?{" "}
              <Link href="/gift-cards" className="text-[#C9A84C] hover:underline">
                Give a gift card
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
