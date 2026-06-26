import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profileImg from '../../assets/images/profile.png';
import SectionLabel from '../ui/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal profile photo with clip path
      gsap.fromTo('.about-photo-container',
        { clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)' },
        {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.about-photo-container',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Gentle desktop parallax on image scroll
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      if (!isTouchDevice) {
        gsap.fromTo('.about-photo-img',
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-photo-container',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }

      // Staggered text line reveals
      gsap.fromTo('.about-reveal-item',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about"
      ref={containerRef}
      className="relative w-full bg-bg py-16 md:py-24 px-6 md:px-12 z-10 border-t border-line/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Label */}
        <SectionLabel index="02" title="ABOUT ME" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-16 md:mt-24">
          
          {/* Bio text column */}
          <div className="lg:col-span-7 about-content flex flex-col items-start text-left">
            <h3 className="about-reveal-item font-heading text-clamp-h3 font-bold tracking-tight text-text-primary uppercase leading-tight mb-8">
              I’m Priyanshu Singh Parmar, a Computer Science student specializing in Artificial Intelligence & Data Science.
            </h3>

            <div className="about-reveal-item flex flex-col gap-6 text-clamp-body text-text-secondary leading-relaxed max-w-2xl">
              <p>
                I enjoy building clean, responsive, and user-friendly web experiences while continuously improving my problem-solving skills through DSA and practical projects.
              </p>
              <p>
                Currently, I'm focused on strengthening my frontend development skills with HTML, CSS, JavaScript while learning React and modern web technologies. Alongside development, I regularly practice C++, Python, OOPM, DBMS, and SQL to build a strong computer science foundation.
              </p>
              <p>
                I'm actively looking for internship opportunities where I can learn from experienced developers, contribute to real-world projects, and continue growing as a software developer.
              </p>
            </div>
          </div>

          {/* Tall Profile photo column */}
          <div className="lg:col-span-5 w-full flex flex-col items-center lg:items-end gap-5 relative">
            <div className="relative w-full max-w-[380px]">
              {/* Visual crop border */}
              <div className="about-photo-container w-full aspect-[3/4] bg-surface overflow-hidden rounded-2xl relative border border-line/5">
                <img 
                  src={profileImg} 
                  alt="Priyanshu Singh Parmar portrait" 
                  loading="lazy"
                  className="about-photo-img absolute -top-[10%] left-0 w-full h-[120%] object-cover grayscale brightness-90 hover:grayscale-0 transition-[filter] duration-[800ms]"
                />
                <div className="absolute inset-0 bg-[#0A0B0D]/10 pointer-events-none" />
              </div>

              {/* Accent coordinate tags placed around image */}
              <div className="absolute -left-4 top-1/4 font-mono text-[9px] text-text-secondary tracking-wider uppercase rotate-90 origin-left hidden md:block">
                PSP_SYS_PORTRAIT_2026
              </div>
              <div className="absolute -right-4 bottom-1/4 font-mono text-[9px] text-text-secondary tracking-wider uppercase -rotate-90 origin-right hidden md:block">
                COORD_23.2599° N, 77.4126° E
              </div>
            </div>

            {/* Right Side About Info Block */}
            <div className="w-full max-w-[380px] border border-line/15 bg-bg-elevated/25 rounded-2xl p-5 text-left relative overflow-hidden backdrop-blur-sm">
              <div className="flex flex-col gap-3.5 font-sans text-sm text-text-secondary">
                <div className="flex flex-col gap-0.5 border-b border-line/5 pb-2.5">
                  <span className="font-mono text-[9px] text-accent tracking-widest uppercase">LOCATION</span>
                  <span className="font-heading text-sm font-bold text-text-primary">Bhopal, Madhya Pradesh</span>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-line/5 pb-2.5">
                  <span className="font-mono text-[9px] text-accent tracking-widest uppercase">EDUCATION</span>
                  <span className="font-heading text-sm font-bold text-text-primary text-pretty">B.Tech CSE (Artificial Intelligence & Data Science)</span>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-line/5 pb-2.5">
                  <span className="font-mono text-[9px] text-accent tracking-widest uppercase">COLLEGE</span>
                  <span className="font-heading text-sm font-bold text-text-primary">Sagar Institute of Science & Technology (SISTec)</span>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-line/5 pb-2.5">
                  <span className="font-mono text-[9px] text-accent tracking-widest uppercase">STATUS</span>
                  <span className="font-heading text-sm font-bold text-accent uppercase">Open to Internship</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[9px] text-accent tracking-widest uppercase">LANGUAGES</span>
                  <span className="font-heading text-sm font-bold text-text-primary">English, Hindi</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
