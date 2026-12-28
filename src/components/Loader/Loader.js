import React, { useEffect, useRef, useState } from "react";
import {
  preloadCurrentPageImage,
  preloadImageAssets,
} from "./imageAssets";
import ImagesLoadingContext from "../Images/ImagesLoadingContext";
import "./Loader.css";

function easeOut(value) {
  const raw = Math.max(0, Math.min(1, value));
  return 1 - Math.pow(1 - raw, 3);
}

export default function Loader({ children, minDuration = 1800 }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [currentImageReady, setCurrentImageReady] = useState(false);
  const startRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    preloadCurrentPageImage().then(() => {
      if (!cancelled) setCurrentImageReady(true);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setProgress(100);
      return undefined;
    }

    startRef.current = performance.now();
    const loop = (now) => {
      const elapsed = now - startRef.current;
      const nextProgress = Math.min(100, (elapsed / minDuration) * 100);
      setProgress(nextProgress);
      if (nextProgress < 100) rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [minDuration]);

  useEffect(() => {
    if (!currentImageReady || progress < 100) return undefined;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const hideTimer = setTimeout(() => setHidden(true), reducedMotion ? 250 : 450);
    return () => clearTimeout(hideTimer);
  }, [currentImageReady, progress]);

  useEffect(() => {
    if (!hidden) return undefined;
    let cancelled = false;
    let idleCallbackId;
    let timeoutId;
    const startPreloading = () => {
      if (!cancelled) preloadImageAssets();
    };
    if ("requestIdleCallback" in window) {
      idleCallbackId = window.requestIdleCallback(startPreloading, { timeout: 2000 });
    } else {
      timeoutId = setTimeout(startPreloading, 500);
    }
    return () => {
      cancelled = true;
      if (idleCallbackId !== undefined) window.cancelIdleCallback(idleCallbackId);
      clearTimeout(timeoutId);
    };
  }, [hidden]);

  const reveal = easeOut(progress / 100);
  const shine = easeOut(Math.max(0, Math.min(1, (progress - 68) / 32)));
  const leaving = progress >= 100 && currentImageReady;

  return (
    <>
      {!hidden && (
        <div className={`loader-screen ${leaving ? "loader-screen--hide" : ""}`} aria-label="Loading Eco Voltex">
          <div
            className="loader-stage"
            style={{
              opacity: reveal,
              transform: `translateY(${(1 - reveal) * 10}px) scale(${0.97 + reveal * 0.03})`,
            }}
          >
            <div className="loader-glow" />
            <img
              className="loader-logo-image"
              src="/eco-voltex-header-logo.svg"
              alt="Eco Voltex"
              fetchPriority="high"
              draggable="false"
            />
            <div
              className="loader-shine"
              style={{
                opacity: shine > 0 && shine < 1 ? 1 : 0,
                transform: `translateX(${-120 + shine * 360}%) skewX(-14deg)`,
              }}
            />
          </div>
        </div>
      )}
      <ImagesLoadingContext.Provider value={hidden}>
        {children}
      </ImagesLoadingContext.Provider>
    </>
  );
}
