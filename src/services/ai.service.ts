import type { GenerateRequest } from "@/types/project.types";

export async function requestGameGeneration(
  payload: GenerateRequest,
  signal?: AbortSignal,
): Promise<Response> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Failed to generate game");
  }

  if (!response.body) {
    throw new Error("Response body stream is not available");
  }

  return response;
}
