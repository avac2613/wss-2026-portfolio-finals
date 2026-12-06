import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";
import HeaderReplica from "@/components/replicas/HeaderReplica";

const feature = getFeatureBySlug("header");

export const metadata: Metadata = {
  title: feature?.title ?? "상단 헤더 레이아웃",
};

export default function HeaderPage() {
  if (!feature) notFound();

  return (
    <DetailSection feature={feature}>
      <HeaderReplica />
    </DetailSection>
  );
}
