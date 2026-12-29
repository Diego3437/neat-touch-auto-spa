"use client";

import { useState } from "react";
import { Printer, RefreshCw } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

function randomCode() {
  const s = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, "");
  return `NT-${s.slice(0, 4)}-${s.slice(4, 8)}`;
}

const inputClass =
  "w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-[#C9A84C] transition-colors";
const labelClass = "block text-gray-600 text-xs font-semibold uppercase tracking-wider mb-1.5";

export function CertificateBuilder() {
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [amount, setAmount] = useState("$240");
  const [service, setService] = useState("Full Interior Detail");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("NT-GIFT-2026");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Controls — hidden when printing */}
      <div className="print:hidden mb-10">
        <h1 className="text-2xl font-bold text-black mb-1">Gift Certificate Builder</h1>
        <p className="text-gray-500 text-sm mb-6">
          Fill this in, then press <strong>Print</strong> and choose &ldquo;Save as PDF&rdquo;.
          Email the PDF to the buyer. This page is private (not indexed by Google).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>To (recipient)</label>
            <input
              className={inputClass}
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Sarah"
            />
          </div>
          <div>
            <label className={labelClass}>From (buyer)</label>
            <input
              className={inputClass}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Mike"
            />
          </div>
          <div>
            <label className={labelClass}>Amount</label>
            <input
              className={inputClass}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="$240"
            />
          </div>
          <div>
            <label className={labelClass}>Service / description</label>
            <input
              className={inputClass}
              value={service}
              onChange={(e) => setService(e.target.value)}
              placeholder="Full Interior Detail"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className={labelClass}>Personal message (optional)</label>
          <input
            className={inputClass}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Merry Christmas! Enjoy a spotless car."
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          <div className="flex-1">
            <label className={labelClass}>Certificate code</label>
            <input
              className={inputClass}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={() => setCode(randomCode())}
            className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-[#C9A84C] text-gray-700 font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            <RefreshCw size={16} />
            New code
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#E0C47A] text-black font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            <Printer size={16} />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* The certificate */}
      <div
        className="mx-auto w-full aspect-[1.55/1] rounded-2xl border-2 border-[#C9A84C] bg-gradient-to-br from-[#121212] via-black to-[#0b0b0b] p-8 sm:p-10 flex flex-col justify-between"
        style={{ WebkitPrintColorAdjust: "exact", printColorAdjust: "exact" }}
      >
        <div className="flex items-start justify-between">
          <div>
            <p
              className="text-white text-2xl font-bold leading-none"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Neat Touch
            </p>
            <p className="text-[#C9A84C] text-[11px] font-semibold uppercase tracking-[0.25em] mt-1">
              Auto Spa
            </p>
          </div>
          <span
            className="flex items-center justify-center w-12 h-12 rounded-md bg-gradient-to-br from-[#E0C47A] to-[#C9A84C] text-black font-black"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            NT
          </span>
        </div>

        <div className="text-center">
          <p className="text-gray-500 text-[11px] uppercase tracking-[0.3em] mb-3">
            Gift Certificate
          </p>
          <p
            className="text-4xl sm:text-5xl font-bold gold-text-gradient mb-2"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            {amount || "$—"}
          </p>
          <p className="text-gray-300 text-sm">{service}</p>
          {(to || from) && (
            <p className="text-gray-400 text-sm mt-4">
              {to && (
                <>
                  For <span className="text-white font-semibold">{to}</span>
                </>
              )}
              {to && from && " · "}
              {from && (
                <>
                  From <span className="text-white font-semibold">{from}</span>
                </>
              )}
            </p>
          )}
          {message && <p className="text-gray-400 text-sm italic mt-2">&ldquo;{message}&rdquo;</p>}
        </div>

        <div className="flex items-end justify-between border-t border-white/10 pt-4">
          <div>
            <p className="text-gray-500 text-[10px] uppercase tracking-widest">Code</p>
            <p className="text-[#C9A84C] font-mono text-sm font-semibold">{code}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-[11px]">
              Book: {BUSINESS.phone} · neattouchautospa.com
            </p>
            <p className="text-gray-600 text-[10px] mt-0.5">
              No expiration date · Not redeemable for cash
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
