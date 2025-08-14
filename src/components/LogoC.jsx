import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function SpinningCRing() {
  const ringRef = useRef();
  const cRef = useRef();

  useFrame(() => {
    ringRef.current.rotation.y += 0.01;
    cRef.current.rotation.y += 0.01;
  });

  return (
    <>
      {/* Outer ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1, 0.15, 32, 100]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Inner partial ring ("C" shape) */}
      <mesh ref={cRef} position={[0, 0, 0.05]}>
        <torusGeometry args={[0.5, 0.10, 25, 30, Math.PI * 1.6]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.2} />
      </mesh>
    </>
  );
}

export default function SpinningCLogo() {
  return (
    <Canvas style={{ height: 90, width: 90 }} camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} />
      <SpinningCRing />
    </Canvas>
  );
}
