"use client";

import { useRef, useMemo } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron, Torus, Sphere } from "@react-three/drei";
import * as THREE from "three";

/* ── Instanced orbiting particle ring ──────────────────────────────── */
function OrbitRing({
  count = 48,
  radius = 3,
  color = "#5EE9F5",
  speed = 0.4,
  yWobble = 0.15,
  particleSize = 0.045,
  tilt = 0,
  spread = { current: 0 },
}: {
  count?: number;
  radius?: number;
  color?: string;
  speed?: number;
  yWobble?: number;
  particleSize?: number;
  tilt?: number;
  spread?: { current: number };
}) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const obj = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed;
    // Clicking pushes the particle rings outward briefly
    const r = radius * (1 + spread.current * 0.25);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + t;
      const x = Math.cos(angle) * r;
      const baseY = Math.sin(angle * 2.3) * yWobble;
      const z = Math.sin(angle) * r;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      obj.position.set(x * cosT - baseY * sinT, x * sinT + baseY * cosT, z);
      const scale = 0.55 + Math.sin(angle * 4 + t * 2) * 0.45;
      obj.scale.setScalar(particleSize * scale * (1 + spread.current * 0.4));
      obj.updateMatrix();
      ref.current.setMatrixAt(i, obj.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} toneMapped={false} />
    </instancedMesh>
  );
}

/* ── Self-animating orbital torus ring ──────────────────────────────── */
function SpinRing({
  args,
  color,
  rSpeed = [0.45, 0.2, 0.1],
  initRot = [0, 0, 0],
  opacity = 0.78,
  boost = { current: 0 },
}: {
  args: [number, number, number, number];
  color: string;
  rSpeed?: [number, number, number];
  initRot?: [number, number, number];
  opacity?: number;
  boost?: { current: number };
}) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    // Click adds a spin boost
    const b = 1 + boost.current * 3;
    ref.current.rotation.x = initRot[0] + t * rSpeed[0] * b;
    ref.current.rotation.y = initRot[1] + t * rSpeed[1] * b;
    ref.current.rotation.z = initRot[2] + t * rSpeed[2] * b;
  });
  return (
    <Torus ref={ref} args={args}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.2}
        toneMapped={false}
        transparent
        opacity={opacity}
      />
    </Torus>
  );
}

/* ── Floating data-node cubes ──────────────────────────────────────── */
function DataNodes({ count = 8, radius = 3.8, color = "#FFB347" }: {
  count?: number;
  radius?: number;
  color?: string;
}) {
  const meshes = useRef<THREE.Mesh[]>([]);
  const positions = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const phi = Math.acos(-1 + (2 * i) / count);
        const theta = Math.sqrt(count * Math.PI) * phi;
        return new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        );
      }),
    [count, radius]
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    meshes.current.forEach((m, i) => {
      if (!m) return;
      m.position.x = positions[i].x + Math.sin(t * 0.4 + i) * 0.25;
      m.position.y = positions[i].y + Math.cos(t * 0.35 + i * 0.7) * 0.25;
      m.position.z = positions[i].z + Math.sin(t * 0.3 + i * 1.2) * 0.2;
      m.rotation.x = t * 0.6 + i;
      m.rotation.y = t * 0.4 + i * 0.5;
    });
  });

  return (
    <>
      {positions.map((pos, i) => (
        <mesh
          key={i}
          ref={(el: THREE.Mesh) => {
            if (el) meshes.current[i] = el;
          }}
          position={pos}
        >
          <boxGeometry args={[0.08, 0.08, 0.08]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

const SHOCK_DUR = 1.0;
const SHOCK_COLORS = ["#5EE9F5", "#8B6CFF", "#FFB347", "#FF8A3D"];

/* ── Main AvatarCore export — now interactive / "playable" ─────────── */
export default function AvatarCore({ pulse = 0 }: { pulse?: number }) {
  const group = useRef<THREE.Group>(null!);
  const coreShell = useRef<THREE.Mesh>(null!);
  const innerCore = useRef<THREE.Mesh>(null!);
  const innerGlow = useRef<THREE.Mesh>(null!);
  const outerHalo = useRef<THREE.Mesh>(null!);
  const lightsGrp = useRef<THREE.Group>(null!);

  // Interaction state (refs so they don't trigger re-renders)
  const clickImpulse = useRef(0);   // 0..1 burst, decays
  const spinVel = useRef(0);        // angular kick, decays
  const spinOffset = useRef(0);     // accumulated rotation
  const spread = useRef(0);         // particle outward push, shared into rings
  const ringBoost = useRef(0);      // ring spin-up, shared into SpinRings

  // Shockwave ring pool
  const shockMeshes = useRef<THREE.Mesh[]>([]);
  const shockTimes = useRef<number[]>([SHOCK_DUR, SHOCK_DUR, SHOCK_DUR, SHOCK_DUR]);
  const shockColor = useRef<number>(0);

  function fireShock() {
    let idx = shockTimes.current.findIndex((t) => t >= SHOCK_DUR);
    if (idx === -1) idx = 0;
    shockTimes.current[idx] = 0;
    const m = shockMeshes.current[idx];
    if (m) {
      const c = SHOCK_COLORS[shockColor.current % SHOCK_COLORS.length];
      (m.material as THREE.MeshBasicMaterial).color.set(c);
    }
    shockColor.current++;
  }

  function handlePointerDown(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    clickImpulse.current = 1;
    spinVel.current += (Math.random() > 0.5 ? 1 : -1) * 0.7;
    spread.current = 1;
    ringBoost.current = 1;
    fireShock();
  }

  function hoverOn(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
  }
  function hoverOff() {
    document.body.style.cursor = "auto";
  }

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    const d = Math.min(1, delta);

    // Decay interaction values
    clickImpulse.current += (0 - clickImpulse.current) * d * 4;
    spinVel.current += (0 - spinVel.current) * d * 2.5;
    spread.current += (0 - spread.current) * d * 2.2;
    ringBoost.current += (0 - ringBoost.current) * d * 2;
    spinOffset.current += spinVel.current * delta;

    // Idle float
    group.current.position.y = Math.sin(t * 0.62) * 0.14;

    // Pointer parallax + click spin
    const targetY = pointer.x * 0.55 + spinOffset.current;
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.06;
    group.current.rotation.x += (-pointer.y * 0.28 - group.current.rotation.x) * 0.028;

    // Shell breathing + click pop
    const s = 1 + Math.sin(t * 1.45) * 0.038 + pulse * 0.14 + clickImpulse.current * 0.32;
    coreShell.current.scale.setScalar(s);

    // Inner core fast pulse + click flash
    const ip = 1 + Math.sin(t * 2.9) * 0.2 + clickImpulse.current * 0.6;
    innerCore.current.scale.setScalar(ip);
    innerGlow.current.scale.setScalar(ip * 1.5);
    const coreMat = innerCore.current.material as THREE.MeshStandardMaterial;
    coreMat.emissiveIntensity = 6 + clickImpulse.current * 14;
    const glowMat = innerGlow.current.material as THREE.MeshStandardMaterial;
    glowMat.opacity = 0.28 + clickImpulse.current * 0.45;

    // Outer halo
    const oh = 1 + Math.sin(t * 0.5) * 0.06 + clickImpulse.current * 0.15;
    outerHalo.current.scale.setScalar(oh);

    // Orbit lights
    lightsGrp.current.rotation.y = t * 0.85 * (1 + ringBoost.current * 2);
    lightsGrp.current.rotation.x = Math.sin(t * 0.32) * 0.65;

    // Advance shockwaves
    for (let i = 0; i < shockTimes.current.length; i++) {
      const m = shockMeshes.current[i];
      if (!m) continue;
      const st = shockTimes.current[i];
      if (st < SHOCK_DUR) {
        const nt = st + delta;
        shockTimes.current[i] = nt;
        const p = nt / SHOCK_DUR;
        m.visible = true;
        m.scale.setScalar(0.6 + p * 6.5);
        (m.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.85;
      } else if (m.visible) {
        m.visible = false;
      }
    }
  });

  return (
    <group
      ref={group}
      onPointerDown={handlePointerDown}
      onPointerOver={hoverOn}
      onPointerOut={hoverOff}
    >
      {/* ── Shockwave ring pool (click effect) ────────────────────── */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          ref={(el: THREE.Mesh) => {
            if (el) shockMeshes.current[i] = el;
          }}
          visible={false}
        >
          <torusGeometry args={[1, 0.02, 8, 80]} />
          <meshBasicMaterial color="#5EE9F5" transparent opacity={0} toneMapped={false} />
        </mesh>
      ))}

      {/* ── Outer energy halo ─────────────────────────────────────── */}
      <Sphere ref={outerHalo} args={[3.8, 32, 32]}>
        <meshStandardMaterial
          color="#5EE9F5"
          transparent
          opacity={0.022}
          side={THREE.BackSide}
          emissive="#5EE9F5"
          emissiveIntensity={0.1}
        />
      </Sphere>

      {/* ── Mid atmosphere ────────────────────────────────────────── */}
      <Sphere args={[2.1, 32, 32]}>
        <meshStandardMaterial
          color="#8B6CFF"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
          emissive="#8B6CFF"
          emissiveIntensity={0.06}
        />
      </Sphere>

      {/* ── Main distorted shell ──────────────────────────────────── */}
      <Icosahedron ref={coreShell} args={[1, 6]}>
        <MeshDistortMaterial
          color="#0d0520"
          emissive="#8B6CFF"
          emissiveIntensity={0.65}
          roughness={0.06}
          metalness={0.96}
          distort={0.3}
          speed={1.5}
          transparent
          opacity={0.92}
        />
      </Icosahedron>

      {/* ── Wireframe overlay ─────────────────────────────────────── */}
      <Icosahedron args={[1.04, 2]}>
        <meshBasicMaterial color="#5EE9F5" wireframe transparent opacity={0.16} />
      </Icosahedron>

      {/* ── Inner bright core ─────────────────────────────────────── */}
      <Sphere ref={innerCore} args={[0.36, 32, 32]}>
        <meshStandardMaterial color="#ffffff" emissive="#5EE9F5" emissiveIntensity={6} toneMapped={false} />
      </Sphere>

      {/* ── Inner glow bloom ──────────────────────────────────────── */}
      <Sphere ref={innerGlow} args={[0.52, 20, 20]}>
        <meshStandardMaterial
          color="#5EE9F5"
          emissive="#5EE9F5"
          emissiveIntensity={1.2}
          transparent
          opacity={0.28}
          toneMapped={false}
        />
      </Sphere>

      {/* ── Orbital torus rings ───────────────────────────────────── */}
      <SpinRing args={[1.88, 0.016, 16, 120]} color="#5EE9F5" rSpeed={[0.42, 0.16, 0.07]} initRot={[Math.PI / 2, 0, 0]} boost={ringBoost} />
      <SpinRing args={[2.24, 0.011, 16, 100]} color="#8B6CFF" rSpeed={[0.28, -0.38, 0.13]} initRot={[Math.PI / 3, Math.PI / 6, 0]} opacity={0.7} boost={ringBoost} />
      <SpinRing args={[2.6, 0.008, 16, 100]} color="#FF8A3D" rSpeed={[-0.21, 0.31, -0.16]} initRot={[-Math.PI / 4, Math.PI / 3, 0]} opacity={0.6} boost={ringBoost} />
      <SpinRing args={[2.95, 0.006, 16, 100]} color="#FFB347" rSpeed={[0.17, -0.23, 0.27]} initRot={[Math.PI / 6, -Math.PI / 4, Math.PI / 5]} opacity={0.5} boost={ringBoost} />

      {/* ── Orbiting particle streams ─────────────────────────────── */}
      <OrbitRing count={56} radius={3.15} color="#5EE9F5" speed={0.30} yWobble={0.2} tilt={0} spread={spread} />
      <OrbitRing count={44} radius={3.65} color="#8B6CFF" speed={-0.22} yWobble={0.15} particleSize={0.032} tilt={0.8} spread={spread} />
      <OrbitRing count={30} radius={2.35} color="#FFB347" speed={0.46} yWobble={0.08} particleSize={0.055} tilt={1.2} spread={spread} />
      <OrbitRing count={20} radius={4.1} color="#FF8A3D" speed={0.18} yWobble={0.3} particleSize={0.028} tilt={-0.5} spread={spread} />

      {/* ── Floating data nodes ───────────────────────────────────── */}
      <DataNodes count={10} radius={3.9} color="#FFB347" />
      <DataNodes count={6} radius={4.5} color="#5EE9F5" />

      {/* ── Rotating ambient lights ───────────────────────────────── */}
      <group ref={lightsGrp}>
        <pointLight position={[3.8, 2.2, 2.2]} intensity={80} color="#5EE9F5" distance={12} />
        <pointLight position={[-3.2, -1.8, 1.8]} intensity={60} color="#8B6CFF" distance={12} />
        <pointLight position={[0.5, -2.8, 3.2]} intensity={40} color="#FF8A3D" distance={10} />
        <pointLight position={[2.2, 3.8, -2.2]} intensity={50} color="#FFB347" distance={11} />
      </group>

      <pointLight position={[0, 0, 0]} intensity={12} color="#8B6CFF" distance={6} />
    </group>
  );
}
