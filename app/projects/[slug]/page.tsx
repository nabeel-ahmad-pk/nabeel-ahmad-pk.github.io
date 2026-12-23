import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/projects/CaseStudyView";
import { getProject, nextProject, projects } from "@/lib/projects";
import { getCaseStudy } from "@/lib/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const study = getCaseStudy(slug);
  if (!project || !study) return {};

  const title = `${project.name} — ${project.category}`;
  const description = study.headline;

  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${title} | Nabeel Ahmad`,
      description,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = getCaseStudy(slug);

  if (!project || !study) notFound();

  return <CaseStudyView project={project} study={study} next={nextProject(slug)} />;
}
