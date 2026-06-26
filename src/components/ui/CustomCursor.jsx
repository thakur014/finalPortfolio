import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hoverType, setHoverType] = useState(''); // '', 'view', 'open', 'drag', 'pointer'
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Disable custom cursor on touch screens or if user prefers reduced motion
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice || prefersReducedMotion) {
      return;
    }

    // Hide real cursor
    document.body.classList.add('custom-cursor-active');

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      if (!isVisible) setIsVisible(true);

      // Instant dot move
      gsap.to(dotRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.08,
        ease: 'power2.out',
      });

      // Smooth delayed ring move
      gsap.to(ringRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.35,
        ease: 'power3.out',
      });

      // Check cursor configuration of active element path
      let target = e.target;
      let foundCursorType = '';
      
      while (target && target !== document.body) {
        if (target.hasAttribute('data-cursor')) {
          foundCursorType = target.getAttribute('data-cursor');
          break;
        }
        if (
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.role === 'button' ||
          target.classList.contains('cursor-pointer')
        ) {
          foundCursorType = 'pointer';
          break;
        }
        target = target.parentElement;
      }
      
      setHoverType(foundCursorType);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div 
      className={`fixed inset-0 z-[10000] pointer-events-none hidden lg:block transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Small Dot */}
      <div 
        ref={dotRef}
        className="fixed w-1.5 h-1.5 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2"
      />
      {/* Outer Ring */}
      <div 
        ref={ringRef}
        className={`fixed flex items-center justify-center -translate-x-1/2 -translate-y-1/2 border border-accent rounded-full transition-[width,height,background-color,border-color] duration-300 font-mono text-[9px] font-bold text-bg leading-none overflow-hidden ${
          hoverType === 'view'
            ? 'w-16 h-16 bg-accent border-accent text-bg scale-100'
            : hoverType === 'open'
            ? 'w-16 h-16 bg-accent border-accent text-bg scale-100'
            : hoverType === 'drag'
            ? 'w-16 h-16 bg-accent border-accent text-bg scale-100'
            : hoverType === 'move'
            ? 'w-16 h-16 bg-accent border-accent text-bg scale-100'
            : hoverType === 'pointer'
            ? 'w-10 h-10 border-accent bg-accent/15 scale-110'
            : 'w-7 h-7 border-accent bg-transparent scale-100'
        }`}
      >
        <span 
          className="opacity-0 transition-opacity duration-200 uppercase font-mono tracking-widest text-[9px]"
          style={{ opacity: ['view', 'open', 'drag', 'move'].includes(hoverType) ? 1 : 0 }}
        >
          {hoverType}
        </span>
      </div>
    </div>
  );
}
