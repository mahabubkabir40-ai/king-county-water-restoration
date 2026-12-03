import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { ContentBlock, PageSection, ParsedPage } from "@/lib/content";
import {
  PAGE_IMAGES,
  type PageImageItem,
  SERVICES,
  SITE_CONFIG,
  isLocationPageLive,
} from "@/lib/site-config";
import { stripMarkdownSyntax } from "@/lib/content";

function resolveHref(href: string): { resolved: string; isExternal: boolean } {
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return { resolved: href, isExternal: true };
  }
  if (href.startsWith("/locations/")) {
    const slug = href.replace("/locations/", "").split("#")[0].replace(/\/$/, "");
    if (!isLocationPageLive(slug)) {
      return { resolved: "/contact#zip-checker", isExternal: false };
    }
  }
  return { resolved: href, isExternal: false };
}

export function renderInlineMarkdown(
  text: string,
  darkSurface = false
): React.ReactNode[] {
  const tokenRegex =
    /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\(425\)\s*675-3040)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, rawHref] = linkMatch;
        const { resolved, isExternal } = resolveHref(rawHref);
        const linkClass = darkSurface
          ? "font-semibold text-[#89C8EC] hover:text-white underline decoration-[#89C8EC]/40 underline-offset-4 transition-colors duration-150"
          : "font-semibold text-[#0E6BA8] hover:text-emergency-600 underline decoration-[#0E6BA8]/35 underline-offset-4 transition-colors duration-150";

        if (isExternal) {
          parts.push(
            <a
              key={keyIdx++}
              href={resolved}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {renderInlineMarkdown(label, darkSurface)}
            </a>
          );
        } else {
          parts.push(
            <Link key={keyIdx++} href={resolved} className={linkClass}>
              {renderInlineMarkdown(label, darkSurface)}
            </Link>
          );
        }
      } else {
        parts.push(token);
      }
    } else if (token.startsWith("**")) {
      const inner = token.slice(2, -2);
      if (/^\(425\)\s*675-3040$/.test(inner.trim())) {
        parts.push(
          <a
            key={keyIdx++}
            href={SITE_CONFIG.phoneHref}
            className={
              darkSurface
                ? "font-bold text-[#F9B08A] hover:text-white underline underline-offset-4 tabular-nums transition-colors duration-150"
                : "font-bold text-emergency-600 hover:text-emergency-700 underline underline-offset-4 tabular-nums transition-colors duration-150"
            }
          >
            {inner}
          </a>
        );
      } else {
        parts.push(
          <strong
            key={keyIdx++}
            className={
              darkSurface ? "font-semibold text-white" : "font-semibold text-[#0D1B22]"
            }
          >
            {renderInlineMarkdown(inner, darkSurface)}
          </strong>
        );
      }
    } else if (token.startsWith("*")) {
      parts.push(
        <em key={keyIdx++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith("`")) {
      parts.push(
        <code
          key={keyIdx++}
          className={
            darkSurface
              ? "px-1.5 py-0.5 rounded bg-white/10 text-[#C8DFEC] text-sm tabular-nums"
              : "px-1.5 py-0.5 rounded bg-[#ECEFED] text-[#0D1B22] text-sm tabular-nums"
          }
        >
          {token.slice(1, -1)}
        </code>
      );
    } else {
      parts.push(
        <a
          key={keyIdx++}
          href={SITE_CONFIG.phoneHref}
          className={
            darkSurface
              ? "font-bold text-[#F9B08A] hover:text-white underline underline-offset-4 tabular-nums transition-colors duration-150"
              : "font-bold text-emergency-600 hover:text-emergency-700 underline underline-offset-4 tabular-nums transition-colors duration-150"
          }
        >
          {token}
        </a>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function renderBlock(block: ContentBlock, index: number, dark = false) {
  switch (block.type) {
    case "paragraph":
      return (
        <p
          key={index}
          className={
            dark
              ? "text-[#D4E0E6] text-base leading-[1.7] max-w-[62ch]"
              : "text-[#30424C] text-base leading-[1.7] max-w-[65ch]"
          }
        >
          {renderInlineMarkdown(block.text, dark)}
        </p>
      );

    case "blockquote":
      return (
        <div
          key={index}
          className={
            dark
              ? "border-l-2 border-[#5BB5E5] bg-white/[0.04] px-4 py-3.5 rounded-r-lg text-sm text-[#C8D8E0] flex items-start gap-3 max-w-[62ch]"
              : "border-l-2 border-[#0E6BA8] bg-[#F0F6FA] px-4 py-3.5 rounded-r-lg text-sm text-[#30424C] flex items-start gap-3 max-w-[65ch]"
          }
        >
          <ShieldCheck
            className={`w-4 h-4 shrink-0 mt-0.5 ${
              dark ? "text-[#89C8EC]" : "text-[#0E6BA8]"
            }`}
          />
          <div className="leading-relaxed">
            {renderInlineMarkdown(block.text, dark)}
          </div>
        </div>
      );

    case "ul":
      return (
        <ul key={index} className="space-y-3 max-w-[65ch]">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[#30424C] text-base leading-[1.65]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#0E6BA8] shrink-0 mt-1.5" />
              <span>{renderInlineMarkdown(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol key={index} className="divide-y divide-[#ECEFED] border-y border-[#ECEFED]">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-baseline gap-4 py-4 text-[#30424C] text-base leading-[1.65]"
            >
              <span className="font-display font-bold text-[#0E6BA8] text-base tabular-nums shrink-0 w-6">
                {idx + 1}.
              </span>
              <span className="flex-1 max-w-[62ch]">
                {renderInlineMarkdown(item)}
              </span>
            </li>
          ))}
        </ol>
      );

    case "subheading":
      return (
        <h3
          key={index}
          id={block.id}
          className="font-display text-base font-bold text-[#0D1B22] pt-3"
        >
          {block.text}
        </h3>
      );
  }
}

interface SubGroup {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

function splitSectionSubGroups(blocks: ContentBlock[]): {
  leadBlocks: ContentBlock[];
  subGroups: SubGroup[];
} {
  const leadBlocks: ContentBlock[] = [];
  const subGroups: SubGroup[] = [];
  let current: SubGroup | null = null;

  for (const b of blocks) {
    if (b.type === "subheading") {
      if (current) subGroups.push(current);
      current = { id: b.id, title: b.text, blocks: [] };
    } else if (current) {
      current.blocks.push(b);
    } else {
      leadBlocks.push(b);
    }
  }
  if (current) subGroups.push(current);

  return { leadBlocks, subGroups };
}

function renderSection(section: PageSection) {
  if (section.kind === "tip") {
    return (
      <section
        key={section.id}
        id={section.id}
        className="border-t border-[#DCE2DF] pt-10 first:border-t-0 first:pt-0"
      >
        <div className="bg-[#FBF5F1] border-l-[3px] border-emergency-600 rounded-r-lg px-6 py-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#0D1B22] tracking-[-0.02em]">
            {section.title}
          </h2>
          <div className="space-y-4">
            {section.blocks.map((b, i) => renderBlock(b, i))}
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "faq") {
    return (
      <section
        key={section.id}
        id={section.id}
        className="border-t border-[#DCE2DF] pt-10 first:border-t-0 first:pt-0 space-y-6"
      >
        <h2 className="font-display text-2xl font-bold text-[#0D1B22] tracking-[-0.02em]">
          {section.title}
        </h2>
        <div className="divide-y divide-[#DCE2DF] border-t border-[#DCE2DF]">
          {section.faqs.map((faq, idx) => (
            <div key={idx} className="py-5 space-y-2">
              <h3 className="font-display text-base font-bold text-[#0D1B22]">
                {faq.question}
              </h3>
              <p className="text-[#30424C] text-base leading-[1.7] max-w-[65ch]">
                {renderInlineMarkdown(faq.answer)}
              </p>
            </div>
          ))}
        </div>
        {section.footerNote && (
          <div className="pt-4 border-t border-[#DCE2DF] text-sm text-[#4A5C66] leading-relaxed">
            {renderInlineMarkdown(section.footerNote)}
          </div>
        )}
      </section>
    );
  }

  const { leadBlocks, subGroups } = splitSectionSubGroups(section.blocks);

  return (
    <section
      key={section.id}
      id={section.id}
      className="border-t border-[#DCE2DF] pt-10 first:border-t-0 first:pt-0 space-y-5"
    >
      <h2 className="font-display text-2xl font-bold text-[#0D1B22] tracking-[-0.02em]">
        {section.title}
      </h2>

      {leadBlocks.length > 0 && (
        <div className="space-y-4">
          {leadBlocks.map((b, i) => renderBlock(b, i))}
        </div>
      )}

      {subGroups.length > 0 && (
        <div
          className={`grid gap-x-8 gap-y-6 pt-2 ${
            subGroups.length >= 4 ? "sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {subGroups.map((sg) => (
            <div
              key={sg.id}
              id={sg.id}
              className="border-t border-[#DCE2DF] pt-4 space-y-2.5"
            >
              <h3 className="font-display text-base font-bold text-[#0D1B22]">
                {sg.title}
              </h3>
              <div className="space-y-3">
                {sg.blocks.map((b, i) => renderBlock(b, i))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

interface PageContentRendererProps {
  page: ParsedPage;
  eyebrow: string;
  breadcrumbs: BreadcrumbItem[];
  schemaType: "WebSite" | "Service" | "WebPage" | "AboutPage" | "ContactPage";
  areaServedName?: string;
  postalCodes?: string[];
  heroAside?: React.ReactNode;
  afterIntroSlot?: React.ReactNode;
}

function renderImageFigure(img: PageImageItem, key: string) {
  return (
    <figure
      key={key}
      className="rounded-lg overflow-hidden bg-[#F6F7F5] border border-[#DCE2DF]"
    >
      <img
        src={img.src}
        alt={img.alt}
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="w-full h-56 sm:h-72 object-cover"
      />
      <figcaption className="px-5 py-3.5 text-sm text-[#4A5C66] bg-[#F6F7F5] border-t border-[#DCE2DF] leading-relaxed">
        {img.caption}
      </figcaption>
    </figure>
  );
}

export function PageContentRenderer({
  page,
  eyebrow: _eyebrow,
  breadcrumbs,
  schemaType,
  areaServedName,
  postalCodes,
  heroAside,
  afterIntroSlot,
}: PageContentRendererProps) {
  void _eyebrow;
  const pageUrl = `${SITE_CONFIG.domain}${
    page.frontmatter.slug === "/" ? "" : page.frontmatter.slug
  }`;

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((bc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: bc.name,
        item: `${SITE_CONFIG.domain}${bc.href === "/" ? "" : bc.href}`,
      })),
    },
  ];

  if (schemaType === "WebSite") {
    jsonLdGraph.push(
      {
        "@type": "WebSite",
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
      },
      {
        "@type": "Organization",
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
        logo: `${SITE_CONFIG.domain}/images/logo.png`,
        telephone: SITE_CONFIG.phoneE164,
        areaServed: {
          "@type": "AdministrativeArea",
          name: "King County, WA",
        },
        description: SITE_CONFIG.disclosureShort,
      }
    );
  } else if (schemaType === "Service") {
    const areaServedObj: Record<string, unknown> = areaServedName
      ? {
          "@type": "City",
          name: areaServedName,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "King County, WA",
          },
          ...(postalCodes && postalCodes.length > 0
            ? { postalCode: postalCodes }
            : {}),
        }
      : {
          "@type": "AdministrativeArea",
          name: "King County, WA",
        };

    jsonLdGraph.push({
      "@type": "Service",
      name: page.frontmatter.h1,
      description: page.frontmatter.meta,
      url: pageUrl,
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.brandName,
        telephone: SITE_CONFIG.phoneE164,
        url: SITE_CONFIG.domain,
      },
      areaServed: areaServedObj,
    });
  } else {
    jsonLdGraph.push({
      "@type": schemaType,
      name: page.frontmatter.h1,
      description: page.frontmatter.meta,
      url: pageUrl,
    });
  }

  if (page.allFaqs.length > 0) {
    jsonLdGraph.push({
      "@type": "FAQPage",
      mainEntity: page.allFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: stripMarkdownSyntax(faq.answer),
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": jsonLdGraph,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Commanding Marine Hero */}
      <section className="hero-marine-surface text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14 lg:py-16">
          {/* Breadcrumbs */}
          {breadcrumbs.length > 1 && (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-sm text-[#9BB0BC] mb-5"
            >
              {breadcrumbs.map((bc, idx) => (
                <React.Fragment key={bc.href}>
                  {idx < breadcrumbs.length - 1 ? (
                    <Link
                      href={bc.href}
                      className="hover:text-white transition-colors duration-150"
                    >
                      {bc.name}
                    </Link>
                  ) : (
                    <span className="text-[#89C8EC] font-medium">{bc.name}</span>
                  )}
                  {idx < breadcrumbs.length - 1 && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#5D7584]" />
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          {/* Full-width Architectural Display Headline */}
          <div className="max-w-4xl hero-rise">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.08] text-white">
              {page.frontmatter.h1}
            </h1>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-4">
                {page.introBlocks
                  .filter((b) => b.type !== "blockquote")
                  .map((b, i) => renderBlock(b, i, true))}
              </div>

              {/* Single Primary Hero CTA */}
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold px-6 py-4 text-base sm:text-lg whitespace-nowrap tabular-nums transition-colors duration-200"
                >
                  <Phone className="w-5 h-5 shrink-0" />
                  <span>Call 24/7: {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Hero Right Interactive / Referral Stage */}
            <div className="lg:col-span-5">
              {heroAside ?? (
                <div className="rounded-xl bg-white/[0.05] border border-white/15 p-6 backdrop-blur-sm space-y-4">
                  <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
                    24/7 King County Referral Line
                  </h2>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#F9B08A] tabular-nums tracking-[-0.02em]">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                  <p className="text-sm text-[#C8D8E0] leading-relaxed">
                    Speak with an independent local water damage restoration company
                    serving your King County neighborhood, day or night, weekends and
                    holidays.
                  </p>
                  <ul className="space-y-2 text-sm text-[#D4E0E6] pt-1">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#6BC5A6] shrink-0" />
                      <span>Free referral, zero obligation to hire</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#6BC5A6] shrink-0" />
                      <span>Water extraction, crawl spaces, pipes &amp; sewage</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#6BC5A6] shrink-0" />
                      <span className="tabular-nums">
                        All 60+ suburban King County ZIP codes
                      </span>
                    </li>
                  </ul>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold py-3.5 px-5 text-base transition-colors duration-200"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Tap to Call Now</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {afterIntroSlot}

      {/* Main Editorial Content + Sticky Emergency Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Editorial Column */}
          <main className="lg:col-span-8 bg-white border border-[#DCE2DF] rounded-xl px-5 sm:px-10 py-8 sm:py-12 space-y-10">
            {(() => {
              const pageImages = PAGE_IMAGES[page.frontmatter.page_id] ?? [];
              const imageSlots =
                page.sections.length >= 5
                  ? [0, 2, 4]
                  : page.sections.length >= 3
                  ? [0, 1, 2]
                  : page.sections.length === 2
                  ? [0, 1]
                  : [0];
              return page.sections.map((section, idx) => {
                const slotIdx = imageSlots.indexOf(idx);
                const matchedImage =
                  slotIdx !== -1 ? pageImages[slotIdx] : undefined;
                return (
                  <React.Fragment key={section.id}>
                    {renderSection(section)}
                    {matchedImage &&
                      renderImageFigure(matchedImage, `${section.id}-img`)}
                  </React.Fragment>
                );
              });
            })()}
          </main>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
            {/* Call Box */}
            <div className="rounded-xl bg-[#071A24] text-white p-6 border border-white/10 space-y-4">
              <h2 className="font-display text-xl font-bold leading-snug tracking-[-0.02em]">
                Need Local Water Damage Help Now?
              </h2>
              <p className="text-sm text-[#C8D8E0] leading-relaxed">
                Call our free 24/7 referral line to reach an independent local
                restoration company serving your King County ZIP code.
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold py-3.5 px-4 text-base tabular-nums transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <p className="text-sm text-[#9BB0BC] leading-relaxed">
                {SITE_CONFIG.disclosureShort}
              </p>
            </div>

            {/* Quick Jump */}
            {page.sections.length > 0 && (
              <div className="border-t border-[#DCE2DF] pt-5 space-y-3">
                <h3 className="font-display text-base font-bold text-[#0D1B22]">
                  On this page
                </h3>
                <ul className="space-y-2 text-sm">
                  {page.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="flex items-start gap-2 text-[#4A5C66] hover:text-[#0E6BA8] transition-colors duration-150"
                      >
                        <ChevronRight className="w-4 h-4 text-[#899DA8] shrink-0 mt-0.5" />
                        <span>{sec.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Core Services Nav */}
            <div className="border-t border-[#DCE2DF] pt-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#0D1B22]">
                Water mitigation services
              </h3>
              <ul className="divide-y divide-[#ECEFED] text-sm">
                {SERVICES.map((svc) => {
                  const isCurrent =
                    page.frontmatter.slug === `/services/${svc.slug}`;
                  return (
                    <li key={svc.slug}>
                      <Link
                        href={`/services/${svc.slug}`}
                        className={`block py-2.5 transition-colors duration-150 ${
                          isCurrent
                            ? "text-[#0E6BA8] font-semibold"
                            : "text-[#30424C] hover:text-[#0E6BA8]"
                        }`}
                      >
                        {svc.shortTitle}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
