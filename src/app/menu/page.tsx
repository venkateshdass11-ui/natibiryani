import type { Metadata } from "next";
import MenuClient from "./MenuClient";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Full categorized menu for Bendakaluru Naati Biriyani — Chicken Biriyani on Banana Leaf, Ragi Mudde with Curry, Pepper Chicken, Chilli Chicken, and sides.",
};

export default function MenuPage() {
  return <MenuClient />;
}
