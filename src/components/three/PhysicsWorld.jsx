import { Physics, RigidBody } from '@react-three/rapier';
import { useThree, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import SkillBall from './SkillBall';
import { skills } from '../../data/skills';

function BoundaryWall({ position, args }) {
  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <mesh visible={false}>
        <boxGeometry args={args} />
        <meshBasicMaterial color="#0A0B0D" />
      </mesh>
    </RigidBody>
  );
}

export default function PhysicsWorld({ selectedCategory, activeSkill, setActiveSkill, isMobile }) {
  const { viewport } = useThree();
  const rawMouse = useRef(new THREE.Vector3(999, 999, 999));
  const smoothMouse = useRef(new THREE.Vector3(999, 999, 999));

  // Project screen mouse position to 3D plane at z = 0 and smooth it
  useFrame(({ pointer, camera }, delta) => {
    const vector = new THREE.Vector3(pointer.x, pointer.y, 0.5);
    vector.unproject(camera);
    const dir = vector.sub(camera.position).normalize();
    
    // Solve camera.position + dir * t = [x, y, 0]
    // z component: camera.position.z + dir.z * t = 0 => t = -camera.position.z / dir.z
    const t = -camera.position.z / dir.z;
    rawMouse.current.copy(camera.position).add(dir.multiplyScalar(t));

    // Smooth cursor movement
    if (smoothMouse.current.x > 900) {
      smoothMouse.current.copy(rawMouse.current);
    } else {
      smoothMouse.current.lerp(rawMouse.current, 1 - Math.exp(-8 * delta));
    }
  });

  // Calculate box sizing dynamically
  const w = viewport.width * 1.1;
  const h = viewport.height * 1.1;
  const d = 4; // depth box thickness

  // Reduce total ball count on mobile to 9 balls (within the 8-10 limit)
  const displaySkills = isMobile 
    ? skills.filter(s => s.size >= 1.1).slice(0, 9) 
    : skills;

  return (
    <Physics gravity={[0, 0, 0]}>
      {/* Invisible Box Boundaries */}
      <BoundaryWall position={[0, h / 2 + 1, 0]} args={[w, 2, d]} /> {/* Top */}
      <BoundaryWall position={[0, -h / 2 - 1, 0]} args={[w, 2, d]} /> {/* Bottom */}
      <BoundaryWall position={[-w / 2 - 1, 0, 0]} args={[2, h, d]} /> {/* Left */}
      <BoundaryWall position={[w / 2 + 1, 0, 0]} args={[2, h, d]} /> {/* Right */}
      <BoundaryWall position={[0, 0, -d / 2 - 1]} args={[w, h, 2]} /> {/* Back */}
      <BoundaryWall position={[0, 0, d / 2 + 1]} args={[w, h, 2]} /> {/* Front */}

      {/* Skills Balls list */}
      {displaySkills.map((skill, index) => (
        <SkillBall
          key={skill.name}
          index={index}
          skill={skill}
          smoothMouseRef={smoothMouse}
          selectedCategory={selectedCategory}
          activeSkill={activeSkill}
          setActiveSkill={setActiveSkill}
          viewport={viewport}
        />
      ))}
    </Physics>
  );
}
