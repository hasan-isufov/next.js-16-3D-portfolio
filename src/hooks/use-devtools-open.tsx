import { useEffect, useState } from "react";

export const useDevToolsOpen = () => {
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDesktop = window.matchMedia("(min-width: 769px) and (pointer: fine)").matches;
    if (!isDesktop) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = () => {
      import("devtools-detector").then(({ addListener, launch, stop }) => {
        if (cancelled) return;
        addListener((isOpen) => {
          if (isOpen) {
            setIsDevToolsOpen(true);
            stop();
          }
        });
        launch();
        cleanup = () => stop();
      });
    };

    const idleId =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(start, { timeout: 4000 })
        : window.setTimeout(start, 2000);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function" && typeof idleId === "number") {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      cleanup?.();
    };
  }, []);
  return { isDevToolsOpen };
};
