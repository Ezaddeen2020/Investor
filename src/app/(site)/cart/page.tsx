import type { Metadata } from "next";
import { Cart } from "@/features/cart/Cart";

export const metadata: Metadata = { title: "سلة التكاليف" };

export default function CartPage() {
  return <Cart />;
}
