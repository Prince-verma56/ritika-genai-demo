import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useFBX, Environment, Stars } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function EarthModel() {
  const fbx = useFBX('/earth-globe/source/earth/G-earth-screensHD.fbx');
  const ref = useRef<THREE.Group>(null);

  // Auto-rotate the Earth slowly
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={ref}>
      <primitive object={fbx} scale={0.035} />
    </group>
  );
}

export function EarthScene() {
  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 8], fov: 8, near: 0.01, far: 1000 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 3, 5]} intensity={1.5} />
        <directionalLight position={[-5, -3, -5]} intensity={0.5} color="#4C75F2" />

        <Suspense fallback={null}>
          <EarthModel />
          <Environment preset="night" />
        </Suspense>

        <OrbitControls
          enableZoom={true} // Allow scrolling/zooming
          enablePan={false} // Prevent moving outside the container
          enableRotate={false} // Prevent user from manually rotating the scene
          minDistance={3} // Limit how close you can zoom
          maxDistance={9} // Limit how far you can zoom
        />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
}
