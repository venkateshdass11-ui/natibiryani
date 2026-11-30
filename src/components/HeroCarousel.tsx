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
    <section className="bg-white pt-4 pb-8 px-4 md:px-6">
      <div className="mx-auto max-w-[1200px]">
        {/* Mobile Video Hero */}
        <Link
          href="/menu"
          className="block md:hidden relative rounded-2xl overflow-hidden shadow-sm bg-black"
        >
          <video
            src="/videos/hero-mobile.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-[380px] object-cover"
          />
        </Link>

        {/* Desktop Image Carousel */}
        <div className="hidden md:block">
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
      </div>
    </section>
  );
}
