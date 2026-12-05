"use client";

import { useSyncExternalStore } from "react";

let cachedWebGLSupport: boolean | null = null;

export function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");

    cachedWebGLSupport = Boolean(
      gl && typeof (gl as WebGLRenderingContext).getParameter === "function"
    );
  } catch {
    cachedWebGLSupport = false;
  }

  return cachedWebGLSupport;
}

const emptySubscribe = () => () => {};

/**
 * Returns `true` if WebGL is available on the client, `false` during SSR or when blocked (e.g. Brave).
 */
export function useWebGLSupport(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => checkWebGLSupport(),
    () => false
  );
}
