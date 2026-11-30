import Link from "next/link";
import restaurantData from "@/data/restaurant.json";
import GallerySection from "@/components/GallerySection";
import HeroCarousel from "@/components/HeroCarousel";

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-10">
      <span className="h-[1px] w-12 sm:w-20 bg-black/15" aria-hidden="true" />
      <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.01em] text-[var(--text)] text-center">
        {title}
      </h2>
      <span className="h-[1px] w-12 sm:w-20 bg-black/15" aria-hidden="true" />
    </div>
  );
}

export default function HomePage() {
  const { brand, hours, menuCategories, reviews } = restaurantData;

  const spotlights = menuCategories.slice(0, 3);
  const bestsellers = menuCategories
    .flatMap((cat) => cat.items)
    .filter((item) => item.featured)
    .slice(0, 4);

  return (
    <div>
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 2. Spotlights (3-Column Category Grid on #f1f1e9) */}
      <section className="bg-[var(--bg-alt)] py-14 md:py-16 px-4 md:px-6 reveal-section">
        <div className="mx-auto max-w-[1140px]">
          <SectionHeading title="Spotlights" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spotlights.map((cat) => (
              <Link
                key={cat.id}
                href={`/menu#${cat.id}`}
                className="group rounded-2xl bg-white overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.1)] transition-shadow"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={cat.items[0]?.image || "/images/biryani-leaf.svg"}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-[19px] font-bold text-[var(--text)]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-[13px] text-[var(--text-muted)] line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-block rounded-full bg-[var(--accent)] px-7 py-2.5 text-[15px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
            >
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Bestsellers (4-Card Product Grid on #f1f1e9) */}
      <section className="bg-[var(--bg-alt)] py-14 md:py-16 px-4 md:px-6 reveal-section">
        <div className="mx-auto max-w-[1140px]">
          <SectionHeading title="Bestsellers" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestsellers.map((item) => (
              <div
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
                      className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border mb-2 ${
                        item.nonVeg ? "border-red-600" : "border-emerald-600"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.nonVeg ? "bg-red-600" : "bg-emerald-600"
                        }`}
                      />
                    </span>
                    <h3 className="text-[16px] font-bold text-[var(--text)] leading-snug line-clamp-2">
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Testimonials (#f1f1e9) */}
      <section
        id="reviews"
        className="bg-[var(--bg-alt)] py-14 md:py-16 px-4 md:px-6 reveal-section"
      >
        <div className="mx-auto max-w-[1140px]">
          <SectionHeading title="Testimonials" />

          <div className="text-center mb-8">
            <span className="text-[var(--accent)] font-bold text-[18px]">
              ★ {brand.rating}
            </span>{" "}
            <span className="text-[15px] text-[var(--text-muted)]">
              from {brand.reviewCount} Google reviews
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[var(--accent)] text-[28px] font-bold leading-none">
                    “
                  </span>
                  <p className="mt-2 text-[15px] italic leading-relaxed text-[var(--text)]">
                    {rev.quote}
                  </p>
                </div>
                <footer className="mt-5 pt-3 border-t border-black/[0.06] text-[13px] text-[var(--text-muted)]">
                  <span className="font-bold text-[var(--text)]">
                    {rev.author}
                  </span>{" "}
                  · {rev.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KNOW US (#ffffff) */}
      <section className="bg-white py-14 md:py-16 px-4 md:px-6 reveal-section">
        <div className="mx-auto max-w-[1140px]">
          <SectionHeading title="KNOW US" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl bg-[var(--bg-alt)] p-6 md:p-10">
            <div className="md:col-span-6 rounded-2xl overflow-hidden shadow-md">
              <img
                src="/images/hero-together.jpg"
                alt="Authentic Bendakaluru Naati Biriyani and Karnataka curries"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="md:col-span-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--accent)] mb-2">
                {brand.story.eyebrow}
              </p>
              <h3 className="text-[26px] md:text-[32px] font-bold leading-tight text-[var(--text)]">
                {brand.story.headline}
              </h3>
              <p className="mt-4 text-[15px] text-[var(--text-muted)] leading-relaxed">
                {brand.story.body}
              </p>
              <div className="mt-6">
                <Link
                  href="/menu#ragi-mudde-meals"
                  className="inline-block rounded-full bg-[var(--accent)] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Explore Ragi Mudde &amp; Meals
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery */}
      <GallerySection />

      {/* 7. Visit Us (#ffffff) */}
      <section
        id="visit"
        className="bg-white py-14 md:py-16 px-4 md:px-6 reveal-section"
      >
        <div className="mx-auto max-w-[1140px]">
          <SectionHeading title="Visit Us" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 rounded-2xl overflow-hidden bg-[var(--bg-alt)] aspect-[4/3] shadow-sm">
              <iframe
                title="Bendakaluru Naati Biriyani Location Map"
                src={brand.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="md:col-span-5 rounded-2xl bg-[var(--bg-alt)] p-7 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[20px] font-bold">Hours</h3>
                <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-white text-[var(--accent)]">
                  Daily from 12:30 PM
                </span>
              </div>

              <dl className="space-y-2 text-[14px]">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between py-1 border-b border-black/[0.06] last:border-0"
                  >
                    <dt className="text-[var(--text-muted)]">{h.day}</dt>
                    <dd className="font-semibold text-[var(--text)]">
                      {h.display}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 space-y-1.5 text-[13px] text-[var(--text-muted)]">
                <p>• {brand.notes.parking}</p>
                <p>• {brand.notes.familyFriendly}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[var(--accent)] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Get Directions
                </a>
                <a
                  href={brand.phoneHref}
                  className="rounded-full bg-white px-5 py-2 text-[14px] font-semibold text-[var(--text)] hover:bg-black/5 transition-colors"
                >
                  Call {brand.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
