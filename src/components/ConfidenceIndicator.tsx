import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';

interface ConfidenceIndicatorProps {
  score: number;
  factors?: string[];
}

export const ConfidenceIndicator = ({ score, factors }: ConfidenceIndicatorProps) => {
  const getColor = () => {
    if (score >= 80) return { bar: 'bg-success', text: 'text-success', label: 'High' };
    if (score >= 50) return { bar: 'bg-warning', text: 'text-warning', label: 'Moderate' };
    return { bar: 'bg-destructive', text: 'text-destructive', label: 'Low' };
  };

  const colorInfo = getColor();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">AI Confidence</span>
        </div>
        <span className={cn("text-lg font-display font-bold", colorInfo.text)}>
          {score}%
        </span>
      </div>
      
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-1000", colorInfo.bar)}
          style={{ 
            width: `${score}%`,
            boxShadow: `0 0 10px currentColor`
          }}
        />
      </div>
      
      {factors && factors.length > 0 && (
        <div className="text-xs text-muted-foreground">
          <p className="mb-1">Confidence factors:</p>
          <ul className="list-disc list-inside space-y-0.5">
            {factors.map((factor, i) => (
              <li key={i}>{factor}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
