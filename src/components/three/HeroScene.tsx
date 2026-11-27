"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial, Float } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

const RED = new THREE.Color("#e10600");

/** Roue de moto procédurale : pneu, jante 5 branches doubles, disque percé, étrier */
function Wheel({ progress }: { progress: MutableRefObject<number> }) {
  const spin = useRef<THREE.Group>(null);
  const group = useRef<THREE.Group>(null);

  const holes = useMemo(() => {
    const arr: [number, number][] = [];
    for (let r = 0; r < 2; r++)
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2 + r * 0.17;
        const rad = 0.72 + r * 0.14;
        arr.push([Math.cos(a) * rad, Math.sin(a) * rad]);
      }
    return arr;
  }, []);

  const treads = useMemo(() => Array.from({ length: 48 }, (_, i) => (i / 48) * Math.PI * 2), []);

  useFrame((state, dt) => {
    const p = progress.current;
    if (spin.current) spin.current.rotation.z -= dt * (1.6 + p * 14);
    if (group.current) {
      const { x, y } = state.pointer;
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -0.55 + x * 0.35 + p * 1.2, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, y * -0.15, 0.05);
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, 2.2 - p * 2.2, 0.06);
    }
  });

  return (
    <group ref={group} position={[2.2, 0, 0]} scale={0.82}>
      <group ref={spin}>
        {/* Pneu */}
        <mesh castShadow>
          <torusGeometry args={[1.62, 0.34, 48, 128]} />
          <meshStandardMaterial color="#0c0c0c" roughness={0.85} metalness={0.1} />
        </mesh>
        {/* Rainures du pneu */}
        {treads.map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 1.93, Math.sin(a) * 1.93, 0]} rotation={[0, 0, a + (i % 2 ? 0.5 : -0.5)]}>
            <boxGeometry args={[0.05, 0.16, 0.42]} />
            <meshStandardMaterial color="#050505" roughness={1} />
          </mesh>
        ))}
        {/* Liseré rouge de jante */}
        <mesh>
          <torusGeometry args={[1.3, 0.035, 16, 128]} />
          <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
        {/* Jante */}
        <mesh>
          <torusGeometry args={[1.24, 0.07, 24, 128]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.25} />
        </mesh>
        {/* Branches */}
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (i / 5) * Math.PI * 2;
          return [-0.14, 0.14].map((d, k) => (
            <mesh key={`${i}-${k}`} rotation={[0, 0, a + d]} position={[Math.cos(a + d) * 0.72, Math.sin(a + d) * 0.72, 0]}>
              <boxGeometry args={[1.05, 0.07, 0.09]} />
              <meshStandardMaterial color="#2a2a2e" metalness={0.95} roughness={0.18} />
            </mesh>
          ));
        })}
        {/* Disque de frein */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.16]}>
          <cylinderGeometry args={[0.95, 0.95, 0.025, 96, 1, false]} />
          <meshStandardMaterial color="#9a9a9e" metalness={1} roughness={0.28} />
        </mesh>
        {holes.map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.175]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.01, 12]} />
            <meshBasicMaterial color="#050505" />
          </mesh>
        ))}
        {/* Moyeu */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.42, 48]} />
          <meshStandardMaterial color="#111" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.22]}>
          <cylinderGeometry args={[0.14, 0.14, 0.05, 32]} />
          <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
      </group>
      {/* Étrier (fixe) */}
      <mesh position={[0, 0, 0.24]} rotation={[0, 0, Math.PI / 5]}>
        <torusGeometry args={[0.86, 0.09, 16, 48, 0.75]} />
        <meshStandardMaterial color={RED} metalness={0.6} roughness={0.3} emissive={RED} emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

/** Traînées lumineuses façon "hyper-vitesse" */
function Streaks({ count = 260, progress }: { count?: number; progress: MutableRefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const a = Math.random() * Math.PI * 2;
        const r = 2.5 + Math.random() * 9;
        return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.6, z: -60 + Math.random() * 70, s: 0.4 + Math.random() * 1.2, l: 0.6 + Math.random() * 3 };
      }),
    [count],
  );
  const colors = useMemo(() => {
    const c = new Float32Array(count * 3);
    const red = new THREE.Color(4, 0.08, 0.04);
    const white = new THREE.Color(2.2, 2.2, 2.4);
    for (let i = 0; i < count; i++) (Math.random() < 0.72 ? red : white).toArray(c, i * 3);
    return c;
  }, [count]);

  useFrame((_, dt) => {
    if (!mesh.current) return;
    const boost = 1 + progress.current * 6;
    data.forEach((d, i) => {
      d.z += dt * 14 * d.s * boost;
      if (d.z > 8) d.z = -60;
      dummy.position.set(d.x, d.y, d.z);
      dummy.scale.set(1, 1, d.l * (0.6 + boost * 0.5));
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.018, 0.018, 1]}>
        <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
      </boxGeometry>
      <meshBasicMaterial vertexColors toneMapped={false} />
    </instancedMesh>
  );
}

function Rig({ progress }: { progress: MutableRefObject<number> }) {
  useFrame((state) => {
    const p = progress.current;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 8 - p * 2.5, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.4 + p * 0.6, 0.06);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.4, 8], fov: 35 }} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}>
      <color attach="background" args={["#060606"]} />
      <fog attach="fog" args={["#060606", 10, 40]} />
      <ambientLight intensity={0.2} />
      <spotLight position={[5, 6, 6]} angle={0.4} penumbra={1} intensity={60} color="#ffffff" />
      <pointLight position={[-4, 1, 2]} intensity={30} color="#e10600" />
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <Wheel progress={progress} />
      </Float>
      <Streaks progress={progress} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, 0]}>
        <planeGeometry args={[60, 60]} />
        <MeshReflectorMaterial
          blur={[400, 80]}
          resolution={512}
          mixBlur={1}
          mixStrength={18}
          roughness={0.85}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0a0a0a"
          metalness={0.6}
          mirror={0.6}
        />
      </mesh>
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -6]} scale={[12, 1.2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={6} position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 0.4, 1]} color="#e10600" />
        <Lightformer form="rect" intensity={2} position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[8, 0.6, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={4} position={[0, 0, 8]} scale={3} color="#ff3b30" />
      </Environment>
      <Rig progress={progress} />
      <EffectComposer multisampling={0}>
        <Bloom intensity={1.1} luminanceThreshold={0.9} luminanceSmoothing={0.2} mipmapBlur />
        <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} blendFunction={BlendFunction.NORMAL} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.2} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
