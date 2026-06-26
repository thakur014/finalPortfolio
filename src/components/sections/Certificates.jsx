import { useState, useEffect } from 'react';
import { certificates } from '../../data/certificates';
import SectionLabel from '../ui/SectionLabel';
import { ArrowUpRight, X, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section 
      id="certificates"
      className="relative w-full bg-bg py-16 md:py-24 px-6 md:px-12 z-10 border-t border-line/10 text-left"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Label */}
        <SectionLabel index="05" title="CERTIFICATIONS" />

        {/* Heading */}
        <h2 className="font-display text-5xl sm:text-7xl tracking-tighter text-text-primary uppercase mb-16 max-w-xl leading-none">
          LEARNING BEYOND THE CLASSROOM.
        </h2>

        {/* Vertical List */}
        <div className="flex flex-col border-t border-line/20 mt-12">
          {certificates.map((cert) => (
            <div 
              key={cert.id}
              className="group border-b border-line/20 py-8 md:py-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 relative transition-colors duration-300 hover:bg-bg-elevated/10 px-4 -mx-4 rounded-xl"
            >
              {/* Left Side Info */}
              <div className="flex items-start gap-6 sm:gap-10 max-w-2xl flex-grow">
                {/* Number */}
                <span className="font-mono text-xs text-text-secondary pt-1.5">
                  {cert.id}
                </span>
                
                {/* Title and details */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-accent uppercase">
                    {cert.issuer}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary uppercase transition-colors group-hover:text-accent duration-300">
                    {cert.title}
                  </h3>
                  <p className="font-sans text-sm text-text-secondary leading-relaxed max-w-xl">
                    {cert.description}
                  </p>
                  {cert.credentialId && (
                    <div className="font-mono text-[10px] text-text-secondary mt-1 uppercase tracking-wide">
                      Credential ID: <span className="text-text-primary font-bold">{cert.credentialId}</span>
                    </div>
                  )}
                  {/* Action buttons under details */}
                  <div className="flex flex-wrap items-center gap-5 mt-4 z-10">
                    {cert.image && (
                      <button 
                        onClick={() => setSelectedCert(cert)}
                        data-cursor="open"
                        className="flex items-center gap-1.5 font-mono text-xs text-text-primary hover:text-accent transition-colors tracking-wider uppercase cursor-pointer"
                      >
                        VIEW CERTIFICATE
                      </button>
                    )}
                    {cert.link && (
                      <a 
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="open"
                        className="flex items-center gap-1.5 font-mono text-xs text-accent hover:text-text-primary transition-colors tracking-wider uppercase group/link"
                      >
                        VIEW CREDENTIAL 
                        <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side: High-quality Certificate Preview Thumbnail inside glass card */}
              <div className="flex items-center self-stretch lg:self-center z-10 shrink-0 mt-4 lg:mt-0">
                {cert.image && (
                  <button 
                    onClick={() => setSelectedCert(cert)}
                    data-cursor="open"
                    className="relative overflow-hidden rounded-xl border border-line/10 bg-bg-elevated/30 backdrop-blur-md p-1.5 transition-all duration-[300ms] hover:scale-[1.03] hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_0_25px_rgba(215,255,47,0.15)] shadow-xl cursor-pointer w-full sm:w-56 aspect-[1.58/1] flex items-center justify-center group/preview"
                  >
                    {/* Lazy-loaded high-quality image preview */}
                    <img 
                      src={cert.thumbnail || cert.image}
                      alt={`${cert.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover rounded-lg brightness-90 group-hover/preview:brightness-100 transition-all duration-[300ms]"
                    />
                    {/* Subtle glass glare overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none opacity-0 group-hover/preview:opacity-100 transition-opacity duration-[300ms]" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-bg/90 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-bg-elevated border border-line/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-line/10 bg-bg/50">
                <div className="flex flex-col text-left">
                  <span className="font-mono text-[9px] tracking-widest text-accent uppercase">
                    {selectedCert.issuer}
                  </span>
                  <h4 className="font-heading text-base font-bold text-text-primary uppercase leading-tight truncate max-w-[250px] sm:max-w-md">
                    {selectedCert.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="text-text-secondary hover:text-text-primary p-2 rounded-full hover:bg-line/10 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

               {/* Certificate Image Area */}
               <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center bg-bg/30 min-h-[300px] max-h-[70vh] w-full">
                 {selectedCert.image.endsWith('.pdf') ? (
                   <iframe
                     src={selectedCert.image}
                     title={selectedCert.title}
                     className="w-full h-[55vh] rounded-lg border border-line/10 shadow-lg bg-white"
                   />
                 ) : (
                   <img
                     src={selectedCert.image}
                     alt={selectedCert.title}
                     className="max-w-full max-h-[55vh] object-contain rounded-lg border border-line/10 shadow-lg"
                   />
                 )}
               </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 px-6 py-4 border-t border-line/10 bg-bg/50">
                <div className="text-left font-mono text-[10px] text-text-secondary flex flex-col gap-1">
                  {selectedCert.credentialId && (
                    <div>
                      CREDENTIAL ID: <span className="text-text-primary font-bold">{selectedCert.credentialId}</span>
                    </div>
                  )}
                  <div>
                    ISSUED BY: <span className="text-accent font-bold uppercase">{selectedCert.issuer}</span>
                  </div>
                </div>

                 <div className="flex items-center gap-3">
                   <a
                     href={selectedCert.image}
                     download={`${selectedCert.title.replace(/\s+/g, "_")}_Certificate.${selectedCert.image.split('.').pop() || 'png'}`}
                     className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-dark text-bg font-mono text-[11px] font-bold tracking-wider rounded-lg transition-colors duration-300 cursor-pointer"
                   >
                     <Download size={14} />
                     DOWNLOAD CERT
                   </a>
                  {selectedCert.link && (
                    <a
                      href={selectedCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-line/10 hover:bg-line/20 border border-line/10 text-text-primary hover:text-accent font-mono text-[11px] font-bold tracking-wider rounded-lg transition-colors duration-300"
                    >
                      VERIFY ONLINE
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
