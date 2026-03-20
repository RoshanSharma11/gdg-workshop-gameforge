import { Terminal } from "lucide-react";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Spinner } from "@/components/ui/spinner";

interface StreamingOutputProps {
  text: string;
  loading: boolean;
  error: string | null;
}

export function StreamingOutput({ text, loading, error }: StreamingOutputProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [text]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center justify-between border-b border-white/8 px-4 py-2">
        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
          <Terminal className="h-3.5 w-3.5" />
          <span className="font-medium uppercase tracking-widest">AI Output</span>
        </div>
        <AnimatePresence mode="wait">
          {loading && (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 text-xs text-cyan-400"
            >
              <Spinner />
              Generating…
            </motion.span>
          )}
          {!loading && text && !error && (
            <motion.span
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 text-xs text-emerald-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Complete
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-width:thin]">
        {error ? (
          <div className="rounded-lg border border-rose-500/20 bg-rose-500/8 p-3">
            <p className="text-xs font-medium text-rose-400">Generation failed</p>
            <p className="mt-1 text-xs text-rose-400/70">{error}</p>
          </div>
        ) : text ? (
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-400">
            {text}
          </pre>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
            <Terminal className="h-8 w-8 text-zinc-700" />
            <p className="text-xs text-zinc-600">
              AI-generated code will stream here in real-time.
              <br />
              Enter a prompt and click Generate.
            </p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

