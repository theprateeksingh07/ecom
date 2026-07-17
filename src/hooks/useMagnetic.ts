import { useRef, useState, useEffect } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export const useMagnetic = (strength = 15) => {
  const ref = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setPosition({ x: 0, y: 0 });
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      // Calculate cursor distance from button center
      const distance = Math.sqrt(x * x + y * y);
      const activeRadius = Math.max(width, height) / 2 + 40; // 40px boundary
      
      if (distance < activeRadius) {
        // Pull towards cursor proportionally
        setPosition({ 
          x: (x / activeRadius) * strength, 
          y: (y / activeRadius) * strength 
        });
      } else {
        // Return to center
        setPosition({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    const element = ref.current;
    if (element) {
      window.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (element) {
        element.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [strength, prefersReducedMotion]);

  return { ref, position };
};
