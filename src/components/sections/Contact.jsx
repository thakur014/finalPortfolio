import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowUpRight } from 'lucide-react';
import { socials } from '../../data/socials';
import SectionLabel from '../ui/SectionLabel';
import MagneticButton from '../ui/MagneticButton';
import emailjs from '@emailjs/browser';

const contactSchema = z.object({
  name: z.string().min(1, { message: "Name is required." }).min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().min(1, { message: "Email is required." }).email({ message: "Please enter a valid email address." }),
  message: z.string().min(1, { message: "Message is required." }).min(10, { message: "Message must be at least 10 characters." }),
  website: z.string().optional()
});

export default function Contact() {
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
      website: ''
    }
  });

  const onSubmit = async (data) => {
    // 1. Bot prevention (honeypot field)
    if (data.website) {
      setSubmitSuccess(true);
      reset();
      return;
    }

    // 2. Rate limiting (1 submission per 60 seconds)
    const lastSubmit = localStorage.getItem('contact_submit_time');
    const now = Date.now();
    if (lastSubmit && now - parseInt(lastSubmit) < 60000) {
      alert("Please wait 1 minute before sending another message.");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_portfolio"; 
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_contact"; 
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

    const isPlaceholderKey = !publicKey || publicKey === "user_placeholder_key" || publicKey.includes("placeholder");

    const fallbackToMailto = () => {
      const mailtoUrl = `mailto:${socials.email}?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(data.name)}&body=Name:%20${encodeURIComponent(data.name)}%0AEmail:%20${encodeURIComponent(data.email)}%0ASubmission%20Date:%20${encodeURIComponent(new Date().toLocaleString())}%0A%0AMessage:%0A${encodeURIComponent(data.message)}`;
      window.location.href = mailtoUrl;
    };

    if (isPlaceholderKey) {
      // If EmailJS is not configured yet, fallback directly to default mail client
      fallbackToMailto();
      setSubmitSuccess(true);
      localStorage.setItem('contact_submit_time', Date.now().toString());
      reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
      return;
    }

    try {
      // Send message using EmailJS
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
          to_email: socials.email,
          submission_date: new Date().toLocaleString()
        },
        publicKey
      );
      console.log("EmailJS Sent Successfully");
      setSubmitSuccess(true);
      localStorage.setItem('contact_submit_time', Date.now().toString());
      reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (err) {
      console.error("EmailJS failed, falling back to mailto client:", err);
      fallbackToMailto();
      setSubmitSuccess(true);
      reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
    }
  };

  return (
    <section 
      id="contact"
      className="relative min-h-screen w-full bg-bg py-16 md:py-24 px-6 md:px-12 z-10 border-t border-line/10 text-left flex flex-col justify-between"
    >
      {/* Visual background shift glow on contact intersection */}
      <div className="absolute left-1/2 bottom-0 w-[400px] md:w-[800px] h-[300px] md:h-[500px] bg-accent/2 rounded-full blur-[160px] pointer-events-none -translate-x-1/2 z-0" />

      <div className="max-w-[1440px] mx-auto w-full z-10 my-auto">
        {/* Section Label */}
        <SectionLabel index="07" title="CONTACT" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start mt-12">
          
          {/* Socials & Heading Column */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div>
              <h2 className="font-display text-clamp-h2 tracking-tighter text-text-primary uppercase leading-none mb-6 select-none">
                HAVE AN IDEA<br />WORTH BUILDING?
              </h2>
              <h3 className="font-display text-clamp-h2 tracking-tighter text-transparent uppercase leading-none select-none mb-12" style={{ WebkitTextStroke: '1px var(--text-primary)' }}>
                LET'S MAKE IT REAL.
              </h3>
            </div>

            {/* Structured Social Links Directory */}
            <div className="flex flex-col gap-6 border-t border-line/10 pt-10 max-w-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-1.5 sm:gap-2 py-2 border-b border-line/5">
                <span className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">EMAIL</span>
                <a 
                  href={`mailto:${socials.email}`} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading text-sm font-bold text-text-primary hover:text-accent transition-all duration-300 uppercase flex items-center gap-1 cursor-pointer group/social relative hover:shadow-[0_0_15px_rgba(215,255,47,0.15)] py-1 px-2 rounded break-all"
                >
                  <span className="relative">
                    {socials.email}
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent scale-x-0 group-hover/social:scale-x-100 origin-left transition-transform duration-300" />
                  </span>
                  <ArrowUpRight size={13} className="group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 transition-transform duration-300 shrink-0" />
                </a>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-1.5 sm:gap-2 py-2 border-b border-line/5">
                <span className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">LINKEDIN</span>
                <a 
                  href={socials.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-heading text-sm font-bold text-text-primary hover:text-accent transition-all duration-300 uppercase flex items-center gap-1 cursor-pointer group/social relative hover:shadow-[0_0_15px_rgba(215,255,47,0.15)] py-1 px-2 rounded"
                >
                  <span className="relative">
                    CONNECT
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent scale-x-0 group-hover/social:scale-x-100 origin-left transition-transform duration-300" />
                  </span>
                  <ArrowUpRight size={13} className="group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 transition-transform duration-300 shrink-0" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-1.5 sm:gap-2 py-2 border-b border-line/5">
                <span className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">GITHUB</span>
                <a 
                  href={socials.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-heading text-sm font-bold text-text-primary hover:text-accent transition-all duration-300 uppercase flex items-center gap-1 cursor-pointer group/social relative hover:shadow-[0_0_15px_rgba(215,255,47,0.15)] py-1 px-2 rounded"
                >
                  <span className="relative">
                    FOLLOW
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent scale-x-0 group-hover/social:scale-x-100 origin-left transition-transform duration-300" />
                  </span>
                  <ArrowUpRight size={13} className="group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 transition-transform duration-300 shrink-0" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-1.5 sm:gap-2 py-2 border-b border-line/5">
                <span className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">WHATSAPP</span>
                <a 
                  href={socials.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-heading text-sm font-bold text-text-primary hover:text-accent transition-all duration-300 uppercase flex items-center gap-1 cursor-pointer group/social relative hover:shadow-[0_0_15px_rgba(215,255,47,0.15)] py-1 px-2 rounded"
                >
                  <span className="relative">
                    MESSAGE
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent scale-x-0 group-hover/social:scale-x-100 origin-left transition-transform duration-300" />
                  </span>
                  <ArrowUpRight size={13} className="group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 transition-transform duration-300 shrink-0" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-1.5 sm:gap-2 py-2">
                <span className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">RESUME</span>
                <a 
                  href={socials.resume} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-heading text-sm font-bold text-accent hover:text-text-primary transition-all duration-300 uppercase flex items-center gap-1 cursor-pointer group/social relative hover:shadow-[0_0_15px_rgba(215,255,47,0.15)] py-1 px-2 rounded"
                >
                  <span className="relative">
                    DOWNLOAD PDF
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent scale-x-0 group-hover/social:scale-x-100 origin-left transition-transform duration-300" />
                  </span>
                  <ArrowUpRight size={13} className="group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 transition-transform duration-300 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-6 w-full lg:pl-12">
            <div className="bg-bg-elevated/20 border border-line/10 rounded-2xl p-8 relative overflow-hidden">
              
              {submitSuccess ? (
                // Success Overlay
                <div className="flex flex-col items-center justify-center text-center py-16 animate-fade-in">
                  <span className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xl mb-6">✓</span>
                  <h4 className="font-heading text-lg font-bold text-text-primary uppercase mb-2">Message Sent!</h4>
                  <p className="font-sans text-xs text-text-secondary max-w-xs">
                    Thanks for reaching out, Priyanshu will get back to you shortly.
                  </p>
                </div>
              ) : (
                // Standard Form
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8">
                  {/* Honeypot field for bot protection */}
                  <div className="absolute opacity-0 pointer-events-none -z-50 w-0 h-0 overflow-hidden" aria-hidden="true">
                    <input 
                      id="website"
                      type="text" 
                      tabIndex="-1" 
                      autoComplete="off" 
                      {...register('website')}
                    />
                  </div>

                  {/* Name Input */}
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="name" className="font-mono text-[10px] text-text-secondary tracking-widest uppercase text-left">
                      YOUR NAME
                    </label>
                    <input 
                      id="name"
                      type="text" 
                      placeholder="Enter your full name"
                      {...register('name')}
                      className="bg-transparent border-b border-line/30 focus:border-accent outline-none py-3 text-sm text-text-primary placeholder:text-text-secondary/30 transition-colors w-full"
                    />
                    {errors.name && (
                      <span className="font-mono text-[10px] text-danger mt-1 text-left">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="email" className="font-mono text-[10px] text-text-secondary tracking-widest uppercase text-left">
                      EMAIL ADDRESS
                    </label>
                    <input 
                      id="email"
                      type="email" 
                      placeholder="Enter your email address"
                      {...register('email')}
                      className="bg-transparent border-b border-line/30 focus:border-accent outline-none py-3 text-sm text-text-primary placeholder:text-text-secondary/30 transition-colors w-full"
                    />
                    {errors.email && (
                      <span className="font-mono text-[10px] text-danger mt-1 text-left">
                        {errors.email.message}
                      </span>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="message" className="font-mono text-[10px] text-text-secondary tracking-widest uppercase text-left">
                      YOUR MESSAGE
                    </label>
                    <textarea 
                      id="message"
                      rows="4" 
                      placeholder="Tell me about your project, internship, collaboration, or opportunity..."
                      {...register('message')}
                      className="bg-transparent border-b border-line/30 focus:border-accent outline-none py-3 text-sm text-text-primary placeholder:text-text-secondary/30 transition-colors resize-none w-full"
                    />
                    {errors.message && (
                      <span className="font-mono text-[10px] text-danger mt-1 text-left">
                        {errors.message.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-start">
                    <MagneticButton 
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-accent hover:bg-accent-dark text-bg font-mono text-xs font-bold uppercase tracking-widest py-4 px-10 rounded-full transition-colors duration-300 w-full md:w-auto cursor-pointer"
                    >
                      {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                    </MagneticButton>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

        {/* Bottom Note */}
        <div className="border-t border-line/10 pt-8 mt-16 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
          <p className="font-sans text-xs text-text-secondary leading-relaxed">
            Currently open to internships, freelance projects, and collaborations.
          </p>
          <p className="font-mono text-[10px] text-accent tracking-widest uppercase">
            RESPONSE TIME: USUALLY WITHIN 24 HOURS
          </p>
        </div>

      </div>
    </section>
  );
}
