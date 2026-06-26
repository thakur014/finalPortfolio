import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function IntroStatement() {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    // Split raw text into word spans
    const textContent = el.textContent || el.innerText;
    const words = textContent.trim().split(/\s+/);
    
    el.innerHTML = words
      .map(word => `<span class="intro-word text-text-secondary/20 inline-block mr-[0.25em]">${word}</span>`)
      .join('');

    const ctx = gsap.context(() => {
      gsap.to('.intro-word', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 50%',
          scrub: 0.5,
        },
        color: '#F3F0EA', // Target bright white text color
        stagger: 0.1,
        ease: 'none'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-bg py-16 md:py-24 px-6 md:px-12 z-10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        
        {/* Large Highlight Statement */}
        <div className="lg:col-span-8">
          <h2 
            ref={textRef} 
            className="font-heading text-clamp-h2 font-bold tracking-tight leading-[1.1] uppercase select-none"
          >
            I DON'T JUST BUILD PAGES. I BUILD DIGITAL EXPERIENCES THAT FEEL INTENTIONAL.
          </h2>
        </div>

        {/* Small Side Details Copy */}
        <div className="lg:col-span-4 lg:pl-12 flex flex-col gap-6 text-left">
          <div className="w-12 h-[1px] bg-accent" />
          <p className="font-sans text-clamp-body text-text-secondary leading-relaxed">
            From fluid interactive concepts to full-stack dashboard structures, 
            I focus on blending frontend mechanics, clean design tokens, and analytical data engineering into interfaces that function gracefully.
          </p>
        </div>

      </div>
    </section>
  );
}
