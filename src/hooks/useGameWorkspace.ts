"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { useStream } from "@/hooks/useStream";
import { createProject } from "@/services/project.service";
import { useProjectStore } from "@/store/useProjectStore";
import type { GameFiles } from "@/types/project.types";
import { parseStreamedGameFiles } from "@/utils/parser";

export const MODELS = [
  { id: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" },
  { id: "claude-haiku-3-5", label: "Claude Haiku 3.5" },
] as const;

export type ModelId = (typeof MODELS)[number]["id"];

export interface GameWorkspace {
  prompt: string;
  setPrompt: (value: string) => void;
  title: string;
  setTitle: (value: string) => void;
  model: ModelId;
  setModel: (value: ModelId) => void;
  streamedText: string;
  loading: boolean;
  error: string | null;
  generatedFiles: GameFiles | null;
  saved: boolean;
  handleGenerate: () => Promise<void>;
  handleSave: () => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  abortStream: () => void;
}

export function useGameWorkspace(): GameWorkspace {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [prompt, setPrompt] = useState("");
  const [title, setTitle] = useState("");
  const [model, setModel] = useState<ModelId>(MODELS[0].id);
  const [saved, setSaved] = useState(false);

  const { data: streamedText, loading, error, startStream, abortStream } = useStream();
  const upsertProject = useProjectStore((s) => s.upsertProject);

  const generatedFiles: GameFiles | null = useMemo(
    () => parseStreamedGameFiles(streamedText),
    [streamedText],
  );

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setSaved(false);
    await startStream(prompt, model);
  }

  function handleSave() {
    if (!generatedFiles) return;

    const project = createProject({
      title: title.trim() || "Untitled Game",
      prompt,
      files: generatedFiles,
    });

    upsertProject(project);
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    setSaved(true);
    router.push(`/project/${project.id}`);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      void handleGenerate();
    }
  }

  return {
    prompt,
    setPrompt,
    title,
    setTitle,
    model,
    setModel,
    streamedText,
    loading,
    error,
    generatedFiles,
    saved,
    handleGenerate,
    handleSave,
    handleKeyDown,
    abortStream,
  };
}
