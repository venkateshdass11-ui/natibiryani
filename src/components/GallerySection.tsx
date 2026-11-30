"use client";

import { useRef, useState } from "react";
import restaurantData from "@/data/restaurant.json";

type GalleryItem = (typeof restaurantData.gallery)[number];

export default function GallerySection() {
  const [active, setActive] = useState<GalleryItem | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (offset: number) => {
    scrollerRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      id="gallery"
      className="bg-[var(--bg-alt)] py-[56px] md:py-[96px] overflow-hidden"
    >
      <div className="mx-auto max-w-[980px] px-4 md:px-6 mb-10 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] mb-2">
          GALLERY
        </p>
        <h2 className="text-[40px] md:text-[48px] font-semibold leading-[1.1] tracking-[-0.015em] text-[var(--text)]">
          From our kitchen to your leaf.
        </h2>
        <p className="mt-3 text-[21px] md:text-[24px] text-[var(--text-muted)] font-normal">
          Ten moments of naati cooking, service, and our Hemmigepura dining room.
        </p>
      </div>

      {/* Edge-to-edge horizontal scroller with scroll-snap & arrow controls */}
      <div className="relative">
        <button
          type="button"
          aria-label="Scroll gallery left"
          onClick={() => scrollBy(-440)}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg text-[var(--text)] hover:bg-[var(--accent)] hover:text-white transition-colors"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Scroll gallery right"
          onClick={() => scrollBy(440)}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg text-[var(--text)] hover:bg-[var(--accent)] hover:text-white transition-colors"
        >
          ›
        </button>

        <div
          ref={scrollerRef}
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory px-4 md:px-[max(24px,calc((100vw-980px)/2))] pb-4"
          role="region"
          aria-label="Photo gallery"
        >
        {restaurantData.gallery.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group relative shrink-0 w-[80vw] sm:w-[420px] snap-center text-left rounded-[28px] overflow-hidden bg-white transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <div className="aspect-[3/2] w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-[var(--text-muted)]">
                  {item.category}
                </p>
                <h3 className="text-[19px] font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
              </div>
              <span className="text-[var(--accent)] text-[14px] font-medium">
                View ›
              </span>
            </div>
          </button>
        ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-[900px] w-full rounded-[28px] overflow-hidden bg-[#1d1d1f] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.image}
              alt={active.alt}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#a1a1a6]">{active.category}</p>
                <p className="text-[20px] font-semibold">{active.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-[980px] bg-white/15 px-4 py-2 text-[14px] font-medium text-white hover:bg-white/25 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
