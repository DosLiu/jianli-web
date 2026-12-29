import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/content";
import ProjectDetailClient from "@/components/ProjectDetailClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const p = project.zh;
  return {
    title: p.title,
    description: p.summary,
    keywords: [...project.tags, ...(p.techStack ?? []), "刘东生", "Liutongxue"],
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${p.title} | 刘东生 · Liutongxue`,
      description: p.summary,
      url: `/projects/${slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
