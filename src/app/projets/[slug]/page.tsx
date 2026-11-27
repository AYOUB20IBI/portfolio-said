import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject, getNextProject } from "@/content/projects";
import { ProjectView } from "@/components/project/ProjectView";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title}, ${project.category}`,
    description: project.placeholder ? `Projet ${project.category.toLowerCase()} par Said Ibidarne.` : project.summary,
    alternates: { canonical: `/projets/${project.slug}` },
    // Placeholder pages are not indexed until they hold real work.
    robots: project.placeholder ? { index: false, follow: true } : undefined,
    openGraph: project.cover ? { images: [project.cover] } : undefined,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === slug);
  return <ProjectView project={project} index={index} total={projects.length} next={getNextProject(slug)} />;
}
