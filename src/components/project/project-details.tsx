"use client";

import { ArrowLeft, Calendar, Code2, Cpu } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";

import { SandboxPreview } from "@/components/sandbox/sandbox-preview";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project.types";

const LazyCodeEditorPanel = dynamic(
  () => import("@/components/project/code-editor-panel").then((mod) => mod.CodeEditorPanel),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-120 items-center justify-center rounded-2xl border border-white/8 bg-[#0d1017] text-sm text-zinc-600">
        Loading editor…
      </div>
    ),
  },
);

export function ProjectDetails({ project }: { project: Project }) {
  const relativeDate = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="space-y-6 pb-16">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/">
            <Button variant="secondary" size="sm" className="shrink-0 gap-1.5">
              <ArrowLeft className="h-3.5 w-3.5" />
              All Games
            </Button>
          </Link>
          <span className="hidden text-zinc-700 sm:block">/</span>
          <span className="hidden truncate text-sm font-medium text-zinc-400 sm:block">
            {project.title}
          </span>
        </div>
      </div>

      <div
        className="overflow-hidden rounded-2xl border border-white/10"
        style={{ boxShadow: "0 0 80px -20px rgba(109, 40, 217, 0.25), 0 0 0 1px rgba(255,255,255,0.05)" }}
      >
        <div className="flex items-center gap-3 border-b border-white/8 bg-white/3 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex flex-1 justify-center">
            <div className="flex h-6 items-center gap-1.5 rounded-md border border-white/8 bg-white/5 px-3">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span className="max-w-45 truncate text-xs text-zinc-500">gameforge.ai / play</span>
            </div>
          </div>
        </div>
        <SandboxPreview files={project} className="h-105 w-full lg:h-150" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#0d1017] p-5">
            <div className="flex items-start justify-between gap-2">
              <h1 className="text-base font-bold leading-tight text-white">{project.title}</h1>
              <span className="mt-0.5 shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-400">
                Live
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-400">
                HTML5
              </span>
              <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-medium text-cyan-400">
                Canvas
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.prompt}</p>

            <dl className="mt-5 space-y-3 border-t border-white/8 pt-4">
              <div className="flex items-center justify-between text-xs">
                <dt className="flex items-center gap-1.5 text-zinc-500">
                  <Calendar className="h-3.5 w-3.5" />
                  Created
                </dt>
                <dd className="text-zinc-300">{relativeDate}</dd>
              </div>
              <div className="flex items-center justify-between text-xs">
                <dt className="flex items-center gap-1.5 text-zinc-500">
                  <Cpu className="h-3.5 w-3.5" />
                  Engine
                </dt>
                <dd className="text-zinc-300">Claude AI</dd>
              </div>
              <div className="flex items-center justify-between text-xs">
                <dt className="flex items-center gap-1.5 text-zinc-500">
                  <Code2 className="h-3.5 w-3.5" />
                  Stack
                </dt>
                <dd className="text-zinc-300">HTML / CSS / JS</dd>
              </div>
            </dl>
          </div>
        </div>

        <LazyCodeEditorPanel files={project} />
      </div>
    </div>
  );
}
