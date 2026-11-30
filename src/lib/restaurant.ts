import restaurantData from "@/data/restaurant.json";

export interface OpenStatus {
  isOpen: boolean;
  label: string;
}

function format12h(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(":");
  const h = parseInt(hStr, 10);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

export function getOpenStatus(now: Date = new Date()): OpenStatus {
  // Convert to IST (UTC+5:30)
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utcMs + 5.5 * 3600 * 1000);
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const todayName = dayNames[ist.getDay()];
  const todayHours = restaurantData.hours.find((h) => h.day === todayName);

  if (!todayHours || todayHours.closed) {
    return { isOpen: false, label: "Opens 12:30 PM" };
  }

  const [openH, openM] = todayHours.open.split(":").map(Number);
  const [closeH, closeM] = todayHours.close.split(":").map(Number);
  const currentMinutes = ist.getHours() * 60 + ist.getMinutes();
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: `Open now · closes at ${format12h(todayHours.close)}`,
    };
  }

  return {
    isOpen: false,
    label: `Opens ${format12h(todayHours.open)}`,
  };
}

export function trackEvent(
  eventName: "order_click" | "call_click" | "directions_click" | "menu_view",
  params?: Record<string, string>
) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (cmd: string, event: string, p?: Record<string, string>) => void;
  };
  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, params);
  }
}
