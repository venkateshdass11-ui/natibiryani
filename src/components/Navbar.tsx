"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { trackEvent } from "@/lib/restaurant";
import LiveStatusChip from "@/components/LiveStatusChip";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Order Online", href: "/menu" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Visit", href: "/#visit" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(query.trim() ? `/menu?q=${encodeURIComponent(query.trim())}` : "/menu");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-black/[0.08]">
        {/* Top Row: Brand, Search Bar, Location/Status Pill, Order CTA */}
        <div className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
          <Link
            href="/"
            className="shrink-0 text-[18px] font-extrabold tracking-[-0.02em] text-[var(--accent)]"
            onClick={() => setMenuOpen(false)}
          >
            Bendakaluru Naati Biriyani
          </Link>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-[420px] items-center rounded-lg border border-black/15 bg-white px-3.5 py-1.5 focus-within:border-[var(--accent)]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-black/40 mr-2 shrink-0"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for biryani, ragi mudde, starters..."
              className="w-full text-[13px] text-[var(--text)] placeholder:text-black/45 focus:outline-none"
            />
          </form>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="rounded-lg border border-black/15 px-3 py-1 text-[12px] leading-tight">
              <span className="block text-[10px] text-[var(--text-muted)]">
                Hemmigepura, Bengaluru
              </span>
              <LiveStatusChip variant="light" />
            </div>

            <Link
              href="/order"
              onClick={() => trackEvent("order_click", { source: "navbar" })}
              className="rounded-lg bg-[var(--accent)] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
            >
              Order Now
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/order"
              onClick={() => trackEvent("order_click", { source: "navbar_mobile" })}
              className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-[12px] font-semibold text-white"
            >
              Order
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center text-[var(--accent)]"
            >
              <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                ) : (
                  <path d="M2.5 5.5H15.5M2.5 9H15.5M2.5 12.5H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Second Row: Centered Nav Links (Desktop) */}
        <nav
          aria-label="Global navigation"
          className="hidden md:flex h-[42px] items-center justify-center gap-8 border-t border-black/[0.06] bg-white px-4"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-[var(--accent)] font-semibold"
                    : "text-[var(--text)] hover:text-[var(--accent)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-white pt-[76px] px-6 md:hidden flex flex-col justify-between pb-10"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-5 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-[24px] font-semibold text-[var(--text)] border-b border-black/[0.06] pb-3"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/order"
              onClick={() => {
                setMenuOpen(false);
                trackEvent("order_click", { source: "mobile_drawer" });
              }}
              className="text-[24px] font-semibold text-[var(--accent)] pt-1"
            >
              Order Now ›
            </Link>
          </div>
          <p className="text-[12px] text-[var(--text-muted)]">
            Block 2, Kariyana Palya, Hemmigepura, Bengaluru
          </p>
        </div>
      )}
    </>
  );
}
