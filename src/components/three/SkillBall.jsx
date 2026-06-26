import { useRef, useEffect, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, BallCollider } from '@react-three/rapier';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { getSkillSvgString } from './SkillSvgHelper';
import gsap from 'gsap';

export default function SkillBall({
  skill,
  index,
  smoothMouseRef,
  selectedCategory,
  activeSkill,
  setActiveSkill,
  viewport
}) {
  const rbRef = useRef(null);
  const meshRef = useRef(null);
  const badgeGroupRef = useRef(null);
  
  const { gl } = useThree();
  
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const dragOffset = useRef(new THREE.Vector3());
  const initialPosition = useRef([
    (Math.random() - 0.5) * (viewport.width * 0.7),
    (Math.random() - 0.5) * (viewport.height * 0.7),
    (Math.random() - 0.5) * 0.5
  ]);

  const lastIdleImpulseTimeRef = useRef(0);
  const idleIntervalRef = useRef(1.8 + Math.random() * 0.7);

  // Dynamic scale factor based on Three.js viewport width
  // Standard viewport width is roughly 10 units at z=0 for full desktop screen width.
  const responsiveScale = useMemo(() => {
    const baseWidth = 10;
    const factor = viewport.width / baseWidth;
    // Clamp responsiveScale between 0.6 and 1.0 to prevent balls from becoming too tiny or too huge
    return Math.min(1.0, Math.max(0.6, factor));
  }, [viewport.width]);

  const radius = skill.size * 0.45 * responsiveScale; // Scale radius based on importance size and viewport width

  // Mount entrance animation: smooth staggered fade-in scale pop
  useEffect(() => {
    if (!meshRef.current) return;
    const ctx = gsap.context(() => {
      const delay = index * 0.04;
      gsap.fromTo(meshRef.current.scale,
        { x: 0, y: 0, z: 0 },
        { x: 1, y: 1, z: 1, duration: 1.0, delay: delay, ease: 'back.out(1.1)' }
      );
    }, meshRef);
    return () => ctx.revert();
  }, [index]);

  // Set initial position of badge group to match initial position
  useEffect(() => {
    if (badgeGroupRef.current) {
      badgeGroupRef.current.position.set(
        initialPosition.current[0],
        initialPosition.current[1],
        initialPosition.current[2]
      );
    }
  }, []);

  // Keep a weak attraction to the center so they don't get stuck on walls
  useFrame((state, delta) => {
    if (!rbRef.current) return;

    const translation = rbRef.current.translation();
    const pos = new THREE.Vector3(translation.x, translation.y, translation.z);

    // Apply soft central gravity/attraction force scaled by delta
    const centerAttraction = new THREE.Vector3(0, 0, 0).sub(pos);
    centerAttraction.z = 0; // stay on 2D plane mostly
    rbRef.current.applyImpulse({
      x: centerAttraction.x * 0.05 * delta,
      y: centerAttraction.y * 0.05 * delta,
      z: 0
    }, true);

    // Apply gentle random floating motion at random intervals (1.8s - 2.5s)
    lastIdleImpulseTimeRef.current += delta;
    if (lastIdleImpulseTimeRef.current >= idleIntervalRef.current) {
      lastIdleImpulseTimeRef.current = 0;
      idleIntervalRef.current = 1.8 + Math.random() * 0.7; // random interval
      
      const rx = (Math.random() - 0.5) * 0.05; // -0.025 to 0.025
      const ry = (Math.random() - 0.5) * 0.05; // -0.025 to 0.025
      const rz = (Math.random() - 0.5) * 0.02; // -0.01 to 0.01
      
      rbRef.current.applyImpulse({ x: rx, y: ry, z: rz }, true);
    }

    // Limit sphere angular velocity heavily and keep rotation very slow
    const angVel = rbRef.current.angvel();
    const maxAngVel = 0.15;
    const clampedAngVel = {
      x: Math.max(-maxAngVel, Math.min(maxAngVel, angVel.x)),
      y: Math.max(-maxAngVel, Math.min(maxAngVel, angVel.y)),
      z: Math.max(-maxAngVel, Math.min(maxAngVel, angVel.z))
    };
    if (Math.abs(clampedAngVel.y) < 0.04) {
      clampedAngVel.y = 0.03;
    }
    rbRef.current.setAngvel(clampedAngVel, true);

    // Repulsion from cursor
    const smoothMouse = smoothMouseRef.current;
    const direction = pos.clone().sub(smoothMouse);
    direction.z = 0;
    const distance = direction.length();
    const INTERACTION_RADIUS = 2.2;

    if (distance < INTERACTION_RADIUS && distance > 0.1 && !isDraggingRef.current) {
      direction.normalize();
      const falloff = 1 - distance / INTERACTION_RADIUS;
      const force = Math.min(falloff * 0.08, 0.12);

      rbRef.current.applyImpulse({
        x: direction.x * force,
        y: direction.y * force,
        z: direction.z * force
      }, true);
    }

    // Category sorting in Z space: selected category items float in front (z = 0)
    // while others push back (z = -2) to create depth separation
    const isMatched = selectedCategory === 'all' || skill.category === selectedCategory;
    const targetZ = isMatched ? 0 : -2.5;
    const zForce = (targetZ - translation.z) * 4.8 * delta;
    rbRef.current.applyImpulse({
      x: 0,
      y: 0,
      z: zForce
    }, true);

    // Sync badge group position to match the ball position
    if (badgeGroupRef.current) {
      badgeGroupRef.current.position.set(translation.x, translation.y, translation.z);
    }
  });

  // Handle Drag Pointer Events
  const handlePointerDown = (e) => {
    e.stopPropagation();
    e.target.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    document.body.style.cursor = 'grabbing';
    if (meshRef.current) {
      meshRef.current.setAttribute('data-cursor', 'drag');
    }

    // Switch body type to Kinematic so it follows cursor coordinates
    rbRef.current.setBodyType(1); // 1 = KinematicPosition

    const hitPoint = e.point.clone();
    const translation = rbRef.current.translation();
    const ballPos = new THREE.Vector3(translation.x, translation.y, translation.z);
    
    // Save offset
    dragOffset.current.copy(ballPos).sub(hitPoint);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    e.stopPropagation();

    const translation = rbRef.current.translation();
    const planeZ = translation.z;

    const pointer = e.pointer;
    const { camera } = e;
    
    const vector = new THREE.Vector3(pointer.x, pointer.y, 0.5);
    vector.unproject(camera);
    
    const dir = vector.sub(camera.position).normalize();
    const distance = (planeZ - camera.position.z) / dir.z;
    const worldPos = camera.position.clone().add(dir.multiplyScalar(distance));

    rbRef.current.setNextKinematicTranslation({
      x: worldPos.x + dragOffset.current.x,
      y: worldPos.y + dragOffset.current.y,
      z: planeZ
    });
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    e.stopPropagation();
    e.target.releasePointerCapture(e.pointerId);
    isDraggingRef.current = false;
    document.body.style.cursor = isHoveredRef.current ? 'grab' : 'auto';
    if (meshRef.current) {
      meshRef.current.setAttribute('data-cursor', isHoveredRef.current ? 'move' : 'pointer');
    }

    // Revert body type to Dynamic
    rbRef.current.setBodyType(0); // 0 = Dynamic

    // Apply impulse on throw
    rbRef.current.applyImpulse({
      x: (Math.random() - 0.5) * 0.5,
      y: (Math.random() - 0.5) * 0.5,
      z: 0
    }, true);
  };

  const handleBallClick = (e) => {
    e.stopPropagation();
    // Toggle active skill selection
    if (activeSkill?.name === skill.name) {
      setActiveSkill(null);
    } else {
      setActiveSkill(skill);
    }
  };

  const handlePointerOver = (e) => {
    isHoveredRef.current = true;
    if (!isDraggingRef.current) {
      document.body.style.cursor = 'grab';
      if (meshRef.current) {
        meshRef.current.setAttribute('data-cursor', 'move');
      }
    }
  };

  const handlePointerOut = (e) => {
    isHoveredRef.current = false;
    if (!isDraggingRef.current) {
      document.body.style.cursor = 'auto';
      if (meshRef.current) {
        meshRef.current.setAttribute('data-cursor', '');
      }
    }
  };

  // Determine material styles based on interactions
  const isMatched = selectedCategory === 'all' || skill.category === selectedCategory;
  const isAnySkillActive = !!activeSkill;
  const isSelfActive = activeSkill?.name === skill.name;

  let sphereColor = '#f5f5f2';
  let transparent = false;
  let opacity = 1.0;
  let emissive = '#000000';
  let emissiveIntensity = 0;

  if (isSelfActive) {
    // Clicked / Active ball: Lime green
    sphereColor = '#D7FF2F';
    emissive = '#D7FF2F';
    emissiveIntensity = 0.8;
  } else if (isAnySkillActive) {
    // When some other ball is clicked, fade everything else
    sphereColor = '#17191E';
    opacity = 0.25;
    transparent = true;
  } else if (selectedCategory !== 'all') {
    // When a category filter is active (and no ball is clicked)
    if (isMatched) {
      sphereColor = '#ffffff';
      emissive = '#D7FF2F';
      emissiveIntensity = 0.45;
    } else {
      sphereColor = '#17191E';
      opacity = 0.25;
      transparent = true;
    }
  }

  // Adjust size scale on selection
  const scale = isSelfActive ? 1.25 : 1.0;
  const ballRadius = radius * scale;
  const badgeRadius = ballRadius * 0.84; // Leave 16% padding from the edge
  const badgeSize = badgeRadius * 2;

  // Offscreen Canvas Texture Generation for Soft Backing Disc (White plate + faint drop shadow)
  const backingTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.clearRect(0, 0, 256, 256);

    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.85, 'rgba(255, 255, 255, 0.92)');
    grad.addColorStop(0.92, 'rgba(255, 255, 255, 0.6)');
    grad.addColorStop(0.97, 'rgba(0, 0, 0, 0.15)'); // very subtle soft shadow edge
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);

  // Offscreen Canvas Texture Generation for Logo Image (Transparent with soft shadow for light logos)
  const logoTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.clearRect(0, 0, 512, 512);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    if (gl) texture.anisotropy = gl.capabilities.getMaxAnisotropy();

    const svgString = getSkillSvgString(skill.name);
    if (svgString) {
      const img = new Image();
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        // Set a subtle soft dark shadow around the logo paths for perfect contrast on light backing plate
        ctx.shadowColor = 'rgba(0, 0, 0, 0.18)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 2;

        ctx.drawImage(img, 16, 16, 480, 480); // Draw slightly inside to avoid shadow clipping
        texture.needsUpdate = true;
        URL.revokeObjectURL(url);
      };
      img.src = url;
    }

    return texture;
  }, [skill.name, gl]);

  // Layout calculations for the content inside the billboard badge
  const normalizedName = skill.name.toLowerCase().replace(/[\s\.\-\+\(\)]/g, '');
  const isShortTextOnly = ['dsa', 'oop', 'oopm', 'dbms', 'sql'].includes(normalizedName);
  const isLarge = skill.size >= 1.4;
  const isSmallBall = skill.size < 0.9;

  let shortText = '';
  if (isShortTextOnly) {
    if (normalizedName === 'dsa') shortText = 'DSA';
    else if (normalizedName === 'oop' || normalizedName === 'oopm') shortText = 'OOPM';
    else if (normalizedName === 'dbms') shortText = 'DBMS';
    else if (normalizedName === 'sql') shortText = 'SQL';
  }

  const isWide = normalizedName === 'restapis';
  const aspect = isWide ? 0.625 : 1.0;
  
  const logoRatio = isLarge ? 0.52 : (isSmallBall ? 0.37 : 0.45);
  const logoWidth = ballRadius * 2 * logoRatio;
  const logoHeight = logoWidth * aspect;
  
  const textFontSize = Math.max(0.06, Math.min(0.12, ballRadius * 0.16));
  const gap = ballRadius * 0.06;

  const totalHeight = logoHeight + gap + textFontSize;
  const logoY = isSmallBall ? 0 : (totalHeight / 2) - (logoHeight / 2);
  const textY = logoY - (logoHeight / 2) - gap;

  let badgeContent = null;

  if (isShortTextOnly) {
    badgeContent = (
      <Text
        position={[0, 0, 0.002]}
        fontSize={logoWidth * 0.48}
        color="#111827"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        transparent={true}
        opacity={opacity}
      >
        {shortText}
      </Text>
    );
  } else if (isSmallBall) {
    badgeContent = (
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={[logoWidth, logoHeight]} />
        <meshBasicMaterial map={logoTexture} transparent={true} opacity={opacity} depthWrite={false} />
      </mesh>
    );
  } else {
    badgeContent = (
      <>
        <mesh position={[0, logoY, 0.002]}>
          <planeGeometry args={[logoWidth, logoHeight]} />
          <meshBasicMaterial map={logoTexture} transparent={true} opacity={opacity} depthWrite={false} />
        </mesh>
        <Text
          position={[0, textY, 0.002]}
          fontSize={textFontSize}
          color="#111827"
          anchorX="center"
          anchorY="top"
          fontWeight="bold"
          transparent={true}
          opacity={opacity}
        >
          {skill.name}
        </Text>
      </>
    );
  }

  return (
    <>
      <RigidBody
        ref={rbRef}
        colliders={false}
        position={initialPosition.current}
        type="dynamic"
        linearDamping={1.8}
        angularDamping={3.5}
        canSleep={false}
        enabledTranslations={[true, true, true]}
        enabledRotations={[true, true, true]}
      >
        <BallCollider args={[ballRadius]} restitution={0.45} friction={0.7} />
        
        <mesh
          ref={meshRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleBallClick}
        >
          <sphereGeometry args={[ballRadius, 64, 64]} />
          <meshPhysicalMaterial
            color={sphereColor}
            roughness={0.22}
            metalness={0}
            clearcoat={0.9}
            clearcoatRoughness={0.14}
            emissive={emissive}
            emissiveIntensity={emissiveIntensity}
            transparent={transparent}
            opacity={opacity}
          />
        </mesh>
      </RigidBody>

      {/* Upright camera-facing Billboard badge positioned slightly in front of the sphere */}
      <group ref={badgeGroupRef}>
        <Billboard follow={true}>
          <group position={[0, 0, ballRadius + 0.015]}>
            {/* Soft circular backing disc with shadow */}
            <mesh>
              <planeGeometry args={[badgeSize, badgeSize]} />
              <meshBasicMaterial
                map={backingTexture}
                transparent={true}
                opacity={opacity}
                depthWrite={false}
              />
            </mesh>

            {/* Logo and/or label content */}
            {badgeContent}
          </group>
        </Billboard>
      </group>
    </>
  );
}
