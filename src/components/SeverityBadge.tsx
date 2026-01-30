import { cn } from '@/lib/utils';

interface SeverityBadgeProps {
  level: 'mild' | 'moderate' | 'severe';
  showLabel?: boolean;
}

export const SeverityBadge = ({ level, showLabel = true }: SeverityBadgeProps) => {
  const config = {
    mild: {
      bg: 'bg-success/20',
      text: 'text-success',
      border: 'border-success/30',
      glow: 'shadow-[0_0_10px_hsl(var(--success)/0.3)]',
      label: 'Mild'
    },
    moderate: {
      bg: 'bg-warning/20',
      text: 'text-warning',
      border: 'border-warning/30',
      glow: 'shadow-[0_0_10px_hsl(var(--warning)/0.3)]',
      label: 'Moderate'
    },
    severe: {
      bg: 'bg-destructive/20',
      text: 'text-destructive',
      border: 'border-destructive/30',
      glow: 'shadow-[0_0_10px_hsl(var(--destructive)/0.3)]',
      label: 'Severe'
    }
  };

  const styles = config[level];

  return (
    <span className={cn(
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border",
      styles.bg, styles.text, styles.border, styles.glow
    )}>
      <span className={cn(
        "w-2 h-2 rounded-full animate-pulse",
        level === 'mild' && 'bg-success',
        level === 'moderate' && 'bg-warning',
        level === 'severe' && 'bg-destructive'
      )} />
      {showLabel && styles.label}
    </span>
  );
};
