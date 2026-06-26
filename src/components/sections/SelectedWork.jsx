import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../data/projects';
import SectionLabel from '../ui/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Trigger clip path reveal on images
      gsap.utils.toArray('.project-image-wrap').forEach((wrap) => {
        gsap.fromTo(wrap,
          { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            duration: 1.4,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

      // Apply parallax slide to image tags
      gsap.utils.toArray('.project-img-parallax').forEach((img) => {
        gsap.fromTo(img,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });

      // Staggered text details reveal
      gsap.utils.toArray('.project-details-wrap').forEach((details) => {
        gsap.fromTo(details.querySelectorAll('.reveal-item'),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: details,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="work"
      ref={containerRef}
      className="relative w-full bg-bg py-16 md:py-24 px-6 md:px-12 z-10 border-t border-line/10"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Label */}
        <SectionLabel index="01" title="SELECTED WORK" />
        
        {/* Project Blocks list */}
        <div className="flex flex-col gap-32 md:gap-48 mt-16 md:mt-24">
          {projects.map((project, idx) => {
            const isLeft = project.layout.align === 'left';
            const isSquare = project.layout.aspect === 'square';

            return (
              <div 
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                {/* Image Container Column */}
                <div 
                  className={`lg:col-span-7 w-full overflow-hidden ${
                    isLeft ? 'order-1' : 'order-1 lg:order-2'
                  }`}
                >
                  {project.links.live ? (
                    <a 
                      href={project.links.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      data-cursor="view"
                      className="project-image-wrap block w-full bg-surface overflow-hidden rounded-xl aspect-video relative group border border-line/5"
                      style={{ aspectRatio: isSquare ? '1/1' : '16/9' }}
                    >
                      {/* Zoom wrapper to prevent CSS transition conflicts with GSAP scroll parallax */}
                      <div className="w-full h-full transition-transform duration-[800ms] ease-out group-hover:scale-105 overflow-hidden rounded-xl">
                        <img 
                          src={project.image} 
                          alt={`${project.title} screenshot`}
                          loading="lazy"
                          className="project-img-parallax absolute -top-[10%] left-0 w-full h-[120%] object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-[#0A0B0D]/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
                    </a>
                  ) : (
                    <div 
                      className="project-image-wrap block w-full bg-surface overflow-hidden rounded-xl aspect-video relative group border border-line/5"
                      style={{ aspectRatio: isSquare ? '1/1' : '16/9' }}
                    >
                      {/* Zoom wrapper to prevent CSS transition conflicts with GSAP scroll parallax */}
                      <div className="w-full h-full transition-transform duration-[800ms] ease-out group-hover:scale-105 overflow-hidden rounded-xl">
                        <img 
                          src={project.image} 
                          alt={`${project.title} screenshot`}
                          loading="lazy"
                          className="project-img-parallax absolute -top-[10%] left-0 w-full h-[120%] object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-[#0A0B0D]/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
                    </div>
                  )}
                </div>

                {/* Content Column */}
                <div 
                  className={`lg:col-span-5 project-details-wrap flex flex-col items-start text-left ${
                    isLeft ? 'order-2' : 'order-2 lg:order-1'
                  }`}
                >
                  {/* Item Number */}
                  <span className="reveal-item font-mono text-xs text-text-secondary tracking-widest mb-3">
                    {project.id}
                  </span>

                  {/* Title */}
                  <h3 className="reveal-item font-display text-clamp-h3 tracking-tight text-text-primary uppercase mb-6">
                    {project.title}
                  </h3>

                  {/* Description */}
                  {Array.isArray(project.description) ? (
                    <div className="reveal-item font-sans text-clamp-body text-text-secondary leading-relaxed mb-8 flex flex-col gap-2">
                      {project.description.map((line, lIdx) => (
                        <p key={lIdx}>{line}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="reveal-item font-sans text-clamp-body text-text-secondary leading-relaxed mb-8">
                      {project.description}
                    </p>
                  )}

                  {/* Technologies tags */}
                  <div className="reveal-item flex flex-wrap gap-2.5 mb-10">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="font-mono text-[10px] tracking-wider text-text-secondary border border-line/10 rounded-full px-3 py-1 bg-bg-elevated/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  {(project.links.live || project.links.github) && (
                    <div className="reveal-item flex items-center gap-6">
                      {project.links.live && (
                        <a 
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-xs text-accent hover:text-text-primary transition-colors tracking-wider uppercase group"
                        >
                          LIVE SITE 
                          <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      )}
                      
                      {project.links.github && (
                        <a 
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors tracking-wider uppercase group"
                        >
                          <Github size={14} /> 
                          GITHUB
                        </a>
                      )}
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
