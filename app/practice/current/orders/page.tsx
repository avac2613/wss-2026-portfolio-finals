import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";

const feature = getFeatureBySlug("orders");

export const metadata: Metadata = {
  title: feature?.title ?? "주문 내역 · 상세",
};

export default function OrdersPage() {
  if (!feature) notFound();

  return <DetailSection feature={feature} />;
}
