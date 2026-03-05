import { projectsData } from "@/lib/projects";
import ProjectDetailsClient from "./ProjectDetailsClient";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id.toString(),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === parseInt(id));
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Kamrul Hasan Portfolio`,
    description: project.description,
  };
}

export default async function ProjectDetailsPage({ params }) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === parseInt(id));

  if (!project) {
    notFound();
  }

  return <ProjectDetailsClient project={project} />;
}
