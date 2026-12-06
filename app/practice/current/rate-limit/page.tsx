import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";
import RateLimitReplica from "@/components/replicas/RateLimitReplica";

const feature = getFeatureBySlug("rate-limit");

export const metadata: Metadata = {
  title: feature?.title ?? "로그인 시도 제한",
};

export default function RateLimitPage() {
  if (!feature) notFound();

  return (
    <DetailSection feature={feature}>
      <RateLimitReplica />
    </DetailSection>
  );
}
