import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface RiskGaugeProps {
  score: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const RiskGauge = ({ score, label = 'Risk Score', size = 'md' }: RiskGaugeProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(score * eased));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [score]);

  const getColor = (value: number) => {
    if (value <= 30) return { color: 'hsl(var(--success))', label: 'Low Risk', textClass: 'text-success' };
    if (value <= 60) return { color: 'hsl(var(--warning))', label: 'Moderate', textClass: 'text-warning' };
    return { color: 'hsl(var(--destructive))', label: 'High Risk', textClass: 'text-destructive' };
  };

  const colorInfo = getColor(animatedScore);
  const rotation = (animatedScore / 100) * 180 - 90;

  const sizeClasses = {
    sm: { container: 'w-32', gauge: 'h-16', text: 'text-2xl', label: 'text-xs' },
    md: { container: 'w-48', gauge: 'h-24', text: 'text-4xl', label: 'text-sm' },
    lg: { container: 'w-64', gauge: 'h-32', text: 'text-5xl', label: 'text-base' },
  };

  const sizes = sizeClasses[size];

  return (
    <div className={cn("flex flex-col items-center", sizes.container)}>
      <div className={cn("relative overflow-hidden", sizes.container, sizes.gauge)}>
        {/* Background track */}
        <div 
          className="absolute w-full border-8 border-muted rounded-full"
          style={{ 
            height: size === 'sm' ? '8rem' : size === 'md' ? '12rem' : '16rem',
            clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)'
          }}
        />
        
        {/* Filled track */}
        <div 
          className="absolute w-full border-8 rounded-full transition-all duration-500"
          style={{ 
            height: size === 'sm' ? '8rem' : size === 'md' ? '12rem' : '16rem',
            borderColor: colorInfo.color,
            clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
            transform: `rotate(${rotation - 90}deg)`,
            transformOrigin: '50% 50%',
            boxShadow: `0 0 20px ${colorInfo.color}40`
          }}
        />
        
        {/* Needle */}
        <div 
          className="absolute left-1/2 bottom-0 origin-bottom transition-transform duration-1000"
          style={{ 
            transform: `translateX(-50%) rotate(${rotation}deg)`,
            height: size === 'sm' ? '3.5rem' : size === 'md' ? '5rem' : '7rem'
          }}
        >
          <div 
            className="w-1 h-full rounded-full mx-auto"
            style={{ 
              background: `linear-gradient(to top, ${colorInfo.color}, transparent)`,
              boxShadow: `0 0 10px ${colorInfo.color}`
            }}
          />
        </div>
        
        {/* Center point */}
        <div 
          className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full border-2"
          style={{ 
            backgroundColor: colorInfo.color,
            borderColor: colorInfo.color,
            boxShadow: `0 0 15px ${colorInfo.color}`
          }}
        />
      </div>
      
      {/* Score display */}
      <div className="text-center -mt-2">
        <span className={cn("font-display font-bold", sizes.text, colorInfo.textClass)}>
          {animatedScore}
        </span>
        <span className={cn("text-muted-foreground ml-1", sizes.label)}>/100</span>
      </div>
      
      <div className={cn("mt-1", sizes.label)}>
        <span className={cn("font-medium", colorInfo.textClass)}>{colorInfo.label}</span>
      </div>
      
      <span className={cn("text-muted-foreground", sizes.label)}>{label}</span>
    </div>
  );
};
