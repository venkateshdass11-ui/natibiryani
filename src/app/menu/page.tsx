import type { Metadata } from "next";
import MenuClient from "./MenuClient";

export const metadata: Metadata = {
  title: "Order Online",
  description:
    "Order online from Bendakaluru Naati Biriyani — choose JP Nagar (560078) or Whitefield (560066) by location or pincode.",
};

export default function MenuPage() {
  return <MenuClient />;
}
