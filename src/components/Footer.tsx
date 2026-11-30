import Link from "next/link";
import restaurantData from "@/data/restaurant.json";

export default function Footer() {
  const { brand } = restaurantData;

  return (
    <footer className="bg-[var(--accent)] text-white text-[13px]">
      <div className="mx-auto max-w-[1140px] px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-white/25 p-5">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] mb-3">
              GET IN TOUCH
            </h3>
            <ul className="space-y-2 text-white/90">
              <li>
                <a href={brand.phoneHref} className="hover:underline">
                  Call: {brand.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp Order
                </a>
              </li>
              <li>
                <Link href="/order" className="hover:underline">
                  Swiggy &amp; Zomato Delivery
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/25 p-5">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] mb-3">
              OPENING HOURS
            </h3>
            <ul className="space-y-2 text-white/90">
              <li>Mon – Fri: 12:30 PM – 10:30 PM</li>
              <li>Sat – Sun: 12:30 PM – 11:00 PM</li>
              <li className="text-white/80 text-[12px]">Opens 12:30 PM daily</li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/25 p-5">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] mb-3">
              OUR LOCATION
            </h3>
            <p className="leading-relaxed text-white/90 mb-3">{brand.address}</p>
            <a
              href={brand.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-[var(--accent)] hover:bg-white/90 transition-colors"
            >
              Get Directions ›
            </a>
          </div>
        </div>
      </div>

      {/* White bottom attribution & copyright bar */}
      <div className="bg-white text-[var(--text-muted)] text-[12px] border-t border-black/10">
        <div className="mx-auto max-w-[1140px] px-4 md:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>© 2026 {brand.name}. All rights reserved.</p>
          <p>{brand.fssai}</p>
        </div>
      </div>
    </footer>
  );
}
