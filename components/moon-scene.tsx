"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { useMemo, useRef } from "react";

function Moon() {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#d6b56d"),
      roughness: 0.85,
      metalness: 0.15,
    });
    return mat;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.12;
      mesh.current.rotation.x = Math.sin(t * 0.15) * 0.06;
    }
  });

  return (
    <mesh ref={mesh} position={[0, 0.05, 0]}>
      <sphereGeometry args={[1.05, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Orbits() {
  const group = useRef<THREE.Group>(null);

  const rings = useMemo(() => {
    const arr: { r: number; w: number; a: number }[] = [];
    for (let i = 0; i < 5; i++) {
      arr.push({ r: 1.55 + i * 0.32, w: 0.008 + i * 0.002, a: 0.12 + i * 0.08 });
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) group.current.rotation.z = t * 0.08;
  });

  return (
    <group ref={group}>
      {rings.map((ring, idx) => (
        <mesh key={idx} rotation={[Math.PI / 2, 0, idx * 0.6]}>
          <torusGeometry args={[ring.r, ring.w, 16, 200]} />
          <meshStandardMaterial
            color="#f3e6c6"
            emissive="#d6b56d"
            emissiveIntensity={0.35}
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

function SparkDust() {
  const points = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const count = 650;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.2;
      pos[i * 3 + 0] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));

    const m = new THREE.PointsMaterial({
      size: 0.02,
      color: new THREE.Color("#d6b56d"),
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    return { geometry: g, material: m };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (points.current) {
      points.current.rotation.y = t * 0.08;
      points.current.rotation.x = Math.sin(t * 0.06) * 0.05;
    }
  });

  return <points ref={points} geometry={geometry} material={material} />;
}

export function MoonScene() {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(900px_circle_at_50%_25%,rgba(214,181,109,0.12),rgba(6,7,11,0)_58%)] shadow-glow2">
      <Canvas camera={{ position: [0, 0.6, 4.2], fov: 48 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 6, 3]} intensity={1.1} color="#f3e6c6" />
        <pointLight position={[-3, -2, 2]} intensity={0.6} color="#d6b56d" />
        <Stars radius={80} depth={40} count={1200} factor={2} saturation={0} fade />
        <group position={[0, 0, 0]}>
          <Orbits />
          <SparkDust />
          <Moon />
        </group>
      </Canvas>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl animate-drift" />
        <div className="absolute -right-28 -bottom-28 h-72 w-72 rounded-full bg-gold/10 blur-3xl animate-drift" />
      </div>
    </div>
  );
}
