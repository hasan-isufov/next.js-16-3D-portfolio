"use client";

import React, { useRef, useEffect } from "react";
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
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const circles = useRef<Circle[]>([]);
  const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const canvasSize = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const canvasRect = useRef<{ left: number; top: number }>({ left: 0, top: 0 });
  const dprRef = useRef(1);
  const animationFrame = useRef<number | null>(null);
  const reducedMotion = useRef(false);

  const circleParams = (): Circle => {
    const x = Math.floor(Math.random() * canvasSize.current.w);
    const y = Math.floor(Math.random() * canvasSize.current.h);
    const size = Math.floor(Math.random() * 2) + 0.1;
    const targetAlpha = parseFloat((Math.random() * 0.6 + 0.1).toFixed(1));
    const dx = (Math.random() - 0.5) * 0.2;
    const dy = (Math.random() - 0.5) * 0.2;
    const magnetism = 0.1 + Math.random() * 4;
    return {
      x,
      y,
      translateX: 0,
      translateY: 0,
      size,
      alpha: 0,
      targetAlpha,
      dx,
      dy,
      magnetism,
    };
  };

  const drawCircle = (circle: Circle, update = false) => {
    const ctx = context.current;
    if (!ctx) return;
    const dpr = dprRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, circle.translateX * dpr, circle.translateY * dpr);
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.size, 0, 2 * Math.PI);
    ctx.fillStyle = `rgba(255, 255, 255, ${circle.alpha})`;
    ctx.fill();

    if (!update) {
      circles.current.push(circle);
    }
  };

  const clearContext = () => {
    const ctx = context.current;
    if (!ctx) return;
    const dpr = dprRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);
  };

  const resizeCanvas = () => {
    if (canvasContainerRef.current && canvasRef.current && context.current) {
      circles.current.length = 0;
      const isMobile = window.innerWidth < 768;
      dprRef.current = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvasSize.current.w = canvasContainerRef.current.offsetWidth;
      canvasSize.current.h = canvasContainerRef.current.offsetHeight;
      const rect = canvasRef.current.getBoundingClientRect();
      canvasRect.current.left = rect.left;
      canvasRect.current.top = rect.top;
      canvasRef.current.width = canvasSize.current.w * dprRef.current;
      canvasRef.current.height = canvasSize.current.h * dprRef.current;
      canvasRef.current.style.width = `${canvasSize.current.w}px`;
      canvasRef.current.style.height = `${canvasSize.current.h}px`;
      context.current.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
    }
  };

  const drawParticles = () => {
    clearContext();
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? Math.min(quantity, 14) : quantity;
    for (let i = 0; i < particleCount; i++) {
      drawCircle(circleParams());
    }
  };

  const initCanvas = () => {
    resizeCanvas();
    drawParticles();
  };

  const animate = () => {
    clearContext();
    const w = canvasSize.current.w;
    const h = canvasSize.current.h;
    const list = circles.current;
    const mouseX = mouse.current.x;
    const mouseY = mouse.current.y;

    for (let i = list.length - 1; i >= 0; i--) {
      const circle = list[i];
      const dLeft = circle.x + circle.translateX - circle.size;
      const dRight = w - circle.x - circle.translateX - circle.size;
      const dTop = circle.y + circle.translateY - circle.size;
      const dBottom = h - circle.y - circle.translateY - circle.size;
      const closestEdge = Math.min(dLeft, dRight, dTop, dBottom);
      const remapClosestEdge = closestEdge > 0 ? closestEdge / 20 : 0;

      if (remapClosestEdge > 1) {
        circle.alpha += 0.02;
        if (circle.alpha > circle.targetAlpha) {
          circle.alpha = circle.targetAlpha;
        }
      } else {
        circle.alpha = circle.targetAlpha * remapClosestEdge;
      }

      circle.x += circle.dx;
      circle.y += circle.dy;
      circle.translateX +=
        (mouseX / (staticity / circle.magnetism) - circle.translateX) / ease;
      circle.translateY +=
        (mouseY / (staticity / circle.magnetism) - circle.translateY) / ease;

      if (
        circle.x < -circle.size ||
        circle.x > w + circle.size ||
        circle.y < -circle.size ||
        circle.y > h + circle.size
      ) {
        list[i] = circleParams();
        drawCircle(list[i], true);
      } else {
        drawCircle(circle, true);
      }
    }

    if (!reducedMotion.current && !document.hidden) {
      animationFrame.current = window.requestAnimationFrame(animate);
    } else {
      animationFrame.current = null;
    }
  };

  useEffect(() => {
    if (canvasRef.current) {
      context.current = canvasRef.current.getContext("2d", { alpha: true });
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    reducedMotion.current = motionPreference.matches;
    initCanvas();

    const startAnimation = () => {
      if (
        !reducedMotion.current &&
        !document.hidden &&
        animationFrame.current === null
      ) {
        animationFrame.current = window.requestAnimationFrame(animate);
      }
    };

    const stopAnimation = () => {
      if (animationFrame.current !== null) {
        window.cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      reducedMotion.current = event.matches;
      if (event.matches) {
        stopAnimation();
        initCanvas();
      } else {
        startAnimation();
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initCanvas();
        if (!reducedMotion.current) startAnimation();
      }, 150);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const { w, h } = canvasSize.current;
      const x = event.clientX - canvasRect.current.left - w / 2;
      const y = event.clientY - canvasRect.current.top - h / 2;
      if (x < w / 2 && x > -w / 2 && y < h / 2 && y > -h / 2) {
        mouse.current.x = x;
        mouse.current.y = y;
      }
    };

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize, { passive: true });
    motionPreference.addEventListener("change", handleMotionPreference);
    if (isFinePointer) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }
    startAnimation();

    return () => {
      stopAnimation();
      if (resizeTimer) clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      motionPreference.removeEventListener("change", handleMotionPreference);
      if (isFinePointer) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  useEffect(() => {
    if (refresh) initCanvas();
  }, [refresh]);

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
