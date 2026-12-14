import React from "react";
import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  LOCATIONS,
  SERVICES,
  SITE_CONFIG,
  isLocationPageLive,
} from "@/lib/site-config";

const CORRIDORS: Array<{
  name: string;
  items: typeof LOCATIONS;
}> = [
  {
    name: "Snoqualmie Valley & Foothills",
    items: LOCATIONS.filter((l) => l.corridor === "Snoqualmie Valley & Foothills"),
  },
  {
    name: "Southeast King County",
    items: LOCATIONS.filter((l) => l.corridor === "Southeast King County"),
  },
  {
    name: "Eastside & North King County",
    items: LOCATIONS.filter((l) => l.corridor === "Eastside & North King County"),
  },
  {
    name: "South King County",
    items: LOCATIONS.filter((l) => l.corridor === "South King County"),
  },
];

export function Footer() {
  return (
    <footer className="bg-[#06141C] text-[#C8D4DA] border-t border-white/10 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Call */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/images/logo.svg"
                alt="King County Water Restoration logo"
                width={40}
                height={40}
                className="w-10 h-10 rounded-lg shrink-0"
              />
              <div className="leading-tight">
                <div className="font-display font-bold text-white text-base tracking-[-0.02em]">
                  King County Water Restoration
                </div>
                <div className="text-sm text-[#89B4CE]">
                  24/7 Water &amp; Flood Referral Line
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#9BB0BC]">
              {SITE_CONFIG.disclosureShort}
            </p>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold px-4 py-2.5 text-sm tabular-nums transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              <span>Call 24/7: {SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>

          {/* Column 2: Water Services */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">
              Water Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-[#B8C7CF] hover:text-white transition-colors duration-200"
                  >
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources & Trust */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">
              Homeowner Guides
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#B8C7CF] hover:text-white transition-colors duration-200"
                >
                  King County Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/insurance-claims"
                  className="text-[#B8C7CF] hover:text-white transition-colors duration-200"
                >
                  Insurance Claims Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#B8C7CF] hover:text-white transition-colors duration-200"
                >
                  About Our Referral Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#B8C7CF] hover:text-white transition-colors duration-200"
                >
                  24/7 Contact &amp; ZIP Checker
                </Link>
              </li>
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-start gap-2.5 text-sm text-[#9BB0BC]">
              <ShieldCheck className="w-4 h-4 text-[#6BC5A6] shrink-0 mt-0.5" />
              <span>
                Verify any contractor&apos;s registration via the Washington State
                Dept. of Labor &amp; Industries (L&amp;I).
              </span>
            </div>
          </div>

          {/* Column 4: King County Corridors */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#89B4CE]" />
              King County Suburbs
            </h3>
            <div className="space-y-4 text-sm">
              {CORRIDORS.map((corridor) => (
                <div key={corridor.name}>
                  <div className="font-semibold text-white mb-1.5">
                    {corridor.name}
                  </div>
                  <div className="flex flex-wrap gap-x-2 gap-y-1.5 text-[#9BB0BC]">
                    {corridor.items.map((loc, idx) => (
                      <React.Fragment key={loc.slug}>
                        {isLocationPageLive(loc.slug) ? (
                          <Link
                            href={`/locations/${loc.slug}`}
                            className="hover:text-white underline decoration-white/25 underline-offset-4 transition-colors duration-200"
                          >
                            {loc.cityName}
                          </Link>
                        ) : (
                          <Link
                            href="/contact#zip-checker"
                            className="hover:text-white transition-colors duration-200"
                            title={`Check ZIPs (${loc.zips.join(", ")})`}
                          >
                            {loc.cityName}
                          </Link>
                        )}
                        {idx < corridor.items.length - 1 && (
                          <span className="text-white/30">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Legal & Referral Disclosure */}
        <div className="pt-8 text-sm text-[#9BB0BC] space-y-3 leading-relaxed">
          <p className="max-w-5xl">
            <strong className="text-white font-semibold">Referral Disclosure:</strong>{" "}
            King County Water Restoration ({SITE_CONFIG.hostname}) is a free
            24/7 telephone referral service that connects homeowners with
            independent third-party water damage restoration contractors serving
            King County, WA. We do not perform restoration work, provide
            licensed contracting, or act as an insurance company or public
            adjuster. Participating contractors are independent businesses;
            always verify contractor licensing/registration, insurance, and
            written work authorizations directly before authorizing work.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 text-[#7E96A4]">
            <span>
              &copy; {new Date().getFullYear()} King County Water Restoration.
              Serving King County Suburbs &amp; Foothills, WA.
            </span>
            <span className="tabular-nums">
              24/7 Line: {SITE_CONFIG.phoneDisplay}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
