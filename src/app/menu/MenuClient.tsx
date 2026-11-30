"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import restaurantData from "@/data/restaurant.json";
import { trackEvent } from "@/lib/restaurant";

export default function MenuClient() {
  const { menuCategories } = restaurantData;
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    trackEvent("menu_view");
  }, []);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 108;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div className="bg-[var(--bg-alt)] min-h-screen pb-20">
      {/* Header */}
      <section className="bg-[var(--bg-alt)] py-14 md:py-20 px-4 md:px-6 text-center">
        <div className="mx-auto max-w-[980px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] mb-2">
            FULL MENU
          </p>
          <h1 className="text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.015em]">
            Crafted fresh every day.
          </h1>
          <p className="mt-3 text-[21px] text-[var(--text-muted)]">
            {restaurantData.brand.priceRange} · Served hot in Hemmigepura.
          </p>

          {/* Search */}
          <div className="mt-7 max-w-[420px] mx-auto">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biryani, ragi mudde, pepper chicken..."
              className="w-full rounded-[980px] bg-white px-5 py-2.5 text-[15px] text-[var(--text)] placeholder:text-[var(--text-muted)] border border-black/[0.08] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>
      </section>

      {/* Sticky Category Tabs */}
      <div className="sticky top-[56px] z-30 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[#231a14]/10">
        <div className="mx-auto max-w-[980px] px-4 md:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar py-3">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => scrollToCategory(cat.id)}
              className={`shrink-0 rounded-[980px] px-4 py-1.5 text-[14px] font-medium transition-colors ${
                activeCategory === cat.id
                  ? "bg-[#1d1d1f] text-white"
                  : "bg-[var(--bg-alt)] text-[var(--text)] hover:bg-black/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Categories */}
      <div className="mx-auto max-w-[980px] px-4 md:px-6 pt-10 space-y-16">
        {menuCategories.map((cat) => {
          const filteredItems = cat.items.filter(
            (item) =>
              !normalizedQuery ||
              item.name.toLowerCase().includes(normalizedQuery) ||
              item.description.toLowerCase().includes(normalizedQuery)
          );

          if (filteredItems.length === 0) return null;

          return (
            <section key={cat.id} id={cat.id} className="scroll-mt-28">
              <div className="mb-6">
                <h2 className="text-[32px] md:text-[40px] font-semibold tracking-[-0.015em]">
                  {cat.name}
                </h2>
                <p className="mt-1 text-[17px] text-[var(--text-muted)]">
                  {cat.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white p-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#f7f7f7]">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="pt-3.5 px-1">
                        <span
                          title={item.nonVeg ? "Non-vegetarian" : "Vegetarian"}
                          aria-label={item.nonVeg ? "Non-vegetarian" : "Vegetarian"}
                          className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border mb-2 ${
                            item.nonVeg
                              ? "border-red-600"
                              : "border-emerald-600"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.nonVeg ? "bg-red-600" : "bg-emerald-600"
                            }`}
                          />
                        </span>
                        <h3 className="text-[16px] font-bold leading-snug text-[var(--text)] line-clamp-2">
                          {item.name}
                        </h3>
                      </div>
                    </div>

                    <div className="pt-4 px-1 pb-1 flex items-center justify-between">
                      <span className="text-[16px] font-bold text-[var(--text)]">
                        ₹{item.price}
                      </span>
                      <Link
                        href="/order"
                        className="rounded-lg bg-[var(--accent)] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
                      >
                        View
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        {/* Bottom Order CTA */}
        <div className="rounded-[28px] bg-[var(--bg-dark-elevated)] text-white p-8 md:p-12 text-center">
          <h2 className="text-[28px] md:text-[36px] font-semibold">
            Ready to order?
          </h2>
          <p className="mt-2 text-[17px] text-[#a1a1a6]">
            Order via Swiggy, Zomato, WhatsApp, or call us directly.
          </p>
          <div className="mt-6">
            <Link
              href="/order"
              className="inline-block rounded-[980px] bg-[var(--accent)] px-[22px] py-[11px] text-[17px] text-white hover:bg-[var(--accent-hover)] transition-colors"
            >
              Order now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
