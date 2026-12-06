import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";

const feature = getFeatureBySlug("checkout");

export const metadata: Metadata = {
  title: feature?.title ?? "결제 · 주문 생성",
};

export default function CheckoutPage() {
  if (!feature) notFound();

  return <DetailSection feature={feature} />;
}
