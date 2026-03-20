"use client";

import { useMemo } from "react";

import type { GameFiles } from "@/types/project.types";
import { generateIframeContent } from "@/utils/sandbox";

interface SandboxPreviewProps {
  files: GameFiles | null;
  className?: string;
}

export function SandboxPreview({ files, className }: SandboxPreviewProps) {
  const srcDoc = useMemo(() => {
    if (!files) {
      return "<html><body style='display:grid;place-items:center;height:100%;margin:0;background:#0b0d10;color:#5f6670;font-family:ui-sans-serif,system-ui;'><div style=\"display:grid;place-items:center;gap:12px;text-align:center;\"><div style=\"font-size:72px;line-height:1;color:#232a33;font-weight:700;\">g</div><div style=\"font-size:28px;color:#232a33;font-weight:700;\">Preview</div><div style=\"font-size:15px;color:#5f6670;\">Your game will appear here</div></div></body></html>";
    }

    return generateIframeContent(files.html, files.css, files.js);
  }, [files]);

  return (
    <iframe
      sandbox="allow-scripts"
      srcDoc={srcDoc}
      title="Game preview sandbox"
      className={className ?? "h-full w-full rounded-2xl border border-white/10 bg-black"}
    />
  );
}
