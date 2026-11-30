"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/restaurant";

export default function StickyOrderPill() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.75;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/order" || !visible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <Link
        href="/order"
        onClick={() => trackEvent("order_click", { source: "sticky_pill" })}
        className="inline-flex items-center gap-2 rounded-[980px] bg-[var(--accent)] px-5 py-2.5 text-[15px] font-medium text-white shadow-lg hover:bg-[var(--accent-hover)] transition-all"
      >
        Order now
      </Link>
    </div>
  );
}
