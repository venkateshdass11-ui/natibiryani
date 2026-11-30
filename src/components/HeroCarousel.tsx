"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    href: "/menu",
    image: "/images/hero-banner.jpg",
    alt: "Taste You Keep Coming Back For — Bendakaluru Naati Biriyani feast",
  },
  {
    href: "/menu#biryani",
    image: "/images/hero-biryani.jpg",
    alt: "Bendakaluru Naati Chicken Biryani served in a banana leaf bowl",
  },
  {
    href: "/menu#starters",
    image: "/images/hero-together.jpg",
    alt: "Taste That Brings Everyone Together — Bendakaluru Naati Biriyani",
  },
  {
    href: "/#visit",
    image: "/images/hero-storefront.jpg",
    alt: "Bendakaluru Naati Biriyani restaurant storefront in Hemmigepura",
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = slides[active];

  return (
    <>
      {/* ===== MOBILE: Full-screen Video Hero ===== */}
      <section
        className="block md:hidden fixed inset-0 top-[60px] z-0 bg-black"
        style={{ height: "calc(100dvh - 60px)" }}
      >
        <video
          src="/videos/hero-mobile.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 p-6 pb-10 text-white">
          <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-tight drop-shadow-lg">
            Bendakaluru<br />Naati Biriyani
          </h1>
          <p className="mt-2 text-[15px] text-white/85 drop-shadow">
            Naati biryani, the real way. Served on banana leaf in Hemmigepura.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/order"
              className="rounded-lg bg-[var(--accent)] py-3.5 text-center text-[15px] font-bold text-white shadow-lg active:scale-[0.97] transition-transform"
            >
              Order Now
            </Link>
            <Link
              href="/menu"
              className="rounded-lg bg-white py-3.5 text-center text-[15px] font-bold text-[#1f1f1f] shadow-lg active:scale-[0.97] transition-transform"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>
      {/* Spacer so content below the fixed hero is pushed down */}
      <div
        className="block md:hidden"
        style={{ height: "calc(100dvh - 60px)" }}
        aria-hidden="true"
      />

      {/* ===== DESKTOP: Image Carousel ===== */}
      <section className="hidden md:block bg-white pt-4 pb-8 px-6">
        <div className="mx-auto max-w-[1200px]">
          <Link
            href={current.href}
            className="block relative rounded-2xl overflow-hidden shadow-sm bg-[#f7f7f7]"
          >
            <img
              src={current.image}
              alt={current.alt}
              className="w-full h-[460px] object-cover object-center transition-opacity duration-500"
            />
          </Link>

          {/* Pagination Dots */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.image}
                type="button"
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setActive(idx)}
                className={`h-2 rounded-full transition-all ${
                  active === idx
                    ? "w-6 bg-[var(--accent)]"
                    : "w-2 bg-black/20 hover:bg-black/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
