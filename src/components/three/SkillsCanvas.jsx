import { Canvas } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';
import PhysicsWorld from './PhysicsWorld';
import FloatingParticles from './FloatingParticles';

export default function SkillsCanvas({ selectedCategory, activeSkill, setActiveSkill }) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 } // Render only when canvas enters viewport bounds
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full relative min-h-[500px] md:min-h-[600px] bg-bg-elevated rounded-2xl overflow-hidden border border-line/10"
    >
      {isVisible ? (
        <Canvas
          dpr={[1, 1.5]} // Performance limit device pixel ratios
          camera={{ position: [0, 0, 7.5], fov: 60 }}
          gl={{ antialias: true, alpha: false, stencil: false, depth: true }}
        >
          <color attach="background" args={['#0C0D0F']} />
          <ambientLight intensity={1.5} />
          
          {/* Main Key Lights */}
          <directionalLight position={[5, 10, 5]} intensity={2.0} />
          <pointLight position={[-6, -6, 2]} intensity={1.0} />
          
          {/* Subtle accent glow behind the balls */}
          <pointLight 
            position={[0, 0, -1.8]} 
            color="#D7FF2F" 
            intensity={4.0} 
            distance={8} 
            decay={2} 
          />

          <FloatingParticles />
          
          <PhysicsWorld 
            selectedCategory={selectedCategory} 
            activeSkill={activeSkill}
            setActiveSkill={setActiveSkill}
            isMobile={isMobile}
          />
        </Canvas>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-text-secondary">
          LOADING TECH UNIVERSE...
        </div>
      )}
    </div>
  );
}
