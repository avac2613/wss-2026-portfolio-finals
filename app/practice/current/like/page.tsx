import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";
import LikeButtonReplica from "@/components/replicas/LikeButtonReplica";

const feature = getFeatureBySlug("like");

export const metadata: Metadata = {
  title: feature?.title ?? "좋아요 버튼",
};

export default function LikePage() {
  if (!feature) notFound();

  return (
    <DetailSection feature={feature}>
      <LikeButtonReplica />
    </DetailSection>
  );
}
