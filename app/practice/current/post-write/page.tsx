import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";

const feature = getFeatureBySlug("post-write");

export const metadata: Metadata = {
  title: feature?.title ?? "새 글 올리기",
};

export default function PostWritePage() {
  if (!feature) notFound();

  return <DetailSection feature={feature} />;
}
