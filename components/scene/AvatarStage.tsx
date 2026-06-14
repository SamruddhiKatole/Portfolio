"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import * as THREE from "three";
import AvatarCore from "./AvatarCore";
import Starfield from "./Starfield";

/* Section → camera target. Orbits around the energy orb (centered at origin). */
const CAM: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [0, 0.4, 6.0], look: [0, 0, 0] },    // 0 intro
  { pos: [-2.6, 0.7, 5.4], look: [0, 0, 0] }, // 1 experience (orbit left)
  { pos: [0, 1.1, 7.6], look: [0, 0, 0] },    // 2 skills (pull back)
  { pos: [2.6, 0.6, 5.4], look: [0, 0, 0] },  // 3 projects (orbit right)
  { pos: [-1.6, 0.3, 6.0], look: [0, 0, 0] }, // 4 vault
  { pos: [0, 0.3, 5.0], look: [0, 0, 0] },    // 5 contact (closer)
];

const ACCENTS = ["#5EE9F5", "#5EE9F5", "#8B6CFF", "#FFB347", "#FF8A3D", "#5EE9F5"];

/* Scroll-driven camera rig + accent light that transition between sections */
function Rig({ section }: { section: number }) {
  const camPos = useRef(new THREE.Vector3(...CAM[0].pos));
  const camLook = useRef(new THREE.Vector3(...CAM[0].look));
  const accent = useRef(new THREE.Color(ACCENTS[0]));
  const keyLight = useRef<THREE.PointLight>(null!);
  const rimLight = useRef<THREE.PointLight>(null!);

  useFrame((state) => {
    const i = Math.max(0, Math.min(CAM.length - 1, section));
    const tp = CAM[i];

    // Pointer adds subtle parallax to the target camera position
    const px = state.pointer.x * 0.4;
    const py = state.pointer.y * 0.3;

    camPos.current.lerp(
      new THREE.Vector3(tp.pos[0] + px, tp.pos[1] + py, tp.pos[2]),
      0.04
    );
    camLook.current.lerp(new THREE.Vector3(...tp.look), 0.04);

    state.camera.position.copy(camPos.current);
    state.camera.lookAt(camLook.current);

    // Accent color transition
    accent.current.lerp(new THREE.Color(ACCENTS[i]), 0.04);
    if (keyLight.current) keyLight.current.color.copy(accent.current);
    if (rimLight.current) rimLight.current.color.copy(accent.current);
  });

  return (
    <>
      <pointLight ref={keyLight} position={[3, 3.5, 3]} intensity={45} distance={16} color={ACCENTS[0]} />
      <pointLight ref={rimLight} position={[-3, 2, -2]} intensity={35} distance={16} color={ACCENTS[0]} />
      <pointLight position={[0, 1.5, 2]} intensity={12} distance={8} color="#ffffff" />
    </>
  );
}

/* Floating ambient particles around the avatar */
function FloatingMotes({ count = 60 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useRef<Float32Array>(
    (() => {
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        arr[i * 3] = (Math.random() - 0.5) * 8;
        arr[i * 3 + 1] = Math.random() * 5;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      }
      return arr;
    })()
  );

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.04;
    const t = state.clock.elapsedTime;
    ref.current.position.y = Math.sin(t * 0.3) * 0.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions.current, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#9fd8ff" transparent opacity={0.6} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function AvatarStage() {
  const [section, setSection] = useState(0);

  useEffect(() => {
    // Map scroll progress (0..1) → section index with light hysteresis.
    const bands = [0.1, 0.28, 0.45, 0.63, 0.8]; // 6 zones
    const onScroll = () => {
      const doc = document.documentElement;
      const p = doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight);
      let idx = 0;
      for (let i = 0; i < bands.length; i++) if (p >= bands[i]) idx = i + 1;
      setSection(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Canvas
      camera={{ position: CAM[0].pos, fov: 42 }}
      dpr={[1, 1.8]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      className="!fixed inset-0"
    >
      <Suspense fallback={null}>
        <fog attach="fog" args={["#05070d", 9, 26]} />
        <ambientLight intensity={0.12} />
        <Starfield />
        <FloatingMotes />
        <AvatarCore pulse={section === 2 ? 0.4 : 0} />
        <Rig section={section} />
      </Suspense>
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </Canvas>
  );
}
