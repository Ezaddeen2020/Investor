import type { Metadata } from "next";
import { Products } from "@/features/admin/Products";

export const metadata: Metadata = { title: "المنتجات والأسعار" };

export default function AdminProductsPage() {
  return <Products />;
}
