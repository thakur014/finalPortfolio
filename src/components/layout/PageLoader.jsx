import { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function PageLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('portfolio-visited');
    if (hasVisited) {
      setProgress(100);
      onComplete();
      return;
    }

    const duration = 1200; // 1.2 seconds total duration
    const intervalTime = 15;
    const totalSteps = duration / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const currentProgress = Math.min(100, Math.floor((step / totalSteps) * 100));
      setProgress(currentProgress);

      if (step >= totalSteps) {
        clearInterval(timer);
        // Delay slightly before trigger slide animations
        setTimeout(() => {
          sessionStorage.setItem('portfolio-visited', 'true');
          const tl = gsap.timeline({
            onComplete: onComplete
          });

          tl.to('.loader-bar', {
            scaleX: 0,
            duration: 0.25,
            ease: 'power2.inOut'
          })
          .to('.loader-panel-left', {
            xPercent: -100,
            duration: 0.65,
            ease: 'power3.inOut'
          }, '-=0.1')
          .to('.loader-panel-right', {
            xPercent: 100,
            duration: 0.65,
            ease: 'power3.inOut'
          }, '<');
        }, 150);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  const hasVisited = sessionStorage.getItem('portfolio-visited');
  if (hasVisited) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex overflow-hidden pointer-events-auto">
      {/* Left panel split */}
      <div className="loader-panel-left w-1/2 h-full bg-bg flex flex-col justify-between p-8 md:p-16 border-r border-line/20">
        <div className="font-heading text-lg font-bold text-accent">PSP.</div>
        <div className="flex flex-col gap-4 w-full max-w-sm">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
            INITIALIZING PORTFOLIO
          </div>
          <div className="h-[1px] bg-line w-full relative">
            <div 
              className="loader-bar absolute top-0 left-0 h-full bg-accent origin-left transition-all duration-[15ms]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      
      {/* Right panel split */}
      <div className="loader-panel-right w-1/2 h-full bg-bg flex flex-col justify-end items-end p-8 md:p-16">
        <div className="font-display text-7xl md:text-9xl text-text-primary leading-none select-none">
          {String(progress).padStart(3, '0')}%
        </div>
      </div>
    </div>
  );
}
