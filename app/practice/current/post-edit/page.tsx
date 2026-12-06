import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";

const feature = getFeatureBySlug("post-edit");

export const metadata: Metadata = {
  title: feature?.title ?? "글 수정하기",
};

export default function PostEditPage() {
  if (!feature) notFound();

  return <DetailSection feature={feature} />;
}
