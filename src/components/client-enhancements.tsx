"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const EasterEggs = dynamic(() => import("@/components/easter-eggs"), {
  ssr: false,
});

const ElasticCursor = dynamic(() => import("@/components/ui/ElasticCursor"), {
  ssr: false,
});

export default function ClientEnhancements() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px) and (pointer: fine)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <EasterEggs />
      {isDesktop && <ElasticCursor />}
    </>
  );
}
