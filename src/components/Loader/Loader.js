import React, { useEffect, useRef, useState } from "react";
import {
  preloadCurrentPageImage,
  preloadImageAssets,
} from "./imageAssets";
import ImagesLoadingContext from "../Images/ImagesLoadingContext";
import "./Loader.css";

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
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setProgress(100);
      return undefined;
    }

    startRef.current = performance.now();
    const loop = (now) => {
      const elapsed = now - startRef.current;
      const nextProgress = Math.min(100, (elapsed / minDuration) * 100);
      setProgress(nextProgress);

      if (nextProgress < 100) {
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [minDuration]);

  useEffect(() => {
    if (!currentImageReady || progress < 100) return undefined;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hideTimer = setTimeout(
      () => setHidden(true),
      reducedMotion ? 150 : 450
    );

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
      idleCallbackId = window.requestIdleCallback(startPreloading, {
        timeout: 2000,
      });
    } else {
      timeoutId = setTimeout(startPreloading, 500);
    }

    return () => {
      cancelled = true;
      if (idleCallbackId !== undefined) {
        window.cancelIdleCallback(idleCallbackId);
      }
      clearTimeout(timeoutId);
    };
  }, [hidden]);

  return (
    <>
      {!hidden && (
        <div
          className={`loader-screen ${progress >= 100 && currentImageReady ? "loader-screen--hide" : ""}`}
          role="status"
          aria-label="Loading Eco Voltex"
        >
          <div className="loader-content">
            <div className="loader-stage">
              <img
                className="loader-logo-image"
                src="/eco-voltex-header-logo.svg"
                alt="Eco Voltex"
                fetchPriority="high"
                draggable="false"
              />
            </div>

            <div
              className="loader-progress"
              role="progressbar"
              aria-label="Website loading progress"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={Math.round(progress)}
            >
              <div
                className="loader-progress__fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="loader-status">LOADING ECO VOLTEX...</p>
          </div>
        </div>
      )}
      <ImagesLoadingContext.Provider value={hidden}>
        {children}
      </ImagesLoadingContext.Provider>
    </>
  );
}
