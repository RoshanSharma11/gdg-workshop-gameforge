"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";

import { ProjectCard } from "@/components/home/project-card";
import type { Project } from "@/types/project.types";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/10 bg-white/2 py-16 text-center">
        <Gamepad2 className="h-8 w-8 text-zinc-600" />
        <p className="text-sm font-medium text-zinc-400">No games yet</p>
        <p className="text-xs text-zinc-600">Create your first AI-generated game to see it here.</p>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.06 } },
      }}
    >
      <AnimatePresence>
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
            exit={{ opacity: 0, y: -8 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
