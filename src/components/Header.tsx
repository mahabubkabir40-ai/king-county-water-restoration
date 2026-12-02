"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import {
  LOCATIONS,
  SERVICES,
  SITE_CONFIG,
  isLocationPageLive,
} from "@/lib/site-config";

type DesktopMenuKey = "services" | "areas" | null;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [activeDesktopMenu, setActiveDesktopMenu] =
    useState<DesktopMenuKey>(null);

  const desktopNavRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAllMenus = useCallback(() => {
    clearCloseTimer();
    setActiveDesktopMenu(null);
    setMobileOpen(false);
    setServicesOpen(false);
    setAreasOpen(false);
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      document.activeElement.blur();
    }
  }, [clearCloseTimer]);

  const openDesktopMenu = useCallback(
    (menu: Exclude<DesktopMenuKey, null>) => {
      clearCloseTimer();
      setActiveDesktopMenu(menu);
    },
    [clearCloseTimer]
  );

  const scheduleDesktopClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveDesktopMenu(null);
    }, 100);
  }, [clearCloseTimer]);

  // Close menus whenever route changes (link click, back/forward navigation)
  useEffect(() => {
    closeAllMenus();
  }, [pathname, closeAllMenus]);

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        desktopNavRef.current &&
        !desktopNavRef.current.contains(event.target as Node)
      ) {
        clearCloseTimer();
        setActiveDesktopMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAllMenus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearCloseTimer();
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [clearCloseTimer, closeAllMenus]);

  const liveLocations = LOCATIONS.filter((l) => isLocationPageLive(l.slug));
  const liveByCorridor = Array.from(
    new Set(liveLocations.map((l) => l.corridor))
  ).map((corridor) => ({
    corridor,
    items: liveLocations.filter((l) => l.corridor === corridor),
  }));

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Main Sticky Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#DCE2DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[76px] gap-4">
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
              onClick={closeAllMenus}
            >
              <img
                src="/images/logo.svg"
                alt="King County Water Restoration logo"
                width={40}
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg shrink-0"
              />
              <div className="leading-tight whitespace-nowrap">
                <div className="font-display font-extrabold text-[#0D1B22] text-[15px] sm:text-[19px] tracking-[-0.025em]">
                  King County
                </div>
                <div className="text-[13px] font-semibold text-[#0E6BA8] tracking-[-0.01em]">
                  Water Restoration
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav
              ref={desktopNavRef}
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#374B56]"
            >
              <Link
                href="/"
                onClick={closeAllMenus}
                className="hover:text-[#0D1B22] transition-colors duration-200"
              >
                Home
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => openDesktopMenu("services")}
                onMouseLeave={scheduleDesktopClose}
              >
                <button
                  type="button"
                  aria-expanded={activeDesktopMenu === "services"}
                  aria-haspopup="menu"
                  onClick={() =>
                    setActiveDesktopMenu((prev) =>
                      prev === "services" ? null : "services"
                    )
                  }
                  className="inline-flex items-center gap-1 hover:text-[#0D1B22] py-2 transition-colors duration-200"
                >
                  Water Services
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C707A] transition-transform duration-200 ${
                      activeDesktopMenu === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  role="menu"
                  className={`${
                    activeDesktopMenu === "services"
                      ? "block"
                      : "hidden"
                  } absolute left-0 top-full pt-2 w-[340px] z-50`}
                >
                  <div className="bg-white rounded-xl shadow-xl border border-[#DCE2DF] p-2">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        role="menuitem"
                        onClick={closeAllMenus}
                        className="block rounded-lg px-3.5 py-2.5 hover:bg-[#F6F7F5] transition-colors duration-150"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-semibold text-[#0D1B22]">
                            {svc.shortTitle}
                          </span>
                          <span className="text-sm text-[#0E6BA8] font-medium shrink-0">
                            {svc.urgencyTag}
                          </span>
                        </div>
                        <p className="text-sm text-[#4A5C66] font-normal mt-0.5 line-clamp-1">
                          {svc.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service Areas Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => openDesktopMenu("areas")}
                onMouseLeave={scheduleDesktopClose}
              >
                <button
                  type="button"
                  aria-expanded={activeDesktopMenu === "areas"}
                  aria-haspopup="menu"
                  onClick={() =>
                    setActiveDesktopMenu((prev) =>
                      prev === "areas" ? null : "areas"
                    )
                  }
                  className="inline-flex items-center gap-1 hover:text-[#0D1B22] py-2 transition-colors duration-200"
                >
                  Service Areas
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C707A] transition-transform duration-200 ${
                      activeDesktopMenu === "areas" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  role="menu"
                  className={`${
                    activeDesktopMenu === "areas"
                      ? "block"
                      : "hidden"
                  } absolute left-0 top-full pt-2 w-80 z-50`}
                >
                  <div className="bg-white rounded-xl shadow-xl border border-[#DCE2DF] p-3 space-y-3 max-h-[75vh] overflow-y-auto">
                    {liveByCorridor.map((group) => (
                      <div key={group.corridor}>
                        <div className="px-2.5 py-1 text-sm font-semibold text-[#4A5C66] flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0E6BA8]" />
                          <span>{group.corridor}</span>
                        </div>
                        <div className="mt-1 space-y-0.5">
                          {group.items.map((loc) => (
                            <Link
                              key={loc.slug}
                              href={`/locations/${loc.slug}`}
                              role="menuitem"
                              onClick={closeAllMenus}
                              className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#0D1B22] hover:bg-[#F6F7F5] transition-colors duration-150"
                            >
                              <span>{loc.displayName}</span>
                              <span className="text-sm text-[#4A5C66] tabular-nums">
                                {loc.zips[0]}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="border-t border-[#ECEFED] pt-2">
                      <Link
                        href="/#areas-served"
                        role="menuitem"
                        onClick={closeAllMenus}
                        className="block rounded-lg px-2.5 py-2 text-sm font-semibold text-[#0E6BA8] hover:bg-[#F0F6FA] transition-colors duration-150"
                      >
                        View all King County areas &amp; ZIP checker &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <Link
                href="/insurance-claims"
                onClick={closeAllMenus}
                className="hover:text-[#0D1B22] transition-colors duration-200"
              >
                Insurance Guide
              </Link>
              <Link
                href="/about"
                onClick={closeAllMenus}
                className="hover:text-[#0D1B22] transition-colors duration-200"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={closeAllMenus}
                className="hover:text-[#0D1B22] transition-colors duration-200"
              >
                Contact
              </Link>
            </nav>

            {/* Primary Click-to-Call CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-emergency-600 hover:bg-emergency-700 text-white font-semibold px-3.5 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base whitespace-nowrap tabular-nums transition-colors duration-200"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">Call 24/7</span>
                <span className="hidden sm:inline">
                  Call 24/7: {SITE_CONFIG.phoneDisplay}
                </span>
              </a>

              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => {
                  if (mobileOpen) {
                    closeAllMenus();
                  } else {
                    setMobileOpen(true);
                  }
                }}
                className="lg:hidden inline-flex items-center justify-center p-2 sm:p-2.5 rounded-lg border border-[#DCE2DF] text-[#0D1B22] hover:bg-[#F6F7F5] transition-colors duration-200 shrink-0"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto pb-24">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2 text-sm font-semibold text-slate-800">
              <Link
                href="/"
                onClick={closeAllMenus}
                className="block px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50"
                >
                  <span>Water Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {servicesOpen && (
                  <div className="pl-4 mt-1 space-y-1 border-l-2 border-sky-200 ml-3">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        onClick={closeAllMenus}
                        className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50"
                      >
                        {svc.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  aria-expanded={areasOpen}
                  onClick={() => setAreasOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50"
                >
                  <span>Service Areas</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      areasOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {areasOpen && (
                  <div className="pl-4 mt-1 space-y-1 border-l-2 border-sky-200 ml-3">
                    {liveLocations.map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        onClick={closeAllMenus}
                        className="block px-3 py-1.5 rounded-lg text-slate-700 hover:bg-slate-50"
                      >
                        {loc.displayName}
                      </Link>
                    ))}
                    <Link
                      href="/#areas-served"
                      onClick={closeAllMenus}
                      className="block px-3 py-1.5 rounded-lg text-sky-700 font-semibold hover:bg-sky-50"
                    >
                      All King County Areas &rarr;
                    </Link>
                  </div>
                )}
              </div>
              <Link
                href="/insurance-claims"
                onClick={closeAllMenus}
                className="block px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                Insurance Guide
              </Link>
              <Link
                href="/about"
                onClick={closeAllMenus}
                className="block px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={closeAllMenus}
                className="block px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                Contact &amp; ZIP Checker
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
