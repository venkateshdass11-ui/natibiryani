"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import restaurantData from "@/data/restaurant.json";
import { trackEvent } from "@/lib/restaurant";

type Branch = (typeof restaurantData.branches)[number];

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function MenuClient() {
  const { menuCategories, branches } = restaurantData;
  const [selectedBranchId, setSelectedBranchId] = useState<string>(branches[0].id);
  const [pincode, setPincode] = useState("");
  const [locationMessage, setLocationMessage] = useState<string>("");
  const [locating, setLocating] = useState(false);

  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    trackEvent("menu_view");
    const params = new URLSearchParams(window.location.search);
    const urlBranch = params.get("branch");
    const savedBranch = localStorage.getItem("selectedBranchId");
    const initial = urlBranch || savedBranch;
    if (initial && branches.some((b) => b.id === initial)) {
      setSelectedBranchId(initial);
    }
  }, [branches]);

  const selectBranch = (branchId: string, message?: string) => {
    setSelectedBranchId(branchId);
    localStorage.setItem("selectedBranchId", branchId);
    const url = new URL(window.location.href);
    url.searchParams.set("branch", branchId);
    window.history.replaceState({}, "", url.toString());
    if (message !== undefined) {
      setLocationMessage(message);
    }
  };

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setLocationMessage("Please enter a valid 6-digit Bengaluru pincode.");
      return;
    }
    const matched = branches.find((b) =>
      b.serviceablePincodes.includes(cleaned)
    );
    if (matched) {
      selectBranch(
        matched.id,
        `Pincode ${cleaned} → Directed to ${matched.name} (${matched.pincode}) branch.`
      );
    } else {
      setLocationMessage(
        `Pincode ${cleaned} is outside our quick-match list. Please select JP Nagar (560078) or Whitefield (560066) manually.`
      );
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    setLocationMessage("Detecting your nearest branch...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let nearest: Branch = branches[0];
        let minKm = Infinity;
        for (const b of branches) {
          const dist = haversineKm(latitude, longitude, b.lat, b.lng);
          if (dist < minKm) {
            minKm = dist;
            nearest = b;
          }
        }
        setLocating(false);
        selectBranch(
          nearest.id,
          `Nearest branch: ${nearest.name} (${minKm.toFixed(1)} km away).`
        );
      },
      () => {
        setLocating(false);
        setLocationMessage(
          "Unable to access location. Please enter your pincode or choose a branch below."
        );
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const activeBranch =
    branches.find((b) => b.id === selectedBranchId) || branches[0];

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div className="bg-[var(--bg-alt)] min-h-screen pb-20">
      {/* Header & Branch Selector */}
      <section className="bg-white py-10 md:py-14 px-4 md:px-6 border-b border-black/[0.06]">
        <div className="mx-auto max-w-[980px] text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--accent)] mb-2">
            ORDER ONLINE
          </p>
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.015em] text-[var(--text)]">
            Order Online
          </h1>
          <p className="mt-2 text-[17px] text-[var(--text-muted)]">
            Select your branch by location, pincode, or manual choice.
          </p>

          {/* Branch Controls Card */}
          <div className="mt-7 rounded-2xl bg-[var(--bg-alt)] p-5 md:p-6 text-left">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* 1. Manual Branch Toggle */}
              <div className="md:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Select Branch
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {branches.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() =>
                        selectBranch(b.id, `Selected ${b.name} (${b.pincode}) branch.`)
                      }
                      className={`rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                        activeBranch.id === b.id
                          ? "bg-[var(--accent)] text-white shadow-sm"
                          : "bg-white text-[var(--text)] hover:bg-black/5"
                      }`}
                    >
                      {b.name} ({b.pincode})
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Pincode Input */}
              <form onSubmit={handlePincodeSubmit} className="md:col-span-4">
                <label
                  htmlFor="pincode-input"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2"
                >
                  Or Enter Pincode
                </label>
                <div className="flex gap-2">
                  <input
                    id="pincode-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 560078 or 560066"
                    className="w-full rounded-lg bg-white px-3 py-2 text-[13px] text-[var(--text)] border border-black/10 focus:outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-[#1f1f1f] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-black transition-colors"
                  >
                    Go
                  </button>
                </div>
              </form>

              {/* 3. Use My Location */}
              <div className="md:col-span-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Auto-Detect
                </p>
                <button
                  type="button"
                  onClick={handleUseLocation}
                  disabled={locating}
                  className="w-full rounded-lg bg-white border border-black/15 px-3 py-2 text-[13px] font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors disabled:opacity-60"
                >
                  {locating ? "Locating..." : "Use My Location"}
                </button>
              </div>
            </div>

            {locationMessage && (
              <p className="mt-3 text-[13px] font-medium text-[var(--accent)]">
                {locationMessage}
              </p>
            )}

            {/* Active Branch Info Bar */}
            <div className="mt-4 pt-4 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[13px]">
                <span className="font-bold text-[var(--text)]">
                  {activeBranch.name} Branch
                </span>{" "}
                <span className="text-[var(--text-muted)]">
                  · {activeBranch.address}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={activeBranch.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Swiggy
                </a>
                <a
                  href={activeBranch.zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#1f1f1f] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-black transition-colors"
                >
                  Zomato
                </a>
                <a
                  href={activeBranch.phoneHref}
                  className="rounded-lg bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text)] border border-black/10 hover:bg-black/5 transition-colors"
                >
                  Call {activeBranch.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="mt-6 max-w-[420px] mx-auto">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biryani, ragi mudde, pepper chicken..."
              className="w-full rounded-full bg-[var(--bg-alt)] px-5 py-2.5 text-[14px] text-[var(--text)] placeholder:text-[var(--text-muted)] border border-black/[0.08] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>
      </section>

      {/* Sticky Category Tabs */}
      <div className="sticky top-[60px] md:top-[102px] z-30 bg-white/95 backdrop-blur-md border-b border-black/[0.08]">
        <div className="mx-auto max-w-[1140px] px-4 md:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar py-3">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => scrollToCategory(cat.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                activeCategory === cat.id
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--bg-alt)] text-[var(--text)] hover:bg-black/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Categories */}
      <div className="mx-auto max-w-[1140px] px-4 md:px-6 pt-10 space-y-14">
        {menuCategories.map((cat) => {
          const filteredItems = cat.items.filter(
            (item) =>
              !normalizedQuery ||
              item.name.toLowerCase().includes(normalizedQuery) ||
              item.description.toLowerCase().includes(normalizedQuery)
          );

          if (filteredItems.length === 0) return null;

          return (
            <section key={cat.id} id={cat.id} className="scroll-mt-36">
              <div className="mb-6">
                <h2 className="text-[26px] md:text-[32px] font-bold tracking-[-0.01em] text-[var(--text)]">
                  {cat.name}
                </h2>
                <p className="mt-1 text-[15px] text-[var(--text-muted)]">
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
                        href={`/order?branch=${activeBranch.id}`}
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
      </div>
    </div>
  );
}
