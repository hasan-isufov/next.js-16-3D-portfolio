/**
 * Disclaimer: This component is not entirely my own
 */

"use client";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { usePreloader } from "../preloader";
import { useMediaQuery } from "@/hooks/use-media-query";

// Gsap Ticker Function
function useTicker(callback: gsap.TickerCallback, paused: boolean) {
  useEffect(() => {
    if (!paused && callback) {
      gsap.ticker.add(callback);
    }
    return () => {
      gsap.ticker.remove(callback);
    };
  }, [callback, paused]);
}

const EMPTY = {} as {
  x?: Function;
  y?: Function;
  r?: Function;
  width?: Function;
  sx?: Function;
  sy?: Function;
  dotX?: Function;
  dotY?: Function;
};
function useInstance(value: () => Record<string, unknown> = () => ({})) {
  const ref = useRef<any>(EMPTY);
  if (ref.current === EMPTY) {
    ref.current = value();
  }
  return ref.current;
}

// Function for Mouse Move Scale Change
function getScale(diffX: number, diffY: number) {
  const distance = Math.sqrt(diffX * diffX + diffY * diffY);
  return Math.min(distance / 735, 0.35);
}

// Function For Mouse Movement Angle in Degrees
function getAngle(diffX: number, diffY: number) {
  return (Math.atan2(diffY, diffX) * 180) / Math.PI;
}

function getRekt(el: HTMLElement) {
  if (el.classList?.contains("cursor-can-hover"))
    return el.getBoundingClientRect();
  else if (el.parentElement?.classList?.contains("cursor-can-hover"))
    return el.parentElement.getBoundingClientRect();
  else if (
    el.parentElement?.parentElement?.classList?.contains("cursor-can-hover")
  )
    return el.parentElement.parentElement.getBoundingClientRect();
  return null;
}

const CURSOR_DIAMETER = 50;

function ElasticCursor() {
  const { isLoading } = usePreloader();
  const isMobile = useMediaQuery("(max-width: 768px)");

  // React Refs for Jelly Blob and Dot
  const jellyRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const cursorMovedRef = useRef(false);
  const [cursorMoved, setCursorMoved] = useState(false);

  // Save pos and velocity Objects
  const pos = useInstance(() => ({ x: 0, y: 0 }));
  const vel = useInstance(() => ({ x: 0, y: 0 }));
  const set = useInstance();

  // Set GSAP quick setter Values on useLayoutEffect Update
  useLayoutEffect(() => {
    if (isMobile || !jellyRef.current || !dotRef.current) return;
    set.x = gsap.quickSetter(jellyRef.current, "x", "px");
    set.y = gsap.quickSetter(jellyRef.current, "y", "px");
    set.r = gsap.quickSetter(jellyRef.current, "rotate", "deg");
    set.sx = gsap.quickSetter(jellyRef.current, "scaleX");
    set.sy = gsap.quickSetter(jellyRef.current, "scaleY");
    set.width = gsap.quickSetter(jellyRef.current, "width", "px");
    set.dotX = gsap.quickSetter(dotRef.current, "x", "px");
    set.dotY = gsap.quickSetter(dotRef.current, "y", "px");
  }, [isMobile]);

  // Start Animation loop
  const loop = useCallback(() => {
    if (!set.width || !set.sx || !set.sy || !set.r) return;
    const rotation = getAngle(+vel.x, +vel.y);
    const scale = getScale(+vel.x, +vel.y);

    if (!isHoveringRef.current && !isLoading) {
      set.x(pos.x);
      set.y(pos.y);
      set.width(50 + scale * 300);
      set.r(rotation);
      set.sx(1 + scale);
      set.sy(1 - scale * 2);
    } else {
      set.r(0);
    }
  }, [isLoading]);

  // Run on Mouse Move without triggering React re-renders
  useLayoutEffect(() => {
    if (isMobile || isLoading) return;
    const setFromEvent = (e: MouseEvent) => {
      if (!jellyRef.current) return;
      if (!cursorMovedRef.current) {
        cursorMovedRef.current = true;
        setCursorMoved(true);
      }
      const x = e.clientX;
      const y = e.clientY;

      if (set.dotX && set.dotY) {
        set.dotX(x);
        set.dotY(y);
      }

      const el = e.target as HTMLElement;
      const hoverElemRect = getRekt(el);
      if (hoverElemRect) {
        isHoveringRef.current = true;
        gsap.to(jellyRef.current, {
          rotate: 0,
          duration: 0,
          overwrite: "auto",
        });
        gsap.to(jellyRef.current, {
          width: el.offsetWidth + 20,
          height: el.offsetHeight + 20,
          x: hoverElemRect.left + hoverElemRect.width / 2,
          y: hoverElemRect.top + hoverElemRect.height / 2,
          borderRadius: 10,
          duration: 1.5,
          ease: "elastic.out(1, 0.3)",
          overwrite: "auto",
        });
      } else {
        if (isHoveringRef.current) {
          isHoveringRef.current = false;
          gsap.to(jellyRef.current, {
            borderRadius: 50,
            width: CURSOR_DIAMETER,
            height: CURSOR_DIAMETER,
            overwrite: "auto",
          });
        }
      }

      gsap.to(pos, {
        x: x,
        y: y,
        duration: 1.5,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
        onUpdate: () => {
          vel.x = (x - pos.x) * 1.2;
          vel.y = (y - pos.y) * 1.2;
        },
      });
    };

    window.addEventListener("mousemove", setFromEvent, { passive: true });
    return () => {
      window.removeEventListener("mousemove", setFromEvent);
    };
  }, [isLoading, isMobile]);

  useTicker(loop, isLoading || !cursorMoved || isMobile);
  if (isMobile) return null;

  return (
    <>
      <div
        ref={jellyRef}
        id={"jelly-id"}
        className={cn(
          `w-[50px] h-[50px] border-2 border-black dark:border-white`,
          "jelly-blob fixed left-0 top-0 rounded-full z-[999] pointer-events-none will-change-transform",
          "translate-x-[-50%] translate-y-[-50%]"
        )}
        style={{
          zIndex: 100,
          backdropFilter: "invert(100%)",
          opacity: isLoading ? 0 : 1,
        }}
      ></div>
      <div
        ref={dotRef}
        className="w-3 h-3 rounded-full fixed left-0 top-0 translate-x-[-50%] translate-y-[-50%] pointer-events-none will-change-transform"
        style={{
          backdropFilter: "invert(100%)",
          opacity: isLoading ? 0 : 1,
        }}
      ></div>
    </>
  );
}

export default ElasticCursor;
