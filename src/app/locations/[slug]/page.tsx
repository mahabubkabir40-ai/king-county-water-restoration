import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDownRight, Phone } from "lucide-react";
import { PageContentRenderer } from "@/components/PageContentRenderer";
import { getPageByFileName } from "@/lib/content";
import { LOCATIONS, SITE_CONFIG } from "@/lib/site-config";

export const dynamicParams = false;

const QUICK_JUMP_SERVICES = [
  { id: "water-extraction", label: "Emergency Water Extraction" },
  { id: "crawlspace-flood", label: "Crawl Space & Basement Floods" },
  { id: "burst-pipe", label: "Burst & Frozen Pipe Cleanup" },
  { id: "sewage-backup", label: "Sewage & Septic Backup Cleanup" },
  { id: "structural-drying", label: "Structural Drying" },
  { id: "moisture-mold", label: "Moisture Inspection & Mold Prevention" },
];

function getLiveLocations() {
  return LOCATIONS.filter((l) => l.wave <= SITE_CONFIG.LIVE_LOCATION_WAVE);
}

export function generateStaticParams() {
  return getLiveLocations().map((loc) => ({
    slug: loc.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const location = getLiveLocations().find((l) => l.slug === params.slug);
  if (!location) {
    return {};
  }
  const page = getPageByFileName(location.fileName);
  const url = `${SITE_CONFIG.domain}/locations/${location.slug}`;

  return {
    title: page.frontmatter.title,
    description: page.frontmatter.meta,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: page.frontmatter.title,
      description: page.frontmatter.meta,
      url,
    },
  };
}

export default function LocationPage({
  params,
}: {
  params: { slug: string };
}) {
  const location = getLiveLocations().find((l) => l.slug === params.slug);
  if (!location) {
    notFound();
  }

  const page = getPageByFileName(location.fileName);

  const heroAside = (
    <div className="rounded-xl bg-white/[0.05] border border-white/15 p-6 backdrop-blur-sm space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
          Covered ZIP Codes in {location.cityName}
        </h2>
        <p className="mt-1.5 text-sm text-[#B8C7CF] tabular-nums">
          {location.corridor} &middot; WA {location.zips.join(", ")}
        </p>
      </div>

      <div className="border-t border-white/10 pt-4">
        <div className="text-sm font-semibold text-[#B8C7CF] mb-2">
          Jump to local services
        </div>
        <div className="divide-y divide-white/10">
          {QUICK_JUMP_SERVICES.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="flex items-center justify-between py-2.5 text-sm font-medium text-[#E5EDF1] hover:text-white transition-colors duration-150"
            >
              <span>{item.label}</span>
              <ArrowDownRight className="w-4 h-4 text-[#89B4CE] shrink-0" />
            </a>
          ))}
        </div>
      </div>

      <a
        href={SITE_CONFIG.phoneHref}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold py-3.5 px-5 text-base tabular-nums transition-colors duration-200"
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>Call 24/7: {SITE_CONFIG.phoneDisplay}</span>
      </a>
    </div>
  );

  return (
    <PageContentRenderer
      page={page}
      eyebrow={`Serving ZIP ${location.zips.join(", ")} • ${location.corridor}`}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: location.displayName, href: `/locations/${location.slug}` },
      ]}
      schemaType="Service"
      areaServedName={location.displayName}
      postalCodes={location.zips}
      heroAside={heroAside}
    />
  );
}
