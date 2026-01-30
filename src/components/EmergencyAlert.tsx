import { AlertTriangle, Phone, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

interface EmergencyAlertProps {
  level: 'critical' | 'high' | 'moderate';
  reason: string;
  risk: string;
  action: string;
}

export const EmergencyAlert = ({ level, reason, risk, action }: EmergencyAlertProps) => {
  const levelConfig = {
    critical: {
      bg: 'bg-destructive/20',
      border: 'border-destructive',
      icon: 'text-destructive',
      title: '🚨 CRITICAL EMERGENCY',
      glow: 'shadow-[0_0_40px_hsl(var(--destructive)/0.5)]',
    },
    high: {
      bg: 'bg-destructive/10',
      border: 'border-destructive/70',
      icon: 'text-destructive',
      title: '⚠️ HIGH PRIORITY ALERT',
      glow: 'shadow-[0_0_30px_hsl(var(--destructive)/0.3)]',
    },
    moderate: {
      bg: 'bg-warning/10',
      border: 'border-warning',
      icon: 'text-warning',
      title: '⚡ ATTENTION REQUIRED',
      glow: 'shadow-[0_0_20px_hsl(var(--warning)/0.3)]',
    },
  };

  const config = levelConfig[level];

  return (
    <div 
      className={`
        ${config.bg} ${config.border} ${config.glow}
        border-2 rounded-2xl p-6 mb-6 
        animate-fade-in-up pulse-emergency
      `}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${config.bg} ${config.icon}`}>
          <AlertTriangle className="w-8 h-8" />
        </div>
        
        <div className="flex-1">
          <h3 className={`text-xl font-display font-bold mb-2 ${config.icon}`}>
            {config.title}
          </h3>
          
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-muted-foreground">Trigger: </span>
              <span className="text-foreground font-medium">{reason}</span>
            </div>
            
            <div>
              <span className="text-muted-foreground">Potential Risk: </span>
              <span className="text-foreground font-medium">{risk}</span>
            </div>
            
            <div className="pt-2 border-t border-border/50">
              <span className="text-muted-foreground">Recommended Action: </span>
              <span className="text-foreground font-medium">{action}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex gap-3 mt-4 ml-16">
        <Button variant="destructive" size="lg" className="gap-2">
          <Phone className="w-4 h-4" />
          Call Emergency Services
        </Button>
        <Button variant="outline" className="gap-2 border-destructive/50 text-destructive hover:bg-destructive/10">
          Find Nearest Hospital
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
