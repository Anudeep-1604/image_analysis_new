import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnalysisCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  variant?: 'default' | 'glow' | 'gradient';
  className?: string;
}

export const AnalysisCard = ({ 
  title, 
  icon, 
  children, 
  variant = 'default',
  className 
}: AnalysisCardProps) => {
  return (
    <div 
      className={cn(
        "glass-card p-6 animate-fade-in-up",
        variant === 'glow' && "glass-card-glow",
        variant === 'gradient' && "border-gradient",
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        {icon && (
          <div className="p-2 rounded-xl bg-primary/10 text-primary">
            {icon}
          </div>
        )}
        <h3 className="text-lg font-display font-semibold text-foreground">
          {title}
        </h3>
      </div>
      
      <div className="text-muted-foreground">
        {children}
      </div>
    </div>
  );
};
