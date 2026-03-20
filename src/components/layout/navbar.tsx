import Link from "next/link";
import { Gamepad2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#060609]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-350 items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-xl shadow-lg shadow-violet-950/50"
            style={{ background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)" }}
          >
            <Gamepad2 className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-bold tracking-tight text-white">
            Game<span className="text-violet-400">Forge</span>
          </span>
          <span className="hidden rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-violet-400 sm:block">
            AI
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/create">
            <Button size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              New Game
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
