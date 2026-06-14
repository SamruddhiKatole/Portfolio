"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import * as THREE from "three";
import AvatarCore from "./AvatarCore";
import Starfield from "./Starfield";

/* Scroll-driven + pointer-driven camera rig */
function Rig() {
  const target = useRef(new THREE.Vector3());
  useFrame((state) => {
    const doc = typeof document !== "undefined" ? document.documentElement : null;
    const progress = doc
      ? doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight)
      : 0;

    // Zoom out and orbit as user scrolls
    const z = 5.5 + progress * 4.5;
    const x = Math.sin(progress * Math.PI) * 2.0 + state.pointer.x * 0.55;
    const y = 0.5 + state.pointer.y * 0.38 - progress * 0.8;

    state.camera.position.lerp(target.current.set(x, y, z), 0.042);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function CoreScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 5.5], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.25,
      }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        {/* Deep space fog for depth */}
        <fog attach="fog" args={["#05070d", 14, 32]} />
        {/* Very dim ambient so emissive materials pop */}
        <ambientLight intensity={0.1} />
        <Starfield />
        <AvatarCore />
      </Suspense>
      <Rig />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </Canvas>
  );
}
