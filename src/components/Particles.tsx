"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ParticlesProps {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  refresh?: boolean;
}

type Circle = {
  x: number;
  y: number;
  translateX: number;
  translateY: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  dx: number;
  dy: number;
  magnetism: number;
};

export default function Particles({
  className = "",
  quantity = 30,
  staticity = 50,
  ease = 50,
  refresh = false,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvasContainerRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !container || !context) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;
    const isLowCoreDevice =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency > 0 &&
      navigator.hardwareConcurrency <= 4;

    // Keep the visual effect, but cap the work on mobile and lower-powered devices.
    const particleCount = Math.min(
      quantity,
      reducedMotionQuery.matches ? 16 : isSmallScreen || isLowCoreDevice ? 24 : 48
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId: number | null = null;
    let disposed = false;
    let pageVisible = document.visibilityState === "visible";
    let reducedMotion = reducedMotionQuery.matches;
    let circles: Circle[] = [];

    const createCircle = (): Circle => {
      const magnetism = 0.1 + Math.random() * 4;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        translateX: 0,
        translateY: 0,
        size: Math.random() * 1.9 + 0.1,
        alpha: 0,
        targetAlpha: Math.random() * 0.6 + 0.1,
        dx: (Math.random() - 0.5) * 0.2,
        dy: (Math.random() - 0.5) * 0.2,
        magnetism,
      };
    };

    const drawFrame = (animate: boolean) => {
      context.clearRect(0, 0, width, height);

      for (const circle of circles) {
        if (animate) {
          const edgeDistance = Math.min(
            circle.x + circle.translateX - circle.size,
            width - circle.x - circle.translateX - circle.size,
            circle.y + circle.translateY - circle.size,
            height - circle.y - circle.translateY - circle.size
          );

          const edgeOpacity = Math.max(0, Math.min(1, edgeDistance / 20));
          circle.alpha = Math.min(
            circle.targetAlpha,
            circle.alpha + 0.02
          ) * edgeOpacity;

          circle.x += circle.dx;
          circle.y += circle.dy;
          circle.translateX +=
            (mouse.current.x / (staticity / circle.magnetism) -
              circle.translateX) /
            ease;
          circle.translateY +=
            (mouse.current.y / (staticity / circle.magnetism) -
              circle.translateY) /
            ease;

          if (
            circle.x < -circle.size ||
            circle.x > width + circle.size ||
            circle.y < -circle.size ||
            circle.y > height + circle.size
          ) {
            Object.assign(circle, createCircle());
          }
        }

        context.beginPath();
        context.arc(
          circle.x + circle.translateX,
          circle.y + circle.translateY,
          circle.size,
          0,
          Math.PI * 2
        );
        context.fillStyle = `rgba(255, 255, 255, ${circle.alpha})`;
        context.fill();
      }
    };

    const stopAnimation = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const render = () => {
      animationFrameId = null;
      if (disposed || !pageVisible || reducedMotion) return;
      drawFrame(true);
      animationFrameId = window.requestAnimationFrame(render);
    };

    const startAnimation = () => {
      if (
        disposed ||
        !pageVisible ||
        reducedMotion ||
        animationFrameId !== null
      ) {
        return;
      }
      animationFrameId = window.requestAnimationFrame(render);
    };

    const resizeCanvas = () => {
      width = container.offsetWidth;
      height = container.offsetHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Reset the transform instead of multiplying it on every resize.
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      circles = Array.from({ length: particleCount }, createCircle);

      drawFrame(false);
      startAnimation();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - width / 2;
      const y = event.clientY - rect.top - height / 2;

      if (
        x >= -width / 2 &&
        x <= width / 2 &&
        y >= -height / 2 &&
        y <= height / 2
      ) {
        mouse.current.x = x;
        mouse.current.y = y;
      }
    };

    const handleVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      if (pageVisible) {
        drawFrame(false);
        startAnimation();
      } else {
        stopAnimation();
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopAnimation();
        drawFrame(false);
      } else {
        startAnimation();
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      disposed = true;
      stopAnimation();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
    };
  }, [quantity, staticity, ease, refresh]);

  return (
    <div
      className={cn(
        className,
        "dark:bg-gradient-to-tl from-black via-zinc-600/20 to-black"
      )}
      ref={canvasContainerRef}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
