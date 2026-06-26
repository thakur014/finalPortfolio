import { useEffect, useRef, useState, memo } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import profileImg from '../../assets/images/profile.jpg';

const HeroProfileCard = memo(function HeroProfileCard() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  // Motion values for smooth cursor parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out mouse movement
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 15 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 15 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e) => {
    if (isMobile || shouldReduceMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Normalize coordinates (-1 to 1) relative to center of the card
    const xVal = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const yVal = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    
    // Shift up to 6px
    mouseX.set(xVal * 6);
    mouseY.set(yVal * 6);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Generate binary digits/dots for background animation
  const backgroundElements = [
    { char: '0', size: 10, left: '12%', top: '75%', duration: 12, delay: 0 },
    { char: '1', size: 12, left: '85%', top: '60%', duration: 16, delay: 2 },
    { char: '</>', size: 10, left: '80%', top: '25%', duration: 14, delay: 4 },
    { char: '01', size: 8, left: '15%', top: '35%', duration: 18, delay: 1 },
    { char: '10', size: 9, left: '45%', top: '80%', duration: 15, delay: 3 },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[280px] h-[380px] sm:w-[300px] sm:h-[410px] lg:w-[330px] lg:h-[450px] border border-line/10 rounded-2xl bg-transparent p-6 flex flex-col justify-between overflow-hidden group select-none shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-[border-color,box-shadow,background-color] duration-300"
    >
      {/* Static Backdrop Blur Background Layer */}
      <div className="absolute inset-0 bg-bg-elevated/40 backdrop-blur-md z-0 pointer-events-none rounded-2xl" />

      {/* Background Tech Grid Layer */}
      <div 
        className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(var(--text-secondary) 1px, transparent 1px)`,
          backgroundSize: '16px 16px'
        }}
      />

      {/* Floating Background Binary/Code Elements */}
      {!shouldReduceMotion && backgroundElements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-[10px] text-accent/15 z-0 select-none pointer-events-none"
          style={{ left: el.left, top: el.top }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: 'easeInOut',
          }}
        >
          {el.char}
        </motion.div>
      ))}

      {/* Main Image Layer (Smooth Floating, Scale Drift & Hover Parallax) */}
      <motion.div
        className="absolute inset-0 z-10 w-full h-full pointer-events-none"
        style={{ 
          x: smoothX, 
          y: smoothY 
        }}
      >
        <motion.div
          className="w-full h-full flex items-center justify-center relative"
          animate={shouldReduceMotion ? {} : {
            y: [0, -3, 0],
            scale: [1.01, 1.03, 1.01],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Dark desaturated photo with vignette/radial fade and subtle lime glow */}
          <div className="w-[90%] h-[92%] relative rounded-xl overflow-hidden" style={{ willChange: 'transform' }}>
            {/* Soft lime edge light glow container */}
            <div 
              className="absolute inset-0 z-20 pointer-events-none rounded-xl"
              style={{
                boxShadow: 'inset 0 0 30px rgba(215, 255, 47, 0.18), 0 0 20px rgba(215, 255, 47, 0.05)',
                border: '1px solid rgba(215, 255, 47, 0.15)'
              }}
            />
            
            <img
              src={profileImg}
              alt="Priyanshu Singh Parmar"
              className="w-full h-full object-cover"
              style={{
                filter: 'grayscale(0.9) brightness(0.82) contrast(1.15)',
                objectPosition: 'center 20%',
              }}
            />
            {/* Vignette fade to black border */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85 z-10" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-transparent opacity-80 z-10" />
          </div>
        </motion.div>
      </motion.div>

      {/* Light Scan Sweep Overlay */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/8 to-transparent pointer-events-none z-20"
          style={{ skewX: -20, width: '160%' }}
          animate={{
            x: ['-120%', '120%']
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 1.5
          }}
        />
      )}

      {/* Top Header Row */}
      <div className="flex justify-between items-center w-full z-20 relative">
        <span className="font-mono text-[9px] text-text-secondary tracking-[0.18em]">
          LIVE PORTFOLIO / 2026
        </span>
        <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm border border-line/10 px-2 py-0.5 rounded-full">
          {/* Pulsing status dot */}
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-accent"
            animate={shouldReduceMotion ? {} : {
              scale: [1, 1.4, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <span className="font-mono text-[8px] text-text-primary tracking-wider uppercase">
            ACTIVE
          </span>
        </div>
      </div>

      {/* Bottom Metadata Panel */}
      <div className="flex flex-col gap-1.5 z-20 relative text-left bg-black/30 backdrop-blur-[2px] p-4 rounded-xl border border-line/5">
        <span className="font-heading text-xs font-bold text-text-primary tracking-wider uppercase">
          Priyanshu Singh Parmar
        </span>
        <div className="flex justify-between items-center w-full border-t border-line/10 pt-1.5">
          <span className="font-mono text-[8px] text-text-secondary tracking-widest uppercase">
            FRONTEND DEV / AI & DS
          </span>
          <span className="font-mono text-[8px] text-accent tracking-widest uppercase font-bold">
            BHOPAL, IN
          </span>
        </div>
      </div>
    </div>
  );
});

export default HeroProfileCard;
