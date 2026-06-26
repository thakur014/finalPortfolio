const items = ["C++", "HTML5", "CSS3", "JAVASCRIPT", "PYTHON", "DSA", "DBMS", "SQL", "GITHUB", "PROBLEM SOLVING"];

export default function Marquee() {
  // Triple the array to ensure continuous fill on wide screens
  const marqueeItems = [...items, ...items, ...items];

  return (
    <section className="relative w-full bg-bg py-16 overflow-hidden z-10 select-none border-y border-line/10">
      {/* Self-contained Keyframe styles */}
      <style>{`
        @keyframes marqueeL {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.33%, 0, 0); }
        }
        @keyframes marqueeR {
          0% { transform: translate3d(-33.33%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .track-left {
          display: flex;
          width: max-content;
          animation: marqueeL 30s linear infinite;
          will-change: transform;
        }
        .track-right {
          display: flex;
          width: max-content;
          animation: marqueeR 30s linear infinite;
          will-change: transform;
        }
        .marquee-container:hover .track-left,
        .marquee-container:hover .track-right {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-container flex flex-col gap-6 md:gap-10 w-full">
        {/* Row 1: Leftward motion */}
        <div className="flex overflow-hidden w-full">
          <div className="track-left flex items-center gap-16 pr-16">
            {marqueeItems.map((item, index) => (
              <div 
                key={`left-${index}`} 
                className="font-display text-4xl sm:text-6xl md:text-7xl tracking-tighter text-text-primary uppercase flex items-center gap-16"
              >
                <span>{item}</span>
                <span className="text-accent text-3xl sm:text-5xl md:text-6xl select-none">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward motion */}
        <div className="flex overflow-hidden w-full">
          <div className="track-right flex items-center gap-16 pr-16">
            {marqueeItems.map((item, index) => (
              <div 
                key={`right-${index}`} 
                className="font-display text-4xl sm:text-6xl md:text-7xl tracking-tighter text-transparent uppercase flex items-center gap-16"
                style={{ WebkitTextStroke: '1px var(--text-secondary)' }}
              >
                <span>{item}</span>
                <span className="text-line text-3xl sm:text-5xl md:text-6xl select-none">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
