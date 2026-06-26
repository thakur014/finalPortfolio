import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line/10 py-12 bg-bg mt-auto">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left Side */}
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 font-mono text-[11px] text-text-secondary tracking-widest uppercase text-center md:text-left">
          <span>LET'S BUILD SOMETHING MEANINGFUL TOGETHER.</span>
          <span className="hidden md:inline w-1 h-1 rounded-full bg-line" />
          <span>CURRENTLY AVAILABLE FOR INTERNSHIP OPPORTUNITIES.</span>
        </div>

        {/* Scroll to Top Trigger */}
        <button 
          onClick={scrollToTop}
          className="flex items-center gap-2 font-mono text-[10px] text-text-secondary hover:text-accent tracking-widest uppercase transition-colors group cursor-pointer focus:outline-none"
          aria-label="Scroll back to top"
        >
          BACK TO TOP 
          <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
