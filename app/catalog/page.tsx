import type { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse our full catalog of Ukrainian and Eastern European groceries — drinks, sweets, deli meats, dairy, seafood, and more at Storbes Market in Erie, PA.",
};

export default function CatalogPage() {
  return <CatalogClient />;
}
