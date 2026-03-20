import * as React from "react";

import { cn } from "@/utils/cn";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-[#11161c] p-5 shadow-[0_10px_35px_-25px_rgba(0,0,0,.85)]",
        className,
      )}
      {...props}
    />
  );
}
