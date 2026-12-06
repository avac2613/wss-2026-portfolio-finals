import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";

const feature = getFeatureBySlug("cart");

export const metadata: Metadata = {
  title: feature?.title ?? "장바구니",
};

export default function CartPage() {
  if (!feature) notFound();

  return <DetailSection feature={feature} />;
}
