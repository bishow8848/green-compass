"use client";

import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, useCallback } from "react";
import { useSession, signOut } from "next-auth/react";
import { Mountain, Menu, X, User, LogOut, ChevronDown, Search } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { Collapse, MotionLink } from "@/components/motion";
import type { NavMenu, NavMenuGroup } from "@/lib/nav-menu";
import { HeaderMegaMenu } from "./HeaderMegaMenu";

interface CategoryNav {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
}

/** The dropdowns' trips, fetched once per visit (app/api/nav-menu). */
let menuRequest: Promise<NavMenu> | null = null;
function loadNavMenu(): Promise<NavMenu> {
  menuRequest ??= fetch("/api/nav-menu")
    .then((res) => {
      if (!res.ok) throw new Error(`Menu request failed: ${res.status}`);
      return res.json() as Promise<NavMenu>;
    })
    .catch((err) => {
      // Let the next hover or tap try again.
      menuRequest = null;
      throw err;
    });
  return menuRequest;
}

/** Capitalizes the first letter of each word in a user's name. */
function titleCaseName(name: string | null | undefined): string {
  if (!name) return "";
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/** First word of the name, title-cased. The header shows only this — never the
 *  full name or the email — so the account row stays narrow in the top bar. */
function firstNameOnly(name: string | null | undefined): string {
  return titleCaseName(name).split(" ")[0] || "";
}

export function Header({
  categories,
  siteLogo,
  navigation,
  menuCategories,
  menuHubs,
  topBarContent,
}: {
  categories?: CategoryNav[];
  siteLogo?: string | null;
  navigation?: { label: string; href: string }[];
  /** Slugs of the categories whose nav item opens a dropdown. */
  menuCategories?: string[];
  /**
   * Region hub pages by category slug (lib/region-pages.ts). Rendered on
   * the server in the mobile menu, so every page links to them before the
   * dropdown's trip list has loaded.
   */
  menuHubs?: Record<string, { label: string; href: string }[]>;
  topBarContent?: string | null;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  // Remember the active mega-menu region per nav href, so each dropdown
  // reopens on the region the visitor was last looking at.
  const [megaRegions, setMegaRegions] = useState<Record<string, string | null>>({});
  // Mobile menu: which region's treks are expanded inside a category. A single
  // value keeps it accordion-style (only one region open at a time).
  const [mobileRegion, setMobileRegion] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
  // Root of the sticky header — used to anchor the full-width mega menu panel
  // and to move focus between the nav trigger and the panel.
  const headerRef = useRef<HTMLDivElement | null>(null);
  // Measured horizontal bounds for the mega menu: from the first nav item
  // (left) to just before the auth actions (right).
  const navRef = useRef<HTMLElement | null>(null);
  const authRef = useRef<HTMLDivElement | null>(null);
  const [megaBox, setMegaBox] = useState<{ left: number; width: number } | null>(null);
  // The dropdowns' trips: null until someone reaches for the menu.
  const [menu, setMenu] = useState<NavMenu | null>(null);
  const [menuFailed, setMenuFailed] = useState(false);
  const loadMenu = useCallback(() => {
    loadNavMenu().then(
      (loaded) => {
        setMenu(loaded);
        setMenuFailed(false);
      },
      () => setMenuFailed(true)
    );
  }, []);
  // Scroll tracking with hysteresis + rAF throttling.
  // Wide gap (30px to leave the top, 100px to re-enter) means a scroll
  // position hovering anywhere in between can't cause rapid toggling.
  // rAF coalesces bursts of scroll events into one state check per frame.
  const tickingRef = useRef(false);

  useEffect(() => {
    function evaluate() {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 30 : y > 100));
      tickingRef.current = false;
    }
    function handleScroll() {
      if (!tickingRef.current) {
        tickingRef.current = true;
        requestAnimationFrame(evaluate);
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    evaluate();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when hovering away
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleDropdownEnter(href: string) {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    if (!menu) loadMenu();
    setHoveredDropdown(href);
  }

  function handleDropdownLeave() {
    dropdownTimeoutRef.current = setTimeout(() => {
      setHoveredDropdown(null);
    }, 150);
  }

  // Close the mega menu and return keyboard focus to the nav trigger for
  // `href` (used by the Escape key inside the mega menu panel).
  function closeMegaMenuAndFocusTrigger(href: string) {
    setHoveredDropdown(null);
    requestAnimationFrame(() => {
      headerRef.current
        ?.querySelector<HTMLElement>(`[data-mega-trigger][data-href="${CSS.escape(href)}"]`)
        ?.focus();
    });
  }

  // Measure the mega menu's horizontal extent: it starts at the left edge of
  // the first nav item and ends just before the auth actions (sign in/sign up
  // or the user chip), never overlapping them. Coordinates are relative to the
  // sticky header root, which is the panel's containing block.
  const measureMegaBox = useCallback(() => {
    const root = headerRef.current;
    const nav = navRef.current;
    if (!root || !nav) return;
    const rootRect = root.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    const authRect = authRef.current?.getBoundingClientRect();
    const left = navRect.left - rootRect.left;
    const gap = 12;
    const rightBound = authRect
      ? authRect.left - rootRect.left - gap
      : navRect.right - rootRect.left;
    const width = Math.max(rightBound - left, 320);
    setMegaBox((prev) =>
      prev && Math.abs(prev.left - left) < 1 && Math.abs(prev.width - width) < 1
        ? prev
        : { left, width }
    );
  }, []);

  // Measured when a dropdown opens (below) and whenever the viewport resizes;
  // not on mount, where it would lay the whole page out mid-hydration.
  useEffect(() => {
    window.addEventListener("resize", measureMegaBox);
    return () => window.removeEventListener("resize", measureMegaBox);
  }, [measureMegaBox]);

  // Re-measure whenever a dropdown opens so the panel is always correctly
  // placed (header height can change between expanded and compact states).
  useEffect(() => {
    if (hoveredDropdown) measureMegaBox();
  }, [hoveredDropdown, measureMegaBox]);

  // While a dropdown is open, re-measure on scroll so the panel width/left
  // track the header as it collapses from expanded (with top bar) to compact.
  // The panel's own transition then animates the change smoothly instead of
  // staying at the stale expanded-header width.
  useEffect(() => {
    if (!hoveredDropdown) return;
    let raf = 0;
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measureMegaBox);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [hoveredDropdown, measureMegaBox]);

  // Close mobile menu on route change
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsMenuOpen(false);
      setHoveredDropdown(null);
      setMobileRegion(null);
    }, 0);
    return () => clearTimeout(timeout);
  }, [pathname]);

  // Lock background scroll while the mobile drawer is open, and let Escape close it.
  useEffect(() => {
    if (!isMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsMenuOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Build nav items — always include published categories, merge with saved navigation
  const categoryNavItems = (categories && categories.length > 0
    ? categories.map((cat) => ({ label: cat.name, href: `/${cat.slug}` }))
    : [{ label: "Treks", href: "/treks" }]
  ) as { label: string; href: string }[];

  const extraNavItems = (navigation && navigation.length > 0
    ? navigation.filter((n: { label: string; href: string }) => !n.href.startsWith("/treks") && !categories?.some((c) => `/${c.slug}` === n.href))
    : [
        { label: "Blog", href: "/blog" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ]
  ) as { label: string; href: string }[];

  const navItems = [...categoryNavItems, ...extraNavItems];

  function isNavItemActive(href: string): boolean {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const slugOf = (href: string) => href.replace(/^\//, "");

  function hasMenu(href: string): boolean {
    return menuCategories?.includes(slugOf(href)) ?? false;
  }

  /** The region groups of a nav item's dropdown; empty until the menu has loaded. */
  function menuGroups(href: string): NavMenuGroup[] {
    return menu?.[slugOf(href)] ?? [];
  }

  // The "tall, logo spans both rows" layout only ever applies when there IS
  // a top bar to share space with, only on desktop (lg+ where the top bar is
  // shown), and only while at the top of the page. Mobile always gets the
  // normal compact header — even when not scrolled. The width is left to the
  // stylesheet (every expanded style is `lg:`), so the server already sends
  // the header at its final height and nothing below it moves on load.
  const showExpanded = Boolean(topBarContent) && !isScrolled;

  const logoContent = siteLogo ? (
    <span className="relative block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_192/${siteLogo}`}
        alt="Green Compass Treks"
        width={240}
        height={160}
        decoding="async"
        className={`h-10 max-w-[140px] object-contain transition-all duration-300 ease-out ${
          showExpanded ? "lg:h-24 lg:max-w-[240px]" : ""
        }`}
      />
      {/* Worn at festivals (app/festival.css). */}
      <span className="festival-logo" aria-hidden="true" />
    </span>
  ) : (
    <div className={`flex items-center gap-2 font-bold tracking-tight text-primary text-xl transition-all duration-300 ease-out ${showExpanded ? "lg:text-3xl" : ""}`}>
      <Mountain className={`h-7 w-7 transition-all duration-300 ease-out ${showExpanded ? "lg:h-10 lg:w-10" : ""}`} strokeWidth={2.25} />
      <span>Green Compass Treks</span>
    </div>
  );

  // Opens the /search page. Leads the auth actions, so it sits on the right:
  // before Login / the account chip on desktop, beside the menu button on mobile.
  const searchLink = (
    <Link
      href="/search"
      title="Search"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-surface-alt hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:h-9 lg:w-9 lg:rounded-full ${
        isNavItemActive("/search") ? "text-primary" : "text-slate-600"
      }`}
    >
      <Search className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">Search treks and tours</span>
    </Link>
  );

  // Nav is absolutely centered within its row, independent of how wide the
  // logo or the auth actions are — this is what keeps it dead-center in
  // both the expanded (with top bar) and compact (scrolled) layouts.
  const desktopNav = (
    <nav ref={navRef} className="relative ml-14 hidden items-center gap-1 lg:flex">
      {navItems.map((item) => {
        const hasDropdown = hasMenu(item.href);
        const isHovered = hoveredDropdown === item.href;
        const isActive = isNavItemActive(item.href);

        if (!hasDropdown) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative rounded-lg px-3.5 py-2 text-[14.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                isActive ? "text-primary" : "text-slate-600 hover:text-primary"
              }`}
            >
              {item.label}
              <span
                className={`pointer-events-none absolute inset-x-3 bottom-1 h-px bg-primary transition-transform duration-200 ease-out ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          );
        }

        return (
          <div
            key={item.href}
            className="relative"
            onMouseEnter={() => handleDropdownEnter(item.href)}
            onMouseLeave={handleDropdownLeave}
            onFocus={() => handleDropdownEnter(item.href)}
            onBlur={(e) => {
              // Keep the menu open when focus moves into the mega panel,
              // which lives under the header root rather than under this item.
              if (
                !e.currentTarget.contains(e.relatedTarget as Node) &&
                !headerRef.current?.contains(e.relatedTarget as Node)
              ) {
                handleDropdownLeave();
              }
            }}
          >
            <Link
              href={item.href}
              data-mega-trigger="true"
              data-href={item.href}
              onClick={() => setHoveredDropdown(null)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setHoveredDropdown(null);
                  // Focus the trigger link
                  (e.currentTarget as HTMLElement).focus();
                }
                if (e.key === "ArrowDown" && isHovered) {
                  e.preventDefault();
                  // Focus the first region tab in the mega menu
                  headerRef.current
                    ?.querySelector<HTMLElement>("[data-mega-panel] [data-region-tab]")
                    ?.focus();
                }
              }}
              aria-expanded={isHovered}
              aria-haspopup="true"
              className={`group inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-[14.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                isActive ? "text-primary" : "text-slate-600 hover:text-primary"
              }`}
            >
              {item.label}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${isHovered ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
              <span
                className={`pointer-events-none absolute inset-x-3 bottom-1 h-px bg-primary transition-transform duration-200 ease-out ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          </div>
        );
      })}
    </nav>
  );

  // Derive the single mega-menu panel from whichever nav item is hovered.
  // Only items backed by region/trek data get a panel; the rest are plain links.
  const megaItem = navItems.find((n) => n.href === hoveredDropdown) ?? null;
  const megaGroups = megaItem ? menuGroups(megaItem.href) : [];
  const megaOpen = Boolean(megaItem && megaGroups.length > 0);

  const megaMenuPanel = megaItem && megaOpen ? (
    <HeaderMegaMenu
      key="mega-menu"
      label={megaItem.label}
      href={megaItem.href}
      groups={megaGroups}
      hubs={menuHubs?.[slugOf(megaItem.href)]}
      activeRegion={megaRegions[megaItem.href] ?? null}
      onRegionChange={(region) =>
        setMegaRegions((prev) => ({ ...prev, [megaItem.href]: region }))
      }
      onNavigate={() => setHoveredDropdown(null)}
      onEscape={() => closeMegaMenuAndFocusTrigger(megaItem.href)}
      pathname={pathname}
      onMouseEnter={() => handleDropdownEnter(megaItem.href)}
      onMouseLeave={handleDropdownLeave}
      left={megaBox?.left ?? 0}
      width={megaBox?.width ?? 320}
    />
  ) : null;

  // Initial shown in the avatar circle, taken from the first name so it matches
  // the label beside it; the email is only a fallback for a nameless account.
  const userInitial = (firstNameOnly(session?.user?.name) || session?.user?.email || "?")
    .trim()
    .charAt(0)
    .toUpperCase();

  const authActions = (
    <div ref={authRef} className="ml-auto flex items-center gap-4">
      {searchLink}
      {session?.user ? (
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-xl px-1.5 py-1.5 transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[15px] font-bold text-primary">
              {userInitial}
            </span>
            <span className="block max-w-[120px] truncate text-left text-[15px] font-semibold text-foreground">
              {firstNameOnly(session.user.name) || "Your account"}
            </span>
          </Link>
          <button
            onClick={() => signOut()}
            aria-label="Sign out"
            title="Sign out"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-surface-alt hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      ) : (
        <MotionLink
          href="/login"
          lift={1}
          className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[14px] font-medium text-white shadow-sm transition-[background-color,box-shadow] duration-200 hover:bg-primary-dark hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 lg:flex"
        >
          <User className="h-4 w-4" />
          Login
        </MotionLink>
      )}
    </div>
  );

  const mobileMenuButton = (
    <button
      onClick={() => {
        if (!isMenuOpen) loadMenu();
        setIsMenuOpen(!isMenuOpen);
      }}
      onPointerDown={loadMenu}
      className="ml-1 -mr-2 rounded-lg p-2.5 text-slate-600 transition-colors hover:bg-surface-alt active:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:hidden"
      aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      aria-expanded={isMenuOpen}
      aria-controls="mobile-menu"
    >
      <span className="relative block h-6 w-6">
        {([
          [Menu, !isMenuOpen, "rotate-90"],
          [X, isMenuOpen, "-rotate-90"],
        ] as const).map(([Icon, shown, away], i) => (
          <Icon
            key={i}
            className={`absolute inset-0 h-6 w-6 transition duration-200 ${shown ? "" : `${away} scale-60 opacity-0`}`}
            aria-hidden="true"
          />
        ))}
      </span>
    </button>
  );

  return (
    <div
      ref={headerRef}
      // The pointer reaching the header is the first sign the menu is wanted.
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") loadMenu();
      }}
      data-header-root="true"
      data-pdf-hide=""
      className={`relative sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-black/5 bg-white/85 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_4px_16px_-4px_rgba(0,0,0,0.08)] backdrop-blur-md"
          : "border-transparent bg-white"
      }`}
    >
      {/* One row: logo, nav, actions. Expanded (lg+), the logo spans a second
          row above it, which holds the top bar. */}
      <div
        className={`relative mx-auto flex max-w-7xl items-center px-4 py-2.5 sm:px-6 lg:px-8 ${
          showExpanded ? "lg:grid lg:grid-cols-[auto_1fr] lg:items-stretch lg:gap-x-6 lg:py-0" : ""
        }`}
      >
        <Link
          href="/"
          // On the home page, prefetching it from itself is a wasted download
          // and parse during page load; elsewhere it prefetches as usual.
          prefetch={pathname === "/" ? false : undefined}
          className={`flex shrink-0 items-center gap-2 focus-visible:outline-none ${showExpanded ? "lg:row-span-2 lg:py-2" : ""}`}
        >
          {logoContent}
        </Link>

        {/* Top bar (announcement content) — hidden on mobile, shown from lg up */}
        {showExpanded && (
          <div className="hidden items-center justify-end border-b border-slate-100 py-1.5 lg:flex">
            <div
              className="flex flex-wrap items-center justify-end gap-x-3 gap-y-0.5 text-[11.5px] leading-relaxed text-text-muted [&_p]:my-0 [&_a]:font-medium [&_a]:text-primary [&_a]:transition-opacity [&_a]:hover:opacity-75"
              dangerouslySetInnerHTML={{ __html: topBarContent || "" }}
            />
          </div>
        )}

        <div className={`relative flex flex-1 items-center ${showExpanded ? "lg:py-3.5" : ""}`}>
          {desktopNav}
          {authActions}
          {mobileMenuButton}
        </div>
      </div>

      {/* Mega menu — full-width panel shown below the header on hover (desktop) */}
      <AnimatePresence>{megaMenuPanel}</AnimatePresence>

      {/* Mobile backdrop — dims the page and closes the drawer on tap */}
      <div
        className={`fixed inset-0 z-[55] bg-slate-900/50 backdrop-blur-[2px] transition-[opacity,visibility] duration-300 lg:hidden ${
          isMenuOpen ? "" : "invisible opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation drawer — full-screen overlay, page scroll is locked while open */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        inert={!isMenuOpen}
        className={`fixed inset-0 z-[60] flex h-[100dvh] w-screen flex-col overflow-y-auto bg-white transition-[translate,visibility] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
          isMenuOpen ? "" : "invisible -translate-y-full"
        }`}
      >
        <div
          className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-3"
          style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
        >
          <Link href="/" prefetch={pathname === "/" ? false : undefined} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 focus-visible:outline-none">
            {siteLogo ? (
              <span className="relative block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_192/${siteLogo}`}
                  alt="Green Compass Treks"
                  width={240}
                  height={160}
                  decoding="async"
                  className="h-10 max-w-[140px] object-contain"
                />
                <span className="festival-logo" aria-hidden="true" />
              </span>
            ) : (
              <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-primary">
                <Mountain className="h-7 w-7" strokeWidth={2.25} aria-hidden="true" />
                <span>Green Compass Treks</span>
              </div>
            )}
          </Link>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="rounded-full p-2.5 text-slate-500 transition hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 active:scale-90 active:rotate-90"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {session?.user && (
          <Link
            href="/dashboard"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 transition-colors hover:bg-surface-alt"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[15px] font-bold text-primary">
              {userInitial}
            </span>
            <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-foreground">
              {firstNameOnly(session.user.name) || "Your account"}
            </span>
          </Link>
        )}

        <nav
          aria-label="Mobile"
          className="flex flex-col gap-0.5 px-3 py-3"
          style={{ paddingBottom: "max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem))" }}
        >
          {navItems.map((item, index) => {
            const groupedTreks = menuGroups(item.href);
            const hasDropdown = hasMenu(item.href);
            const isOpen = hoveredDropdown === `mobile-${item.href}`;
            const isActive = isNavItemActive(item.href);

            return (
              // Rows fade down one after another each time the drawer opens.
              <div
                key={item.href}
                className={`transition-[opacity,translate] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isMenuOpen ? "duration-400" : "-translate-y-2.5 opacity-0 duration-100"
                }`}
                style={{ transitionDelay: isMenuOpen ? `${120 + index * 35}ms` : undefined }}
              >
                {hasDropdown ? (
                  <>
                    <div
                      className={`flex items-center justify-between rounded-xl transition-colors ${
                        isActive ? "bg-primary/5" : ""
                      }`}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex-1 px-3 py-3.5 text-[15px] font-medium ${isActive ? "text-primary" : "text-slate-700"}`}
                      >
                        {item.label}
                      </Link>
                      <button
                        onClick={() => {
                          if (isOpen) setMobileRegion(null);
                          else if (!menu) loadMenu();
                          setHoveredDropdown(isOpen ? null : `mobile-${item.href}`);
                        }}
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isOpen}
                        className="mr-1 rounded-lg p-3 text-slate-500 transition-colors hover:bg-surface-alt active:bg-surface-alt"
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>

                    {/* Level 1 — region list (only regions, collapsed) */}
                    <Collapse open={isOpen}>
                      <div>
                        <div className="ml-4 mt-1 space-y-0.5 border-l border-slate-100 py-1 pl-3">
                          {/* Until the trip list loads, real links rather than a
                              "Loading…" placeholder: the region hubs and the
                              whole category. They are in the server HTML, so
                              search engines find them on every page. */}
                          {!menu && (
                            <>
                              {(menuHubs?.[slugOf(item.href)] ?? []).map((hub) => (
                                <Link
                                  key={hub.href}
                                  href={hub.href}
                                  onClick={() => setIsMenuOpen(false)}
                                  className="block rounded-lg px-3 py-2.5 text-[14px] font-semibold text-slate-700 transition-colors hover:bg-surface-alt hover:text-primary"
                                >
                                  {hub.label}
                                </Link>
                              ))}
                              <Link
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="block rounded-lg px-3 py-2.5 text-[14px] font-semibold text-primary transition-colors hover:bg-surface-alt"
                              >
                                All {item.label.toLowerCase()}
                              </Link>
                              {menuFailed && (
                                <p className="px-3 py-2.5 text-[13px] text-slate-500" role="status">
                                  The trip list could not be loaded.
                                </p>
                              )}
                            </>
                          )}
                          {groupedTreks.map((group) => {
                            const regionKey = `${item.href}:${group.region}`;
                            const regionOpen = mobileRegion === regionKey;
                            return (
                              <div key={group.region}>
                                <button
                                  type="button"
                                  onClick={() => setMobileRegion(regionOpen ? null : regionKey)}
                                  aria-expanded={regionOpen}
                                  className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-[14px] font-semibold text-slate-700 transition-colors hover:bg-surface-alt hover:text-primary active:bg-surface-alt"
                                >
                                  <span className="min-w-0 truncate">{group.region}</span>
                                  <ChevronDown
                                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                                      regionOpen ? "rotate-180 text-primary" : ""
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>

                                {/* Level 2 — treks for this region */}
                                <Collapse open={regionOpen}>
                                  <div>
                                    <div className="space-y-0.5 pb-1 pl-3">
                                      {group.treks.map((trek) => {
                                        const trekHref = `/${item.href.replace(/^\//, "")}/${trek.slug}`;
                                        const isTrekActive = pathname === trekHref;
                                        return (
                                          <Link
                                            key={trek.id}
                                            href={trekHref}
                                            onClick={() => {
                                              setHoveredDropdown(null);
                                              setMobileRegion(null);
                                              setIsMenuOpen(false);
                                            }}
                                            className={`block rounded-lg px-3 py-2.5 text-[14.5px] transition-colors hover:bg-surface-alt hover:text-primary ${
                                              isTrekActive ? "bg-primary/10 font-semibold text-primary" : "text-slate-600"
                                            }`}
                                          >
                                            {trek.title}
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </Collapse>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </Collapse>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block rounded-xl px-3 py-3.5 text-[15px] font-medium transition-colors hover:bg-surface-alt hover:text-primary ${
                      isActive ? "bg-primary/5 text-primary" : "text-slate-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}

          <div
            className={`mt-3 border-t border-slate-100 pt-3 transition-[opacity,translate] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              isMenuOpen ? "duration-400" : "-translate-y-2.5 opacity-0 duration-100"
            }`}
            style={{ transitionDelay: isMenuOpen ? `${120 + navItems.length * 35}ms` : undefined }}
          >
            {session?.user ? (
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  signOut();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-3.5 text-left text-[15px] font-medium text-slate-700 transition-colors hover:bg-surface-alt active:bg-surface-alt"
              >
                <LogOut className="h-5 w-5 text-slate-500" />
                Sign Out
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark active:bg-primary-dark"
              >
                <User className="h-4.5 w-4.5" />
                Login
              </Link>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}
