"use client";

import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { Suspense } from "react";
import { useWebGLSupport } from "@/lib/webgl";

export function GlobalCanvas() {
  const hasWebGL = useWebGLSupport();

  if (!hasWebGL) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[9999] overflow-hidden mix-blend-screen"
      style={{ pointerEvents: "none" }}
    >
      <Canvas
        style={{ pointerEvents: "none" }}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <View.Port />
        </Suspense>
      </Canvas>
    </div>
  );
}
