import { useState, useEffect, useRef } from 'react';
import { skills, skillCategories } from '../../data/skills';
import SkillsCanvas from '../three/SkillsCanvas';
import SectionLabel from '../ui/SectionLabel';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SkillUniverse() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSkill, setActiveSkill] = useState(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef(null);

  // Find active category configuration
  const activeCategoryConfig = skillCategories.find(c => c.id === selectedCategory) || skillCategories[0];

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Scroll reveal triggers
    const ctx = gsap.context(() => {
      // Heading line reveal
      gsap.fromTo('.skills-reveal-line',
        { y: '100%' },
        { 
          y: '0%', 
          duration: 1, 
          stagger: 0.15, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          }
        }
      );

      // Canvas container fade/scale
      gsap.fromTo('.skills-canvas-container',
        { opacity: 0, scale: 0.96 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 1.2, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setActiveSkill(null); // Clear selected skill when changing category
  };

  // Group skills for static HTML list fallback
  const groupedSkills = {
    frontend: skills.filter(s => s.category === 'frontend'),
    programming: skills.filter(s => s.category === 'programming'),
    tools: skills.filter(s => s.category === 'tools'),
    analytics: skills.filter(s => s.category === 'analytics'),
    core: skills.filter(s => s.category === 'core'),
  };

  return (
    <section 
      id="skills"
      ref={containerRef}
      className="relative min-h-screen w-full bg-bg py-16 px-6 md:px-12 flex flex-col justify-between overflow-hidden border-t border-line/10 z-10"
    >
      <div className="max-w-[1440px] mx-auto w-full flex-grow flex flex-col justify-center">
        {/* Section Label */}
        <SectionLabel index="04" title="MY TECH UNIVERSE" />

        {/* Mobile Heading & Description */}
        <div className="block lg:hidden text-left mb-8">
          <span className="font-mono text-xs text-accent tracking-[0.2em] block mb-4 uppercase">
            04 — TECH STACK
          </span>
          <h2 className="font-display text-clamp-h2 font-bold tracking-tight text-text-primary uppercase leading-[1.0] mb-6 flex flex-col select-none">
            <div>
              <span className="block">TOOLS I USE</span>
            </div>
            <div>
              <span className="block text-stroke text-transparent" style={{ WebkitTextStroke: '1px var(--text-primary)' }}>
                TO BUILD IDEAS.
              </span>
            </div>
          </h2>
          <p className="font-sans text-clamp-body text-text-secondary leading-relaxed max-w-md mb-4 transition-all duration-300">
            {activeCategoryConfig.description}
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Side Content & Info Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left h-full py-4 order-2 lg:order-1">
            {/* Desktop Heading & Description */}
            <div className="hidden lg:block">
              <span className="font-mono text-xs text-accent tracking-[0.2em] block mb-4 uppercase">
                04 — TECH STACK
              </span>
              
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-text-primary uppercase leading-[1.0] mb-6 flex flex-col select-none">
                <div className="overflow-hidden">
                  <span className="skills-reveal-line block">TOOLS I USE</span>
                </div>
                <div className="overflow-hidden">
                  <span className="skills-reveal-line block text-stroke text-transparent" style={{ WebkitTextStroke: '1px var(--text-primary)' }}>
                    TO BUILD IDEAS.
                  </span>
                </div>
              </h2>
              
              <p className="font-sans text-sm text-text-secondary leading-relaxed max-w-md mb-8 transition-all duration-300 min-h-[72px]">
                {activeCategoryConfig.description}
              </p>
            </div>

            {/* Click-Activated HTML Info Panel */}
            <div className="bg-bg-elevated/40 border border-line/10 p-6 rounded-2xl relative flex flex-col justify-between overflow-hidden min-h-[160px] shadow-[0_4px_30px_rgba(0,0,0,0.15)] transition-all duration-300">
              {activeSkill ? (
                <div className="relative z-10 text-left">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <h4 className="font-heading text-base font-bold text-accent uppercase tracking-wider">
                        {activeSkill.name}
                      </h4>
                      <span className="font-mono text-[9px] text-text-secondary border border-line/15 rounded-full px-2 py-0.5 uppercase tracking-wider">
                        {activeSkill.level}
                      </span>
                    </div>
                  </div>
                  
                  <p className="font-sans text-xs text-text-primary leading-relaxed mb-4">
                    {activeSkill.description}
                  </p>
                  
                  {activeSkill.usedIn && activeSkill.usedIn.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 border-t border-line/5 pt-3">
                      <span className="font-mono text-[8px] text-text-secondary uppercase tracking-widest">USED IN:</span>
                      {activeSkill.usedIn.map((p) => (
                        <span key={p} className="font-mono text-[9px] text-text-primary bg-surface/50 border border-line/10 rounded px-2 py-0.5">
                          {p}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative z-10 text-left my-auto">
                  <span className="font-mono text-[9px] text-text-secondary uppercase tracking-widest block mb-2">INFO PANEL</span>
                  <p className="font-sans text-xs text-text-secondary leading-relaxed">
                    Click any 3D skill ball in the universe to view specific technology attributes, skill levels, and development applications.
                  </p>
                </div>
              )}
              {/* Background accent glow */}
              <div className="absolute right-0 bottom-0 w-24 h-24 bg-accent/2 rounded-full blur-xl pointer-events-none" />
            </div>
          </div>

          {/* Right Side: Interactive 3D Canvas / Fallback */}
          <div className="lg:col-span-7 w-full h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center relative order-1 lg:order-2">
            {prefersReducedMotion ? (
              // Static text fallback
              <div className="w-full h-full bg-bg-elevated border border-line/10 rounded-2xl p-8 flex flex-col justify-center items-center text-center">
                <span className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
                  REDUCED MOTION ENABLED
                </span>
                <p className="font-sans text-sm text-text-secondary max-w-sm mb-8">
                  3D physics simulations are disabled for your device settings. Please view the categorized static list.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {skills.map((s) => (
                    <span 
                      key={s.name}
                      className="font-mono text-xs text-text-primary bg-surface border border-line/10 px-4 py-2 rounded-lg"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              // 3D Canvas wrapper
              <div className="skills-canvas-container w-full h-full">
                <SkillsCanvas 
                  selectedCategory={selectedCategory}
                  activeSkill={activeSkill}
                  setActiveSkill={setActiveSkill}
                />
              </div>
            )}
          </div>

        </div>

        {/* Minimal Bottom Category Select Strip */}
        <div className="border-t border-line/10 pt-10 mt-12 w-full flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 font-mono text-[10px] sm:text-xs text-text-secondary tracking-[0.18em]">
            <button 
              onClick={() => handleCategoryClick('all')} 
              className={`hover:text-accent transition-colors uppercase cursor-pointer ${selectedCategory === 'all' ? 'text-accent font-bold' : ''}`}
            >
              ALL STACK
            </button>
            <span>/</span>
            <button 
              onClick={() => handleCategoryClick('frontend')} 
              className={`hover:text-accent transition-colors uppercase cursor-pointer ${selectedCategory === 'frontend' ? 'text-accent font-bold' : ''}`}
            >
              FRONTEND
            </button>
            <span>/</span>
            <button 
              onClick={() => handleCategoryClick('programming')} 
              className={`hover:text-accent transition-colors uppercase cursor-pointer ${selectedCategory === 'programming' ? 'text-accent font-bold' : ''}`}
            >
              PROGRAMMING
            </button>
            <span>/</span>
            <button 
              onClick={() => handleCategoryClick('tools')} 
              className={`hover:text-accent transition-colors uppercase cursor-pointer ${selectedCategory === 'tools' ? 'text-accent font-bold' : ''}`}
            >
              TOOLS
            </button>
            <span>/</span>
            <button 
              onClick={() => handleCategoryClick('analytics')} 
              className={`hover:text-accent transition-colors uppercase cursor-pointer ${selectedCategory === 'analytics' ? 'text-accent font-bold' : ''}`}
            >
              DATA & ANALYTICS
            </button>
            <span>/</span>
            <button 
              onClick={() => handleCategoryClick('core')} 
              className={`hover:text-accent transition-colors uppercase cursor-pointer ${selectedCategory === 'core' ? 'text-accent font-bold' : ''}`}
            >
              CORE CONCEPTS
            </button>
          </div>
          
          <span className="font-mono text-[9px] text-text-secondary uppercase tracking-[0.15em] hidden md:block">
            DRAG TO INTERACT / CLICK TO INSPECT
          </span>
        </div>

        {/* Static HTML SEO Fallback / Accessible Text block */}
        <div className="border-t border-line/10 pt-16 mt-16 text-left">
          <h3 className="font-heading text-xs font-bold text-text-secondary tracking-[0.2em] uppercase mb-8">
            STACK ARCHITECTURE INDEX (STATIC INDEX)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Frontend */}
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[10px] tracking-widest text-accent uppercase">FRONTEND DEVELOPMENT</h4>
              <ul className="flex flex-col gap-1.5 font-sans text-sm text-text-secondary">
                {groupedSkills.frontend.map(s => <li key={s.name} className="hover:text-text-primary transition-colors">• {s.name}</li>)}
              </ul>
            </div>
            
            {/* Programming */}
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[10px] tracking-widest text-accent uppercase">PROGRAMMING LANGUAGES</h4>
              <ul className="flex flex-col gap-1.5 font-sans text-sm text-text-secondary">
                {groupedSkills.programming.map(s => <li key={s.name} className="hover:text-text-primary transition-colors">• {s.name}</li>)}
              </ul>
            </div>

            {/* Tools */}
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[10px] tracking-widest text-accent uppercase">DEVELOPMENT TOOLS</h4>
              <ul className="flex flex-col gap-1.5 font-sans text-sm text-text-secondary">
                {groupedSkills.tools.map(s => <li key={s.name} className="hover:text-text-primary transition-colors">• {s.name}</li>)}
              </ul>
            </div>

            {/* Data & Analytics */}
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[10px] tracking-widest text-accent uppercase">DATA & ANALYTICS</h4>
              <ul className="flex flex-col gap-1.5 font-sans text-sm text-text-secondary">
                {groupedSkills.analytics.map(s => <li key={s.name} className="hover:text-text-primary transition-colors">• {s.name}</li>)}
              </ul>
            </div>

            {/* Core Concepts */}
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[10px] tracking-widest text-accent uppercase">CORE CONCEPTS</h4>
              <ul className="flex flex-col gap-1.5 font-sans text-sm text-text-secondary">
                {groupedSkills.core.map(s => <li key={s.name} className="hover:text-text-primary transition-colors">• {s.name}</li>)}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
