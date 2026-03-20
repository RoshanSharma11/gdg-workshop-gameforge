"use client";

import { useEffect, useRef, useState } from "react";

interface UseResizablePanelOptions {
  min: number;
  max: number;
  initial: number;
}

interface UseResizablePanelReturn {
  width: number;
  startResize: () => void;
}

export function useResizablePanel({
  min,
  max,
  initial,
}: UseResizablePanelOptions): UseResizablePanelReturn {
  const [width, setWidth] = useState(initial);
  const isResizingRef = useRef(false);

  useEffect(() => {
    function onPointerMove(e: PointerEvent) {
      if (!isResizingRef.current) return;
      const percent = (e.clientX / window.innerWidth) * 100;
      setWidth(Math.max(min, Math.min(max, percent)));
    }

    function onPointerUp() {
      isResizingRef.current = false;
      document.body.style.cursor = "";
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [min, max]);

  function startResize() {
    isResizingRef.current = true;
    document.body.style.cursor = "col-resize";
  }

  return { width, startResize };
}
