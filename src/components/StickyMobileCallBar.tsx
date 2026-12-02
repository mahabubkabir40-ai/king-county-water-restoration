import React from "react";
import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function StickyMobileCallBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#06141C]/95 backdrop-blur-md border-t border-white/10 px-4 py-2.5">
      <a
        href={SITE_CONFIG.phoneHref}
        className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold py-3 px-4 text-sm sm:text-base whitespace-nowrap tabular-nums transition-colors duration-200"
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>Call 24/7: {SITE_CONFIG.phoneDisplay}</span>
      </a>
    </div>
  );
}
