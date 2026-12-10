import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { technologySlugsComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(technologySlugsComingSoon).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = technologySlugsComingSoon[slug];
  if (!entry) {
    return {};
  }
  return buildComingSoonMetadata(entry);
}

export default async function TecnologiaDetailComingSoonPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = technologySlugsComingSoon[slug];

  if (!entry) {
    notFound();
  }

  return <ComingSoonView entry={entry} />;
}
