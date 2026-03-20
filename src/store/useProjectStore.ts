"use client";

import { create } from "zustand";

import type { GameFiles, Project } from "@/types/project.types";

interface UiState {
  isGenerating: boolean;
  streamError: string | null;
  streamedText: string;
}

interface ProjectStore {
  projects: Project[];
  currentProject: Project | null;
  generatedFiles: GameFiles | null;
  ui: UiState;
  hydrateProjects: (projects: Project[]) => void;
  setCurrentProject: (project: Project | null) => void;
  upsertProject: (project: Project) => void;
  setGeneratedFiles: (files: GameFiles | null) => void;
  setUiState: (patch: Partial<UiState>) => void;
  resetGenerationState: () => void;
}

const initialUiState: UiState = {
  isGenerating: false,
  streamError: null,
  streamedText: "",
};

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],
  currentProject: null,
  generatedFiles: null,
  ui: initialUiState,
  hydrateProjects: (projects) => set({ projects }),
  setCurrentProject: (project) => set({ currentProject: project }),
  upsertProject: (project) =>
    set((state) => {
      const rest = state.projects.filter((item) => item.id !== project.id);
      return { projects: [project, ...rest], currentProject: project };
    }),
  setGeneratedFiles: (files) => set({ generatedFiles: files }),
  setUiState: (patch) =>
    set((state) => ({
      ui: {
        ...state.ui,
        ...patch,
      },
    })),
  resetGenerationState: () =>
    set({
      generatedFiles: null,
      ui: initialUiState,
    }),
}));
