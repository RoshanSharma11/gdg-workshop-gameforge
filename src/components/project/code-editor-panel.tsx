"use client";

import Editor from "@monaco-editor/react";
import { useState } from "react";

import type { GameFiles } from "@/types/project.types";

const TAB_META: Record<keyof GameFiles, { label: string; dot: string; lang: string }> = {
  html: { label: "index.html", dot: "bg-orange-400", lang: "html" },
  css:  { label: "styles.css",  dot: "bg-blue-400",   lang: "css"  },
  js:   { label: "game.js",     dot: "bg-yellow-400", lang: "javascript" },
};

const tabs = Object.keys(TAB_META) as Array<keyof GameFiles>;

export function CodeEditorPanel({ files }: { files: GameFiles }) {
  const [activeTab, setActiveTab] = useState<keyof GameFiles>("html");
  const meta = TAB_META[activeTab];
  const lineCount = files[activeTab].split("\n").length;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1017]">
      <div className="flex items-center gap-1 border-b border-white/8 px-3 py-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              activeTab === tab
                ? "bg-white/8 text-zinc-100"
                : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${TAB_META[tab].dot}`} />
            {TAB_META[tab].label}
          </button>
        ))}
      </div>

      <Editor
        height="460px"
        language={meta.lang}
        value={files[activeTab]}
        options={{
          minimap: { enabled: false },
          readOnly: true,
          fontSize: 13,
          padding: { top: 14 },
          scrollBeyondLastLine: false,
          lineNumbers: "on",
        }}
        theme="vs-dark"
      />

      <div className="flex items-center justify-between border-t border-white/8 bg-white/2 px-4 py-1.5 text-[11px] text-zinc-600">
        <span>Read-only</span>
        <span>{lineCount} lines</span>
      </div>
    </div>
  );
}
