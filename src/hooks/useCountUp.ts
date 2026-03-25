import { useEffect, useState, useRef } from 'react';

interface UseCountUpOptions {
  start?: number;
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export const useCountUp = ({
  start = 0,
  end,
  duration = 2000,
  suffix = '',
  prefix = '',
  decimals = 0
}: UseCountUpOptions) => {
  const [count, setCount] = useState(start);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            const startTime = Date.now();
            const startValue = start;
            
            const animate = () => {
              const now = Date.now();
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              
              // Easing function for smooth animation
              const easeOutQuart = 1 - Math.pow(1 - progress, 4);
              const currentValue = startValue + (end - startValue) * easeOutQuart;
              
              setCount(Number(currentValue.toFixed(decimals)));
              
              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };
            
            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [start, end, duration, hasAnimated, decimals]);

  const formattedValue = `${prefix}${count}${suffix}`;

  return { count, formattedValue, elementRef };
};

// Parse stat value into number and suffix
export const parseStatValue = (value: string): { number: number; prefix: string; suffix: string } => {
  // Match patterns like "500+", "±2cm", "$2M", "98%", "24hr"
  const match = value.match(/^([±$]?)(\d+\.?\d*)(.*)$/);
  
  if (match) {
    return {
      prefix: match[1] || '',
      number: parseFloat(match[2]),
      suffix: match[3] || ''
    };
  }
  
  return { number: 0, prefix: '', suffix: value };
};
