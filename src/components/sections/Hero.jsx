import { useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import HeroProfileCard from '../ui/HeroProfileCard';
import { socials } from '../../data/socials';

gsap.registerPlugin(ScrollTrigger);

const Hero = memo(function Hero() {
  const containerRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);

  useEffect(() => {
    // Clear any stale ScrollTriggers on mount
    ScrollTrigger.getAll().forEach(t => t.kill());

    // Staggered opening animation
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo('.hero-tagline', 
        { opacity: 0, y: 15 }, 
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
      )
      .fromTo('.hero-title-line', 
        { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)', y: 50 }, 
        { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', y: 0, duration: 1.2, stagger: 0.15 },
        '-=0.5'
      )
      .fromTo('.hero-description', 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8 }, 
        '-=0.6'
      )
      .fromTo('.hero-cta', 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 
        '-=0.6'
      )
      .fromTo('.hero-status-block', 
        { opacity: 0, y: 15 }, 
        { opacity: 1, y: 0, duration: 0.8 }, 
        '-=0.5'
      )
      .fromTo('.hero-status', 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.8 }, 
        '-=0.4'
      )
      .fromTo('.hero-scroll', 
        { opacity: 0, y: -10 }, 
        { opacity: 1, y: 0, repeat: -1, yoyo: true, duration: 1 }, 
        '-=0.2'
      );

      // Parallax title shrink on scroll
      gsap.to('.hero-title-wrap', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        },
        scale: 0.9,
        y: -50,
        opacity: 0.2,
        ease: 'none'
      });

      // Parallax abstract lines
      gsap.to('.hero-grid-line', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        },
        y: -100,
        opacity: 0.1,
        ease: 'none'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full bg-bg flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 overflow-hidden"
    >
      {/* Background Abstract Tech Lines & Accent Glow */}
      <div className="absolute right-0 top-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute inset-0 flex items-center justify-between pointer-events-none z-0 px-12">
        <div className="hero-grid-line w-[1px] h-full bg-line/10 left-[20%] relative" />
        <div className="hero-grid-line w-[1px] h-full bg-line/10 left-[40%] relative hidden md:block" />
        <div className="hero-grid-line w-[1px] h-full bg-line/10 left-[60%] relative hidden md:block" />
        <div className="hero-grid-line w-[1px] h-full bg-line/10 left-[80%] relative" />
      </div>

      <div className="max-w-[1440px] mx-auto w-full flex-grow flex flex-col justify-center z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Info Column */}
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            {/* Tagline */}
            <div className="hero-tagline flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs uppercase tracking-[0.2em] text-text-secondary mb-6">
              <span>FRONTEND DEVELOPER</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent hidden sm:inline-block" />
              <span>AI & DATA SCIENCE STUDENT</span>
            </div>

            {/* Giant Title */}
            <div className="hero-title-wrap mb-10 select-none">
              <h1 className="font-display text-clamp-hero leading-[0.9] tracking-tighter text-text-primary uppercase flex flex-col gap-4">
                <span ref={title1Ref} className="hero-title-line block overflow-hidden">
                  PRIYANSHU
                </span>
                <span ref={title2Ref} className="hero-title-line block text-stroke overflow-hidden text-transparent" style={{ WebkitTextStroke: '1px var(--text-primary)' }}>
                  SINGH PARMAR
                </span>
              </h1>
            </div>

            {/* Short Subcopy */}
            <p className="hero-description font-sans text-clamp-body text-text-secondary max-w-xl mb-10 leading-relaxed">
              I build clean, responsive web experiences with modern UI, problem-solving, and attention to user experience.
            </p>

            {/* CTA Buttons */}
            <div className="hero-cta flex flex-wrap gap-4 md:gap-6">
              <MagneticButton 
                onClick={scrollToWork}
                className="bg-accent hover:bg-accent-dark text-bg font-mono text-xs font-bold uppercase tracking-wider py-4 px-8 rounded-full transition-colors duration-300"
              >
                VIEW SELECTED WORK
              </MagneticButton>
              <MagneticButton 
                onClick={() => window.open(socials.resume, '_blank')}
                className="border border-line hover:border-accent text-text-primary hover:text-accent font-mono text-xs uppercase tracking-wider py-4 px-8 rounded-full transition-colors duration-300 flex items-center gap-2"
              >
                DOWNLOAD RESUME <ArrowUpRight size={14} />
              </MagneticButton>
            </div>
          </div>

          {/* Right Side Profile Visual Card */}
          <div className="col-span-1 lg:col-span-4 flex flex-col items-center lg:items-end justify-center relative w-full mt-10 lg:mt-0">
            <HeroProfileCard />
          </div>

        </div>

        {/* Current Status Block */}
        <div className="hero-status-block border border-line/10 bg-bg-elevated/20 rounded-2xl p-6 mt-12 w-full text-left relative overflow-hidden backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-primary font-bold">CURRENT STATUS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-6">
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-text-secondary uppercase">
              <span className="text-accent select-none">•</span>
              <span>Open to Internship Opportunities</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-text-secondary uppercase">
              <span className="text-accent select-none">•</span>
              <span>Solving DSA Problems Daily</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-text-secondary uppercase">
              <span className="text-accent select-none">•</span>
              <span>Building Frontend Projects</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-text-secondary uppercase">
              <span className="text-accent select-none">•</span>
              <span>Learning React & Modern Web Dev</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-text-secondary uppercase">
              <span className="text-accent select-none">•</span>
              <span>Improving Problem Solving in C++</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-text-secondary uppercase">
              <span className="text-accent select-none">•</span>
              <span>Exploring AI & Data Science Concepts</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom bar with status and scroll indicators */}
      <div className="max-w-[1440px] mx-auto w-full z-10 flex justify-between items-center border-t border-line/10 pt-6">
        {/* Status indicator */}
        <div className="hero-status flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-accent inline-block" />
          <span>OPEN TO INTERNSHIP OPPORTUNITIES</span>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={scrollToWork}
          className="hero-scroll flex flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
        >
          <span>SCROLL</span>
          <ArrowDown size={12} />
        </button>
      </div>
    </section>
  );
});

export default Hero;
