"use client";

import { ArrowUpRight, Clock, Play } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useMemo } from "react";

import type { Project } from "@/types/project.types";
import { generateIframeContent } from "@/utils/sandbox";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const created = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const srcDoc = useMemo(
    () => generateIframeContent(project.html, project.css, project.js),
    [project.html, project.css, project.js],
  );

  return (
    <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
      <Link href={`/project/${project.id}`} className="block">
        <div className="group relative overflow-hidden rounded-2xl border border-white/8 bg-[#0d1017] transition-all duration-300 hover:border-violet-500/30 hover:shadow-[0_8px_32px_-8px_rgba(139,92,246,0.3)]">
          <div className="relative aspect-video overflow-hidden bg-zinc-950">
            <iframe
              title={`${project.title} preview`}
              sandbox="allow-scripts"
              srcDoc={srcDoc}
              scrolling="no"
              className="pointer-events-none h-full w-full"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-[1px] transition-all duration-200 group-hover:opacity-100">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 shadow-lg shadow-violet-900/60">
                <Play className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>

          <div className="border-t border-white/8 px-4 py-3.5">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-1 text-sm font-semibold text-white">{project.title}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{project.prompt}</p>
              </div>
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700 transition-colors group-hover:text-violet-400" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="flex items-center gap-1 text-[11px] text-zinc-600">
                <Clock className="h-3 w-3" />
                {created}
              </span>
              <div className="flex items-center gap-1">
                <span className="rounded-full bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-400">
                  HTML5
                </span>
                <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-500">
                  Canvas
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
