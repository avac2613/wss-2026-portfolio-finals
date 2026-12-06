import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeatureBySlug } from "@/data/currentFeatures";
import DetailSection from "@/components/ui/DetailSection";

const feature = getFeatureBySlug("auth");

export const metadata: Metadata = {
  title: feature?.title ?? "회원가입 · 로그인 · 로그아웃",
};

export default function AuthPage() {
  if (!feature) notFound();

  return <DetailSection feature={feature} />;
}
