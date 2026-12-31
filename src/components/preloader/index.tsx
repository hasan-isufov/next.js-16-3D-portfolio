"use client";
import {
  useState,
  useEffect,
  createContext,
  ReactNode,
  useContext,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { AnimatePresence } from "framer-motion";

import Loader from "./loader";
import gsap from "gsap";

type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};
const INITIAL: PreloaderContextType = {
  isLoading: true,
  loadingPercent: 0,
  bypassLoading: () => {},
};
export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

type PreloaderProps = {
  children: ReactNode;
  disabled?: boolean;
};

export const usePreloader = () => {
  const context = useContext(preloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within a PreloaderProvider");
  }
  return context;
};
const LOADING_TIME = 0.65;
function Preloader({ children, disabled = false }: PreloaderProps) {
  const [isLoading, setIsLoading] = useState(!disabled);
  const [loadingPercent, setLoadingPercent] = useState(disabled ? 100 : 0);
  const loadingTween = useRef<gsap.core.Tween | null>(null);
  const lastStepRef = useRef(0);

  const bypassLoading = useCallback(() => {
    loadingTween.current?.progress(0.99).kill();
    setLoadingPercent(100);
    setIsLoading(false);
  }, []);

  const loadingPercentRef = useRef<{ value: number }>({ value: 0 });
  useEffect(() => {
    if (disabled) return;
    loadingTween.current = gsap.to(loadingPercentRef.current, {
      value: 100,
      duration: LOADING_TIME,
      ease: "power2.out",
      onUpdate: () => {
        const stepped = Math.floor(loadingPercentRef.current.value / 10) * 10;
        if (stepped !== lastStepRef.current) {
          lastStepRef.current = stepped;
          setLoadingPercent(stepped);
        }
      },
      onComplete: () => {
        setLoadingPercent(100);
        setIsLoading(false);
      },
    });
    return () => {
      loadingTween.current?.kill();
    };
  }, [disabled]);

  const value = useMemo(
    () => ({ isLoading, bypassLoading, loadingPercent }),
    [isLoading, bypassLoading, loadingPercent]
  );

  return (
    <preloaderContext.Provider value={value}>
      <AnimatePresence mode="wait">{isLoading && <Loader />}</AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}

export default Preloader;
