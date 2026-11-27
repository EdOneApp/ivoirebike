"use client";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, Lightformer, Float, ContactShadows } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

function Emblem() {
  const data = useLoader(SVGLoader, "/brand/logo-icon.svg");
  const group = useRef<THREE.Group>(null);

  const meshes = useMemo(() => {
    const out: { geo: THREE.ExtrudeGeometry; red: boolean }[] = [];
    data.paths.forEach((path) => {
      const red = path.color.r > 0.5 && path.color.g < 0.3;
      const shapes = SVGLoader.createShapes(path);
      const geo = new THREE.ExtrudeGeometry(shapes, {
        depth: red ? 26 : 40,
        bevelEnabled: true,
        bevelThickness: 3,
        bevelSize: 2,
        bevelSegments: 2,
        curveSegments: 6,
      });
      out.push({ geo, red });
    });
    // centrer
    const box = new THREE.Box3();
    out.forEach((m) => {
      m.geo.computeBoundingBox();
      box.union(m.geo.boundingBox!);
    });
    const c = box.getCenter(new THREE.Vector3());
    out.forEach((m) => m.geo.translate(-c.x, -c.y, -c.z));
    return out;
  }, [data]);

  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.6 + Math.sin(state.clock.elapsedTime * 0.4) * 0.15, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.3, 0.05);
  });

  return (
    <group ref={group}>
      {/* SVG : axe Y inversé */}
      <group scale={[0.0042, -0.0042, 0.0042]}>
        {meshes.map((m, i) => (
          <mesh key={i} geometry={m.geo} castShadow>
            {m.red ? (
              <meshStandardMaterial color="#e10600" emissive="#e10600" emissiveIntensity={0.6} metalness={0.5} roughness={0.25} />
            ) : (
              <meshStandardMaterial color="#3a3a40" metalness={0.92} roughness={0.22} />
            )}
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function Emblem3D() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6.2], fov: 35 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} />
      <directionalLight position={[-2, 3, -4]} intensity={3} color="#ffffff" />
      <pointLight position={[-3, -1, 3]} intensity={25} color="#e10600" />
      <Suspense fallback={null}>
        <Float speed={1.6} floatIntensity={0.6} rotationIntensity={0.2}>
          <Emblem />
        </Float>
        <ContactShadows position={[0, -1.6, 0]} opacity={0.45} scale={5.5} blur={2.8} far={2.5} color="#e10600" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} position={[0, 3, 4]} scale={[10, 1, 1]} />
          <Lightformer form="rect" intensity={6} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 0.5, 1]} color="#e10600" />
          <Lightformer form="rect" intensity={3} position={[5, 0, 2]} rotation-y={-Math.PI / 2} scale={[6, 0.5, 1]} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
