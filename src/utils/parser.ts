import type { GameFiles } from "@/types/project.types";

function extractFirstJsonObject(input: string): string | null {
  let depth = 0;
  let start = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }

    if (char === "{") {
      if (depth === 0) {
        start = i;
      }
      depth += 1;
      continue;
    }

    if (char === "}") {
      depth -= 1;
      if (depth === 0 && start !== -1) {
        return input.slice(start, i + 1);
      }
    }
  }

  return null;
}

function isGameFiles(value: unknown): value is GameFiles {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<GameFiles>;
  return (
    typeof candidate.html === "string" &&
    typeof candidate.css === "string" &&
    typeof candidate.js === "string"
  );
}

export function parseStreamedGameFiles(streamedText: string): GameFiles | null {
  const jsonText = extractFirstJsonObject(streamedText);

  if (!jsonText) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(jsonText);
    if (isGameFiles(parsed)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}
