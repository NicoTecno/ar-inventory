'use client'; // Importante: Three.js solo corre en el cliente

import { Canvas } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial } from '@react-three/drei';

export default function BoxScene() {
  return (
    <div className="h-[500px] w-full bg-slate-900 rounded-xl overflow-hidden">
      <Canvas camera={{ position: [3, 3, 3] }}>
        {/* Luces: Sin ellas, todo se ve negro */}
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} />

        {/* El Cubo */}
        <mesh rotation={[45, 45, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#4ade80" />
        </mesh>

        {/* Controles para que puedas moverlo con el mouse */}
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}