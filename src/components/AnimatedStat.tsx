import { useCountUp, parseStatValue } from '@/hooks/useCountUp';
import { LucideIcon } from 'lucide-react';

interface AnimatedStatProps {
  value: string;
  label: string;
  icon: LucideIcon;
}

const AnimatedStat = ({ value, label, icon: Icon }: AnimatedStatProps) => {
  const { number, prefix, suffix } = parseStatValue(value);
  const { formattedValue, elementRef } = useCountUp({
    end: number,
    prefix,
    suffix,
    duration: 2000,
  });

  return (
    <div ref={elementRef} className="flex flex-col items-center text-center gap-2 md:flex-row md:gap-4 md:justify-center md:text-left">
      <Icon className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground/80" />
      <div>
        <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary-foreground">
          {formattedValue}
        </div>
        <div className="text-xs md:text-sm text-primary-foreground/80">{label}</div>
      </div>
    </div>
  );
};

export default AnimatedStat;
