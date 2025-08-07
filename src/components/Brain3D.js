import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function BrainModel(props) {
  // Lade das GLB-Modell vom public Ordner
  const gltf = useGLTF("/models/human-brain.glb", true);
  return <primitive object={gltf.scene} {...props} />;
}

export default function Brain3D() {
  return (
    <div style={{ height: "400px", width: "100%" }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} />
        <Suspense fallback={null}>
          <BrainModel scale={1} />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </div>
  );
}
