"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Phone, Search, AlertCircle, ArrowRight } from "lucide-react";
import {
  KING_COUNTY_ZIPS,
  SITE_CONFIG,
  isLocationPageLive,
} from "@/lib/site-config";

interface ZipCoverageCheckerProps {
  variant?: "dark" | "light";
  id?: string;
}

export function ZipCoverageChecker({
  variant = "dark",
  id = "zip-checker",
}: ZipCoverageCheckerProps) {
  const [inputZip, setInputZip] = useState("");
  const [checkedZip, setCheckedZip] = useState<string | null>(null);

  const cleanZip = inputZip.replace(/\D/g, "").slice(0, 5);
  const activeEntry =
    checkedZip && checkedZip.length === 5 ? KING_COUNTY_ZIPS[checkedZip] : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cleanZip.length === 5) {
      setCheckedZip(cleanZip);
    }
  };

  const isDark = variant === "dark";

  return (
    <div
      id={id}
      className={
        isDark
          ? "rounded-xl bg-white/[0.05] border border-white/15 p-6 backdrop-blur-sm"
          : "rounded-xl bg-white border border-[#DCE2DF] p-6"
      }
    >
      <h2
        className={`font-display text-xl font-bold tracking-[-0.02em] mb-1.5 ${
          isDark ? "text-white" : "text-[#0D1B22]"
        }`}
      >
        Check If Your Neighborhood Is Covered
      </h2>
      <p
        className={`text-sm mb-4 leading-relaxed ${
          isDark ? "text-[#B8C7CF]" : "text-[#4A5C66]"
        }`}
      >
        Enter your 5-digit King County ZIP code to confirm 24/7 referral coverage.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E96A4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            value={inputZip}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "").slice(0, 5);
              setInputZip(val);
              if (val.length === 5) {
                setCheckedZip(val);
              } else if (checkedZip) {
                setCheckedZip(null);
              }
            }}
            placeholder="Enter 5-digit ZIP (e.g. 98019)"
            aria-label="King County 5-digit ZIP code"
            className={`w-full pl-10 pr-4 py-3 rounded-lg text-sm font-medium tabular-nums outline-none transition-colors duration-200 ${
              isDark
                ? "bg-[#06141C]/80 text-white placeholder:text-[#7E96A4] border border-white/20 focus:border-[#5BB5E5]"
                : "bg-[#F6F7F5] text-[#0D1B22] placeholder:text-[#6B7E88] border border-[#C9D3CE] focus:border-[#0E6BA8]"
            }`}
          />
        </div>
        <button
          type="submit"
          disabled={cleanZip.length !== 5}
          className="rounded-lg bg-[#0E6BA8] hover:bg-[#0B5587] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-5 py-3 text-sm transition-colors duration-200 shrink-0"
        >
          Check ZIP
        </button>
      </form>

      {/* Coverage Result */}
      {checkedZip && checkedZip.length === 5 && (
        <div className="mt-4">
          {activeEntry ? (
            <div className="rounded-lg bg-[#0C2E26] border border-[#2C7A63]/50 p-4 text-left">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#6BC5A6] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="font-semibold text-white text-base tabular-nums">
                    ZIP {checkedZip} ({activeEntry.city}, WA) is covered 24/7
                  </div>
                  <p className="text-sm text-[#C7DFD7] mt-1 leading-relaxed">
                    {activeEntry.corridor} service area. Call now to connect with an
                    independent local water damage restoration company serving{" "}
                    {activeEntry.city}. Arrival timing is confirmed directly on the
                    call.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold px-4 py-2.5 text-sm tabular-nums transition-colors duration-200"
                    >
                      <Phone className="w-4 h-4" />
                      Call 24/7: {SITE_CONFIG.phoneDisplay}
                    </a>
                    {activeEntry.locationSlug &&
                      isLocationPageLive(activeEntry.locationSlug) && (
                        <Link
                          href={`/locations/${activeEntry.locationSlug}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#A7E2CE] hover:text-white underline underline-offset-4 transition-colors duration-200"
                        >
                          {activeEntry.city} details
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg bg-[#2E1E0F] border border-[#D94E14]/50 p-4 text-left">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#F49363] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white text-sm tabular-nums">
                    {checkedZip.startsWith("98")
                      ? `ZIP ${checkedZip} is outside our primary King County suburban list`
                      : `ZIP ${checkedZip} is outside Washington (King County uses 980xx-982xx)`}
                  </div>
                  <p className="text-sm text-[#E5CFC2] mt-1 leading-relaxed">
                    If your property is in or near King County, WA, you can still call{" "}
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-semibold underline text-white tabular-nums"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>{" "}
                    24/7 to check whether an independent local crew serves your
                    address.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
