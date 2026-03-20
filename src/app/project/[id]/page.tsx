"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useParams } from "next/navigation";

import { ProjectDetails } from "@/components/project/project-details";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getProjectById } from "@/services/project.service";

export default function ProjectPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const { data: project } = useQuery({
    queryKey: ["project", id],
    queryFn: async () => getProjectById(id),
    enabled: Boolean(id),
  });

  if (!project) {
    return (
      <Card className="space-y-3">
        <h1 className="text-xl font-semibold text-white">Project not found</h1>
        <p className="text-sm text-zinc-400">The selected project may have been removed from local storage.</p>
        <Link href="/">
          <Button variant="secondary">Back to Home</Button>
        </Link>
      </Card>
    );
  }

  return <ProjectDetails project={project} />;
}
