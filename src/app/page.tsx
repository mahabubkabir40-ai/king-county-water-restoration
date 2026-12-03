import type { Metadata } from "next";
import { CheckCircle2, Clock, Droplets, ShieldCheck } from "lucide-react";
import { PageContentRenderer } from "@/components/PageContentRenderer";
import { ZipCoverageChecker } from "@/components/ZipCoverageChecker";
import { getPageByFileName } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

const page = getPageByFileName("P01-home.md");

export const metadata: Metadata = {
  title: page.frontmatter.title,
  description: page.frontmatter.meta,
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    title: page.frontmatter.title,
    description: page.frontmatter.meta,
    url: SITE_CONFIG.domain,
  },
};

export default function HomePage() {
  return (
    <PageContentRenderer
      page={page}
      eyebrow="24/7 King County Water Referral • (425) 675-3040"
      breadcrumbs={[{ name: "Home", href: "/" }]}
      schemaType="WebSite"
      heroAside={<ZipCoverageChecker variant="dark" id="zip-checker" />}
      afterIntroSlot={
        <div className="bg-white border-b border-[#DCE2DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#ECEFED] text-sm font-medium text-[#0D1B22]">
              <div className="flex items-center gap-2.5 py-4 sm:px-5 first:sm:pl-0">
                <Clock className="w-4 h-4 text-emergency-600 shrink-0" />
                <span>24/7 live phone connection</span>
              </div>
              <div className="flex items-center gap-2.5 py-4 sm:px-5">
                <Droplets className="w-4 h-4 text-[#0E6BA8] shrink-0" />
                <span>100% water &amp; moisture focused</span>
              </div>
              <div className="flex items-center gap-2.5 py-4 sm:px-5">
                <CheckCircle2 className="w-4 h-4 text-[#1E7A5F] shrink-0" />
                <span className="tabular-nums">60+ King County ZIPs covered</span>
              </div>
              <div className="flex items-center gap-2.5 py-4 sm:px-5 last:sm:pr-0">
                <ShieldCheck className="w-4 h-4 text-[#0E6BA8] shrink-0" />
                <span>Free referral, zero obligation</span>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
