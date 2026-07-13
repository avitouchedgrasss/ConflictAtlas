"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { CONFLICTS } from "@/db/seed-data";
import { COUNTRY_MAP, statusColor } from "@/lib/geo";

function latLonToVec3(lat: number, lon: number, r: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return [
    -(r * Math.sin(phi) * Math.cos(theta)),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  ];
}

function ConflictPoints({
  data,
}: {
  data: { pos: [number, number, number]; color: string }[];
}) {
  const halos = useRef<THREE.Mesh[]>([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    halos.current.forEach((m, i) => {
      if (!m) return;
      const s = 1 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.8 + i * 0.9));
      m.scale.setScalar(s);
      (m.material as THREE.MeshBasicMaterial).opacity = 0.32 * (1.6 - s * 0.5);
    });
  });
  return (
    <group>
      {data.map((d, i) => (
        <group key={i} position={d.pos}>
          <mesh>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color={d.color} toneMapped={false} />
          </mesh>
          <mesh
            ref={(el) => {
              if (el) halos.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color={d.color} transparent opacity={0.3} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Globe({ points }: { points: { pos: [number, number, number]; color: string }[] }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.07;
  });
  return (
    <group ref={group}>
      {/* core */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial color="#0a0f17" metalness={0.5} roughness={0.55} transparent opacity={0.94} />
      </mesh>
      {/* grid */}
      <mesh>
        <sphereGeometry args={[2.006, 40, 26]} />
        <meshBasicMaterial color="#5b6b80" wireframe transparent opacity={0.16} />
      </mesh>
      {/* atmosphere */}
      <mesh scale={1.08}>
        <sphereGeometry args={[2, 40, 40]} />
        <meshBasicMaterial color="#e07a4e" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
      <ConflictPoints data={points} />
    </group>
  );
}

export function Globe3D({ className }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const points = useMemo(() => {
    const seen = new Set<string>();
    const arr: { pos: [number, number, number]; color: string }[] = [];
    for (const c of CONFLICTS) {
      const primaries = c.countries.filter((x) => x.role === "primary").map((x) => x.code);
      for (const code of primaries) {
        if (seen.has(code)) continue;
        seen.add(code);
        const country = COUNTRY_MAP.get(code);
        if (!country) continue;
        arr.push({ pos: latLonToVec3(country.lat, country.lon, 2.01), color: statusColor(c.status, "dark") });
      }
    }
    return arr;
  }, []);

  if (!mounted) {
    return <div className={className} />;
  }

  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0.6, 6], fov: 38 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 3, 5]} intensity={1.5} />
        <pointLight position={[-6, -2, -4]} intensity={0.7} color="#6e97b8" />
        <Suspense fallback={null}>
          <Globe points={points} />
          <Stars radius={60} depth={28} count={1400} factor={3} saturation={0} fade speed={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
