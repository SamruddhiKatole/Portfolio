"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import * as THREE from "three";

/* Multi-color star field with size variation */
function Stars({ count = 1400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    // Star color palette
    const palette = [
      new THREE.Color("#a8d8ff"), // blue-white
      new THREE.Color("#ffffff"), // pure white
      new THREE.Color("#ffe4b3"), // warm yellow
      new THREE.Color("#5ee9f5"), // cyan accent
      new THREE.Color("#c9b8ff"), // soft violet
      new THREE.Color("#ffd4a8"), // orange-ish
    ];

    for (let i = 0; i < count; i++) {
      const r = 11 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.007;
    ref.current.rotation.x += delta * 0.0025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* Nebula particle cloud in the background */
function Nebula() {
  const ref = useRef<THREE.Points>(null!);
  const count = 300;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const center = new THREE.Vector3(-6, 3, -12);
    const nebulaColors = [
      new THREE.Color("#3b0a8a"),
      new THREE.Color("#0a1a4a"),
      new THREE.Color("#1a4a5a"),
      new THREE.Color("#5ee9f5").multiplyScalar(0.3),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = center.x + (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = center.y + (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = center.z + (Math.random() - 0.5) * 6;
      const c = nebulaColors[Math.floor(Math.random() * nebulaColors.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((_, delta) => {
    ref.current.rotation.z += delta * 0.003;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.2}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function Starfield() {
  return (
    <>
      <Stars count={1400} />
      <Nebula />

      {/* Infinite grid floor — cyan telemetry lines */}
      <Grid
        args={[50, 50]}
        position={[0, -3.0, 0]}
        cellSize={0.9}
        cellThickness={0.45}
        cellColor="#5EE9F510"
        sectionSize={4.5}
        sectionThickness={0.9}
        sectionColor="#5EE9F50C"
        fadeDistance={24}
        fadeStrength={5}
        followCamera={false}
        infiniteGrid
      />
    </>
  );
}
