import * as React from "react";

import { cn } from "@/utils/cn";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea(props, ref) {
  return (
    <textarea
      ref={ref}
      {...props}
      className={cn(
        "w-full rounded-2xl border border-white/10 bg-[#0f1419] px-4 py-4 text-sm text-zinc-100 outline-none transition focus:border-white/20 focus:ring-1 focus:ring-white/10 placeholder:text-zinc-600",
        props.className,
      )}
    />
  );
});

