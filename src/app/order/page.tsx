import type { Metadata } from "next";
import Link from "next/link";
import restaurantData from "@/data/restaurant.json";
import LiveStatusChip from "@/components/LiveStatusChip";

export const metadata: Metadata = {
  title: "Order",
  description:
    "Order authentic Naati Chicken Biriyani, Ragi Mudde, and Pepper Chicken from Bendakaluru Naati Biriyani via Swiggy, Zomato, WhatsApp, or direct call.",
};

export default function OrderPage() {
  const { brand, deliveryPartners } = restaurantData;

  return (
    <div className="bg-[var(--bg)] min-h-[calc(100vh-44px)] pb-20">
      <section className="bg-[var(--bg-alt)] py-14 md:py-20 px-4 md:px-6 text-center">
        <div className="mx-auto max-w-[980px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] mb-2">
            ORDER ONLINE OR BY PHONE
          </p>
          <h1 className="text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.015em]">
            Choose how you’d like to order.
          </h1>
          <p className="mt-3 text-[21px] text-[var(--text-muted)]">
            Delivery across Hemmigepura &amp; South-West Bengaluru, or quick takeaway.
          </p>
          <div className="mt-5">
            <LiveStatusChip variant="light" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[980px] px-4 md:px-6 pt-12">
        {/* Delivery Partners */}
        <h2 className="text-[28px] font-semibold tracking-[-0.015em] mb-5">
          Delivery partners
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {deliveryPartners.map((partner) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[28px] bg-[var(--bg-alt)] p-7 transition-shadow duration-300 hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-[24px] font-semibold text-[var(--text)]">
                    {partner.name}
                  </h3>
                  <span className="rounded-[980px] bg-white px-3 py-1 text-[12px] font-medium text-[var(--text-muted)]">
                    {partner.badge}
                  </span>
                </div>
                <p className="text-[15px] text-[var(--text-muted)] leading-relaxed">
                  {partner.description}
                </p>
              </div>
              <span className="mt-6 text-[17px] text-[var(--accent)] group-hover:underline">
                Order on {partner.name} ›
              </span>
            </a>
          ))}
        </div>

        {/* Direct Call & WhatsApp */}
        <h2 className="text-[28px] font-semibold tracking-[-0.015em] mb-5">
          Direct takeaway &amp; enquiries
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <a
            href={brand.phoneHref}
            className="rounded-[28px] bg-[var(--bg-dark-elevated)] text-white p-7 transition-shadow duration-300 hover:shadow-lg flex flex-col justify-between"
          >
            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-[#a1a1a6] mb-1">
                CALL DIRECTLY
              </p>
              <h3 className="text-[24px] font-semibold">{brand.phoneDisplay}</h3>
              <p className="mt-2 text-[15px] text-[#a1a1a6]">
                Tap to call for quick takeaway or group orders.
              </p>
            </div>
            <span className="mt-6 inline-block w-fit rounded-[980px] bg-[var(--accent)] px-5 py-2 text-[15px] font-medium text-white">
              Call now
            </span>
          </a>

          <a
            href={brand.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[28px] bg-[var(--bg-alt)] p-7 transition-shadow duration-300 hover:shadow-lg flex flex-col justify-between"
          >
            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1">
                WHATSAPP
              </p>
              <h3 className="text-[24px] font-semibold text-[var(--text)]">
                Message on WhatsApp
              </h3>
              <p className="mt-2 text-[15px] text-[var(--text-muted)]">
                Send your order or ask about today’s specials directly.
              </p>
            </div>
            <span className="mt-6 text-[17px] text-[var(--accent)] hover:underline">
              Open WhatsApp ›
            </span>
          </a>
        </div>

        <div className="mt-12 text-center">
          <Link href="/menu" className="text-[17px] text-[var(--accent)] hover:underline">
            ‹ Back to full menu
          </Link>
        </div>
      </section>
    </div>
  );
}
