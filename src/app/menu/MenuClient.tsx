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
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [locationMessage, setLocationMessage] = useState<string>("");
  const [locating, setLocating] = useState(false);

  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    trackEvent("menu_view");
    const params = new URLSearchParams(window.location.search);
    const urlBranch = params.get("branch");
    if (urlBranch && branches.some((b) => b.id === urlBranch)) {
      setSelectedBranchId(urlBranch);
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

  const clearBranch = () => {
    setSelectedBranchId(null);
    setLocationMessage("");
    const url = new URL(window.location.href);
    url.searchParams.delete("branch");
    window.history.replaceState({}, "", url.toString());
  };

  const handleUseLocation = async () => {
    if (!navigator.geolocation) {
      setLocationMessage("Geolocation is not supported by your browser.");
      return;
    }

    if (navigator.permissions) {
      try {
        const perm = await navigator.permissions.query({ name: "geolocation" });
        if (perm.state === "denied") {
          setLocationMessage(
            "Location access is blocked in your browser. Click the lock/site-settings icon in the address bar to allow location, then try again."
          );
          return;
        }
      } catch {
        // Ignore if permissions API is not supported for geolocation
      }
    }

    setLocating(true);
    setLocationMessage("Requesting location permission...");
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
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationMessage(
            "Location permission was denied. Please allow location in your browser settings or select a branch above."
          );
        } else {
          setLocationMessage(
            "Unable to detect your location. Please select a branch above."
          );
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const activeBranch = selectedBranchId
    ? branches.find((b) => b.id === selectedBranchId) || null
    : null;

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // 1. Before branch selection: show ONLY the branch selection interface
  if (!activeBranch) {
    return (
      <div className="bg-[var(--bg-alt)] min-h-[calc(100vh-102px)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[640px] rounded-2xl bg-white p-6 md:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.06)] text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--accent)] mb-2">
            ORDER ONLINE
          </p>
          <h1 className="text-[32px] md:text-[40px] font-bold leading-[1.1] tracking-[-0.015em] text-[var(--text)]">
            Choose Your Branch
          </h1>
          <p className="mt-2 text-[15px] text-[var(--text-muted)]">
            Select a branch or use your location to view the menu.
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {branches.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() =>
                  selectBranch(b.id, `Selected ${b.name} (${b.pincode}) branch.`)
                }
                className="rounded-xl border border-black/10 bg-[var(--bg-alt)] p-4 text-left hover:border-[var(--accent)] hover:bg-white transition-all"
              >
                <span className="block text-[17px] font-bold text-[var(--text)]">
                  {b.name}
                </span>
                <span className="block text-[13px] text-[var(--text-muted)] mt-0.5">
                  Pincode: {b.pincode}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={handleUseLocation}
              disabled={locating}
              className="w-full rounded-xl bg-[var(--accent)] py-3 text-[14px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-60"
            >
              {locating ? "Detecting Nearest Branch..." : "Use My Location"}
            </button>
          </div>

          {locationMessage && (
            <p className="mt-3 text-[13px] font-medium text-[var(--accent)]">
              {locationMessage}
            </p>
          )}
        </div>
      </div>
    );
  }

  // 2. After branch selection: branch selector wipes out, menu shows with upper-right branch switcher
  return (
    <div className="bg-[var(--bg-alt)] min-h-screen pb-20">
      {/* Header with upper-right Branch Switcher */}
      <section className="bg-white py-8 md:py-10 px-4 md:px-6 border-b border-black/[0.06]">
        <div className="mx-auto max-w-[1140px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--accent)] mb-1">
                ORDER ONLINE
              </p>
              <h1 className="text-[32px] md:text-[40px] font-bold leading-[1.1] tracking-[-0.015em] text-[var(--text)]">
                Order Online
              </h1>
              <p className="mt-1 text-[14px] text-[var(--text-muted)]">
                {activeBranch.name} Branch · {activeBranch.address}
              </p>
            </div>

            {/* Upper-Right Corner Branch Switcher Button */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <button
                type="button"
                onClick={clearBranch}
                className="rounded-lg border border-black/15 bg-[var(--bg-alt)] px-4 py-2 text-[13px] font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                {activeBranch.name} ({activeBranch.pincode}) · Change Branch
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="mt-6 max-w-[420px]">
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
