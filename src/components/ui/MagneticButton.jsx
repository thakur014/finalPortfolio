import { useMagneticEffect } from '../../hooks/useMagneticEffect';

export default function MagneticButton({ children, className = '', strength = 0.25, ...props }) {
  const ref = useMagneticEffect(strength);

  return (
    <button 
      ref={ref} 
      className={`inline-block focus:outline-none ${className}`}
      {...props}
    >
      <span className="block pointer-events-none">
        {children}
      </span>
    </button>
  );
}
