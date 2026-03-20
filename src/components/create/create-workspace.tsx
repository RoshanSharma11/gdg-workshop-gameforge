"use client";

import {
  BookOpen,
  Check,
  ChevronDown,
  Cpu,
  Eye,
  Gamepad2,
  Loader2,
  Play,
  Save,
  Sparkles,
  Square,
  SquareTerminal,
} from "lucide-react";
import { useState } from "react";

import { StreamingOutput } from "@/components/create/streaming-output";
import { SandboxPreview } from "@/components/sandbox/sandbox-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MODELS, useGameWorkspace } from "@/hooks/useGameWorkspace";
import { useResizablePanel } from "@/hooks/useResizablePanel";

const MIN_LEFT = 32;
const MAX_LEFT = 65;

type RightTab = "preview" | "stream";

export function CreateWorkspace() {
  const {
    prompt, setPrompt,
    title, setTitle,
    model, setModel,
    saved,
    streamedText,
    loading,
    error,
    generatedFiles,
    handleGenerate,
    handleSave,
    handleKeyDown,
    abortStream,
  } = useGameWorkspace();

  const { width: leftWidth, startResize } = useResizablePanel({
    min: MIN_LEFT,
    max: MAX_LEFT,
    initial: 44,
  });

  const [userTab, setUserTab] = useState<RightTab>("preview");

  const rightTab: RightTab = loading ? "stream" : userTab;

  const hasFiles = Boolean(generatedFiles);

  return (
    <div>
      <div className="hidden lg:flex lg:h-[calc(100vh-3.5rem)] overflow-hidden border-t border-white/8">

        <div
          style={{ width: `${leftWidth}%` }}
          className="flex h-full min-w-0 flex-col border-r border-white/8 bg-[#0e1014]"
        >
          <div className="flex shrink-0 items-center gap-2 border-b border-white/8 px-4 py-2.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-cyan-500 text-xs font-bold text-black">
              <Gamepad2 className="h-3.5 w-3.5" />
            </span>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Game title…"
              className="h-8 min-w-0 flex-1 rounded-md border-transparent bg-transparent px-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-white/15 focus:bg-white/4 focus:ring-0"
            />
            <Button
              variant="secondary"
              onClick={handleSave}
              disabled={!hasFiles || saved}
              className="h-8 shrink-0 gap-1.5 rounded-md px-3 text-xs"
            >
              {saved ? (
                <><Check className="h-3.5 w-3.5" /> Saved</>
              ) : (
                <><Save className="h-3.5 w-3.5" /> Save</>
              )}
            </Button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <StreamingOutput text={streamedText} loading={loading} error={error} />
          </div>

          <div className="shrink-0 border-t border-white/8 bg-[#0e1014] p-3">
            <div className="mb-2 flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-zinc-600" />
              <div className="relative flex items-center">
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value as typeof model)}
                  className="h-6 appearance-none rounded-md border border-white/10 bg-white/5 pl-2 pr-6 text-xs text-zinc-400 outline-none hover:border-white/20 hover:text-zinc-300 focus:border-white/20"
                >
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.id} className="bg-[#1a1e26] text-zinc-200">
                      {m.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1.5 h-3 w-3 text-zinc-500" />
              </div>
              <span className="ml-auto text-xs text-zinc-700">⌘↵ to generate</span>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080a0d] focus-within:border-white/20">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your 2D game… e.g. 'Build a neon Snake game with score tracking and arrow key controls'"
                className="min-h-18 w-full resize-none rounded-none border-0 bg-transparent p-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-0 focus:ring-0"
              />
              <div className="flex items-center justify-between px-3 py-2">
                <div className="flex items-center gap-1.5 text-xs text-zinc-600">
                  <BookOpen className="h-3 w-3" />
                  Be specific about mechanics, visuals, and controls
                </div>
                <div className="flex items-center gap-1.5">
                  {loading && (
                    <Button
                      variant="secondary"
                      onClick={abortStream}
                      className="h-8 gap-1.5 rounded-lg px-3 text-xs"
                    >
                      <Square className="h-3 w-3" /> Stop
                    </Button>
                  )}
                  <Button
                    onClick={handleGenerate}
                    disabled={loading || !prompt.trim()}
                    className="h-8 gap-2 rounded-lg px-4 text-xs font-semibold"
                  >
                    {loading ? (
                      <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Generating…</>
                    ) : (
                      <><Play className="h-3.5 w-3.5" /> Generate</>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          role="separator"
          aria-label="Resize panels"
          className="w-1 shrink-0 cursor-col-resize bg-white/5 transition-colors hover:bg-cyan-500/40 active:bg-cyan-500/60"
          onPointerDown={startResize}
        />

        <div
          style={{ width: `${100 - leftWidth}%` }}
          className="flex h-full min-w-0 flex-col bg-[#09090b]"
        >
          <div className="flex shrink-0 items-center gap-1 border-b border-white/8 px-4 py-2">
            <button
              type="button"
              onClick={() => setUserTab("preview")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                rightTab === "preview"
                  ? "bg-white/8 text-zinc-100"
                  : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>
            <button
              type="button"
              onClick={() => setUserTab("stream")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                rightTab === "stream"
                  ? "bg-white/8 text-zinc-100"
                  : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
              }`}
            >
              <SquareTerminal className="h-3.5 w-3.5" />
              Output
              {loading && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              )}
            </button>
            <div className="ml-auto flex items-center gap-1.5 text-xs text-zinc-600">
              {loading ? (
                <><Loader2 className="h-3 w-3 animate-spin text-cyan-500" /> Rendering…</>
              ) : hasFiles ? (
                <><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Game ready</>
              ) : (
                <><Sparkles className="h-3.5 w-3.5" /> Awaiting generation</>
              )}
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden">
            {rightTab === "preview" ? (
              <SandboxPreview
                files={generatedFiles}
                className="h-full w-full"
              />
            ) : (
              <div className="h-full overflow-y-auto">
                <StreamingOutput text={streamedText} loading={loading} error={error} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 pb-10 pt-4 lg:hidden">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-cyan-500 text-black">
            <Gamepad2 className="h-4 w-4" />
          </span>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Game title…"
            className="h-9 flex-1 text-sm"
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080a0d]">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={6}
            placeholder="Describe your 2D game…"
            className="min-h-0 resize-none rounded-none border-0 bg-transparent p-3 placeholder:text-zinc-600 focus:ring-0"
          />
          <div className="flex items-center justify-between border-t border-white/8 px-3 py-2">
            <div className="relative flex items-center">
              <select
                value={model}
                onChange={(e) => setModel(e.target.value as typeof model)}
                className="h-7 appearance-none rounded-md border border-white/10 bg-white/5 pl-2 pr-6 text-xs text-zinc-400 outline-none"
              >
                {MODELS.map((m) => (
                  <option key={m.id} value={m.id} className="bg-[#1a1e26] text-zinc-200">
                    {m.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-1.5 h-3 w-3 text-zinc-500" />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                onClick={handleSave}
                disabled={!hasFiles || saved}
                className="h-8 gap-1.5 rounded-lg px-3 text-xs"
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </Button>
              {loading ? (
                <Button
                  variant="secondary"
                  onClick={abortStream}
                  className="h-8 gap-1.5 rounded-lg px-3 text-xs"
                >
                  <Square className="h-3.5 w-3.5" /> Stop
                </Button>
              ) : (
                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim()}
                  className="h-8 gap-1.5 rounded-lg px-3 text-xs"
                >
                  <Play className="h-3.5 w-3.5" />
                  Generate
                </Button>
              )}
            </div>
          </div>
        </div>

        <StreamingOutput text={streamedText} loading={loading} error={error} />

        <div className="h-105 overflow-hidden rounded-2xl border border-white/8">
          <SandboxPreview files={generatedFiles} className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
