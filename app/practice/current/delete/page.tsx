import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";

const feature = getFeatureBySlug("delete");

export const metadata: Metadata = {
  title: feature?.title ?? "공지 삭제 · 관리자 권한",
};

export default function DeletePage() {
  if (!feature) notFound();

  return <DetailSection feature={feature} />;
}
