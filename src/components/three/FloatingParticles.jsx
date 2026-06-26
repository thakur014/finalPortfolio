import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';

export default function FloatingParticles() {
  const ref = useRef();
  
  // Generate random positions manually (300 particles = 900 points)
  const [positions] = useState(() => {
    const arr = new Float32Array(900);
    for (let i = 0; i < 900; i++) {
      arr[i] = (Math.random() - 0.5) * 12; // Spread particles in box coordinates
    }
    return arr;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      // Slow rotation drift
      ref.current.rotation.x += delta * 0.02;
      ref.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={300}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#D7FF2F"
        size={0.03}
        sizeAttenuation={true}
        transparent
        opacity={0.25}
        depthWrite={false}
      />
    </points>
  );
}
