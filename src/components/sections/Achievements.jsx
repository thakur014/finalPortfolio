import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../ui/SectionLabel';
import { Award, Code, Lightbulb } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.achievement-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const items = [
    {
      icon: <Award className="text-accent" size={24} />,
      title: "Super 50 Batch Member",
      description: "Selected as a member of the Super 50 Batch at SISTec, a special group of students focused on advanced technical learning, industry preparation, and placement readiness."
    },
    {
      icon: <Lightbulb className="text-accent" size={24} />,
      title: "Practical Problem Solving",
      description: "Built multiple academic and personal development projects focused on solving practical real-world problems."
    },
    {
      icon: <Code className="text-accent" size={24} />,
      title: "Algorithmic Consistency",
      description: "Consistently improving problem-solving skills through daily DSA practice."
    }
  ];

  return (
    <section 
      id="achievements"
      ref={containerRef}
      className="relative w-full bg-bg py-16 md:py-24 px-6 md:px-12 z-10 border-t border-line/10 text-left"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Label */}
        <SectionLabel index="03" title="ACHIEVEMENTS" />

        {/* Heading */}
        <h2 className="font-display text-clamp-h2 tracking-tighter text-text-primary uppercase mb-16 max-w-xl leading-none">
          MILESTONES & ACHIEVEMENTS
        </h2>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className="achievement-card border border-line/10 bg-bg-elevated/20 rounded-2xl p-6 md:p-8 flex flex-col gap-6 hover:border-accent/30 hover:bg-bg-elevated/30 transition-[border-color,background-color] duration-300 relative group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/5 border border-accent/15 flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-300">
                {item.icon}
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-heading text-lg font-bold text-text-primary uppercase tracking-wide group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-sans text-clamp-body text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
