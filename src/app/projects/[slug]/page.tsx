import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { projectsZh } from "@/data/projects.zh";
import { pageMetadata } from "@/lib/metadata";
import ProjectDetail from "./ProjectDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const slugs = new Set([
    ...projects.map((p) => p.slug),
    ...projectsZh.map((p) => p.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug) ?? projectsZh.find(p => p.slug === slug);
  if (!project) notFound();

  return pageMetadata({
    path: `projects/${slug}/`,
    title: project.title,
    description: project.description,
    image: project.featured?.image ?? project.image,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  return <ProjectDetail slug={slug} />;
}
