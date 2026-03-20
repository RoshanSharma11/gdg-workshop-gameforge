"use client";

import { useCallback, useRef, useState } from "react";

import { requestGameGeneration } from "@/services/ai.service";
import type { StreamState } from "@/types/project.types";

const initialState: StreamState = {
  data: "",
  loading: false,
  streaming: false,
  error: null,
};

export function useStream() {
  const [state, setState] = useState<StreamState>(initialState);
  const controllerRef = useRef<AbortController | null>(null);

  const abortStream = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setState((prev) => ({ ...prev, loading: false, streaming: false }));
  }, []);

  const startStream = useCallback(async (prompt: string, model?: string) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState({ data: "", loading: true, streaming: true, error: null });

    try {
      const response = await requestGameGeneration({ prompt, model }, controller.signal);
      const reader = response.body?.getReader();

      if (!reader) {
        throw new Error("Streaming reader is unavailable");
      }

      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const chunk = await reader.read();
        done = chunk.done;

        if (chunk.value) {
          const text = decoder.decode(chunk.value, { stream: !done });
          setState((prev) => ({ ...prev, data: prev.data + text }));
        }
      }

      setState((prev) => ({ ...prev, loading: false, streaming: false }));
    } catch (error) {
      if ((error as DOMException)?.name === "AbortError") {
        return;
      }

      setState((prev) => ({
        ...prev,
        loading: false,
        streaming: false,
        error: error instanceof Error ? error.message : "Unknown stream error",
      }));
    }
  }, []);

  return {
    ...state,
    startStream,
    abortStream,
  };
}
