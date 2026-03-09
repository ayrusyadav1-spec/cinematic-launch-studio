"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { AdaptiveDpr, Environment, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type ProductCanvasProps = {
  progress: number;
};

type Pointer = {
  x: number;
  y: number;
};

type Part = {
  position: [number, number, number];
  explode: [number, number, number];
  scale: [number, number, number];
  color: string;
};

const partConfig: Part[] = [
  {
    position: [0, 0, 0],
    explode: [0, 0, 0],
    scale: [1.7, 0.35, 1.05],
    color: "#dce5ff"
  },
  {
    position: [0, 0.42, 0],
    explode: [0, 0.95, -0.4],
    scale: [1.62, 0.06, 0.98],
    color: "#ffffff"
  },
  {
    position: [0, -0.32, 0],
    explode: [0, -0.9, 0.6],
    scale: [1.5, 0.09, 0.82],
    color: "#88dbff"
  },
  {
    position: [-0.62, 0, 0],
    explode: [-1.2, 0.25, -0.55],
    scale: [0.22, 0.4, 0.7],
    color: "#95a3c3"
  },
  {
    position: [0.62, 0, 0],
    explode: [1.2, -0.2, 0.35],
    scale: [0.22, 0.4, 0.7],
    color: "#95a3c3"
  }
];

function MobileFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-800/50 to-sky-900/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(157,232,255,0.2),transparent_45%)]" />
      <div className="relative glass-panel rounded-3xl px-8 py-6 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-neon">Mobile Performance Mode</p>
        <h3 className="story-title mt-3 text-2xl">Interactive 3D reduced on mobile</h3>
        <p className="mt-2 text-sm text-steel">Desktop unlocks full cinematic orbit, lighting, and exploded assembly.</p>
      </div>
    </div>
  );
}

function CursorLight({ pointer }: { pointer: Pointer }) {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (!lightRef.current) return;

    const target = new THREE.Vector3(pointer.x * 4, pointer.y * 1.8, 3.2);
    lightRef.current.position.lerp(target, 0.12);
  });

  return <pointLight ref={lightRef} intensity={14} distance={14} color="#9de8ff" />;
}

function CameraRig({ progress }: { progress: number }) {
  const { camera } = useThree();

  useFrame(() => {
    const zoomProgress = THREE.MathUtils.clamp(progress / 0.18, 0, 1);
    const targetZ = THREE.MathUtils.lerp(6.5, 3.2, zoomProgress);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
  });

  return null;
}

function FeatureLayers({ progress, pointer }: { progress: number; pointer: Pointer }) {
  const layerRef = useRef<THREE.Group>(null);
  const reveal = THREE.MathUtils.clamp((progress - 0.38) / 0.22, 0, 1);

  useFrame(() => {
    if (!layerRef.current) return;

    layerRef.current.position.x = THREE.MathUtils.lerp(layerRef.current.position.x, pointer.x * 0.35, 0.06);
    layerRef.current.position.y = THREE.MathUtils.lerp(layerRef.current.position.y, pointer.y * 0.2, 0.06);
    layerRef.current.children.forEach((child, index) => {
      const mesh = child as THREE.Mesh;
      const targetZ = -1.2 - index * 0.45 + reveal * 0.7;
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, targetZ, 0.08);
      (mesh.material as THREE.MeshBasicMaterial).opacity = reveal * 0.9;
    });
  });

  return (
    <group ref={layerRef}>
      {[0, 1, 2].map((entry) => (
        <mesh key={entry} position={[entry * 0.2 - 0.2, entry * 0.12 - 0.08, -2.2]}>
          <planeGeometry args={[2.8 - entry * 0.4, 1.25 - entry * 0.1]} />
          <meshBasicMaterial transparent opacity={0} color={entry === 0 ? "#71d7ff" : "#ffffff"} />
        </mesh>
      ))}
    </group>
  );
}

function ProductAssembly({ progress, pointer }: { progress: number; pointer: Pointer }) {
  const rootRef = useRef<THREE.Group>(null);
  const partRefs = useRef<Array<THREE.Mesh | null>>([]);
  const controlsRef = useRef<any>(null);
  const [hoveredPart, setHoveredPart] = useState<number | null>(null);
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state, delta) => {
    if (!rootRef.current) return;

    const elapsed = state.clock.getElapsedTime() + floatOffset;
    const explode = THREE.MathUtils.clamp((progress - 0.2) / 0.2, 0, 1);
    const parallax = THREE.MathUtils.clamp((progress - 0.42) / 0.22, 0, 1);

    rootRef.current.rotation.y += delta * (0.14 + pointer.x * 0.02);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      pointer.y * 0.2 + Math.sin(elapsed * 0.8) * 0.05,
      0.06
    );
    rootRef.current.position.y = Math.sin(elapsed * 0.6) * 0.08;

    partRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const config = partConfig[index];
      const hoverBoost = hoveredPart === index ? 0.22 : 0;

      mesh.position.x = THREE.MathUtils.lerp(
        mesh.position.x,
        config.position[0] + config.explode[0] * explode + pointer.x * 0.18 * parallax,
        0.1
      );
      mesh.position.y = THREE.MathUtils.lerp(
        mesh.position.y,
        config.position[1] + config.explode[1] * explode + pointer.y * 0.12 * parallax,
        0.1
      );
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, config.position[2] + config.explode[2] * explode, 0.1);
      mesh.rotation.y += delta * 0.15 * explode;
      mesh.scale.setScalar(1 + hoverBoost);
    });

    controlsRef.current?.update();
  });

  const viewerMode = progress > 0.6 && progress < 0.8;

  return (
    <>
      <group ref={rootRef}>
        {partConfig.map((part, index) => (
          <mesh
            key={index}
            ref={(mesh) => {
              partRefs.current[index] = mesh;
            }}
            position={part.position}
            onPointerOver={() => setHoveredPart(index)}
            onPointerOut={() => setHoveredPart(null)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={part.scale} />
            <meshStandardMaterial
              color={part.color}
              roughness={0.24}
              metalness={0.76}
              emissive={hoveredPart === index ? "#3abef7" : "#09101d"}
              emissiveIntensity={hoveredPart === index ? 0.4 : 0.06}
            />
          </mesh>
        ))}
      </group>
      <OrbitControls
        enabled={viewerMode}
        enablePan={false}
        enableZoom
        minDistance={2.2}
        maxDistance={5}
        autoRotate={!viewerMode}
        autoRotateSpeed={0.8}
        ref={controlsRef}
      />
    </>
  );
}

function Scene({ progress, pointer }: { progress: number; pointer: Pointer }) {
  return (
    <>
      <color attach="background" args={["#06080f"]} />
      <fog attach="fog" args={["#06080f", 3, 16]} />
      <ambientLight intensity={0.6} />
      <directionalLight intensity={1.2} position={[2.5, 3.2, 2.6]} />
      <CursorLight pointer={pointer} />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
      <FeatureLayers progress={progress} pointer={pointer} />
      <ProductAssembly progress={progress} pointer={pointer} />
      <CameraRig progress={progress} />
      <AdaptiveDpr pixelated />
    </>
  );
}

export default function ProductCanvas({ progress }: ProductCanvasProps) {
  const [pointer, setPointer] = useState<Pointer>({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(max-width: 900px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (isMobile) {
    return <MobileFallback />;
  }

  return (
    <div
      className="h-full w-full"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
        const y = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
        setPointer({ x, y });
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
    >
      <Canvas
        dpr={[1, 1.8]}
        shadows
        camera={{ position: [0, 0, 6.5], fov: 35 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Scene progress={progress} pointer={pointer} />
      </Canvas>
    </div>
  );
}
