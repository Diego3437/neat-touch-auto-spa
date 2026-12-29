"use client";

import { useState, FormEvent } from "react";
import { CheckCircle, Gift } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

const WEB3FORMS_ACCESS_KEY = "56ba689b-6331-4ca9-bb30-70ea8681d8e3";

export const GIFT_AMOUNTS = [
  { value: "$100", label: "$100", sub: "Pet Hair Removal" },
  { value: "$240", label: "$240", sub: "Interior Detail — Sedan" },
  { value: "$260", label: "$260", sub: "Interior Detail — SUV" },
  { value: "$320", label: "$320", sub: "Interior + Exterior" },
  { value: "custom", label: "Other", sub: "Any amount" },
];

const inputClass =
  "w-full bg-white/[0.04] border border-white/15 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#C9A84C] transition-colors";
const labelClass = "block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2";

export function GiftCardForm() {
  const [amount, setAmount] = useState("$240");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const chosen = amount === "custom" ? `Custom: ${data.get("custom_amount") || "—"}` : amount;

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `🎁 Gift card request — ${chosen}`,
          from_name: "Neat Touch Gift Cards",
          Amount: chosen,
          "Buyer name": data.get("buyer_name"),
          "Buyer email": data.get("buyer_email"),
          "Buyer phone": data.get("buyer_phone") || "—",
          "Recipient name": data.get("recipient_name") || "—",
          "Personal message": data.get("message") || "—",
          botcheck: data.get("botcheck") || "",
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSubmitted(true);
      } else {
        setError(json.message || "Something went wrong. Please call or text us instead.");
      }
    } catch {
      setError("Network error. Please call or text us instead.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#C9A84C]/40 bg-[#0a0a0a] p-10 text-center">
        <CheckCircle size={48} className="text-[#C9A84C] mx-auto mb-5" />
        <h3
          className="text-2xl font-bold text-white mb-3"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          Request received!
        </h3>
        <p className="text-gray-400 max-w-md mx-auto">
          We&apos;ll reach out shortly with payment details and send your gift certificate by
          email — ready to print or forward. Need it fast? Call or text{" "}
          <a href={`tel:${BUSINESS.phone}`} className="text-[#C9A84C] hover:underline">
            {BUSINESS.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
    >
      {/* Amount picker */}
      <div className="mb-6">
        <p className={labelClass}>Gift card amount</p>
        <div className="flex flex-wrap gap-2">
          {GIFT_AMOUNTS.map((a) => {
            const active = a.value === amount;
            return (
              <button
                key={a.value}
                type="button"
                onClick={() => setAmount(a.value)}
                className={`flex-1 min-w-[130px] rounded-lg border px-3 py-3 text-center transition-colors ${
                  active
                    ? "border-[#C9A84C] bg-[#C9A84C]/10 text-white"
                    : "border-white/15 text-gray-400 hover:border-[#C9A84C]/50"
                }`}
              >
                <span className="block font-bold">{a.label}</span>
                <span className="block text-[11px] text-gray-500 mt-0.5">{a.sub}</span>
              </button>
            );
          })}
        </div>
      </div>

      {amount === "custom" && (
        <div className="mb-6">
          <label className={labelClass}>Custom amount</label>
          <input name="custom_amount" type="text" placeholder="$150" className={inputClass} />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className={labelClass}>Your name *</label>
          <input name="buyer_name" required type="text" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Your email *</label>
          <input name="buyer_email" required type="email" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Your phone</label>
          <input name="buyer_phone" type="tel" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Recipient&apos;s name</label>
          <input name="recipient_name" type="text" className={inputClass} />
        </div>
      </div>

      <div className="mb-6">
        <label className={labelClass}>Personal message (optional)</label>
        <textarea
          name="message"
          rows={3}
          placeholder="Merry Christmas, Dad! Enjoy a clean car on us."
          className={inputClass}
        />
      </div>

      {/* Honeypot */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#E0C47A] disabled:opacity-60 text-black font-semibold px-8 py-4 rounded-sm transition-colors"
      >
        <Gift size={18} />
        {submitting ? "Sending…" : "Request Gift Card"}
      </button>
      <p className="text-gray-500 text-xs text-center mt-4">
        No payment needed now — we&apos;ll send payment details and your certificate by email.
      </p>
    </form>
  );
}
