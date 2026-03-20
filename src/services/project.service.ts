import type { GameFiles, Project } from "@/types/project.types";

const PROJECTS_KEY = "gameforge-projects";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function readProjects(): Project[] {
  if (!canUseStorage()) {
    return [];
  }

  const raw = localStorage.getItem(PROJECTS_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is Project => {
      if (!item || typeof item !== "object") {
        return false;
      }

      const candidate = item as Partial<Project>;
      return (
        typeof candidate.id === "string" &&
        typeof candidate.title === "string" &&
        typeof candidate.prompt === "string" &&
        typeof candidate.html === "string" &&
        typeof candidate.css === "string" &&
        typeof candidate.js === "string" &&
        typeof candidate.createdAt === "string"
      );
    });
  } catch {
    return [];
  }
}

function writeProjects(projects: Project[]): void {
  if (!canUseStorage()) {
    return;
  }

  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function listProjects(): Project[] {
  return readProjects().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getProjectById(id: string): Project | null {
  const projects = readProjects();
  return projects.find((project) => project.id === id) ?? null;
}

export function createProject(input: {
  title: string;
  prompt: string;
  files: GameFiles;
}): Project {
  const now = new Date().toISOString();
  const project: Project = {
    id: crypto.randomUUID(),
    title: input.title,
    prompt: input.prompt,
    createdAt: now,
    html: input.files.html,
    css: input.files.css,
    js: input.files.js,
  };

  const projects = listProjects();
  writeProjects([project, ...projects]);

  return project;
}
