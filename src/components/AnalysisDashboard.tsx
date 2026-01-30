import { useState } from 'react';
import { 
  Eye, 
  Stethoscope, 
  Activity, 
  Brain, 
  Heart, 
  FileText,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Clock,
  TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AnalysisCard } from './AnalysisCard';
import { RiskGauge } from './RiskGauge';
import { SeverityBadge } from './SeverityBadge';
import { ConfidenceIndicator } from './ConfidenceIndicator';
import { EmergencyAlert } from './EmergencyAlert';
import { AnalysisResult } from '@/lib/geminiAnalysis';
import { cn } from '@/lib/utils';

interface AnalysisDashboardProps {
  result: AnalysisResult;
  imagePreview: string;
}

export const AnalysisDashboard = ({ result, imagePreview }: AnalysisDashboardProps) => {
  const [activeView, setActiveView] = useState<'patient' | 'doctor'>('patient');

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-fade-in-up">
      {/* Emergency Alert */}
      {result.emergencyAlert.isEmergency && result.emergencyAlert.level && (
        <EmergencyAlert
          level={result.emergencyAlert.level}
          reason={result.emergencyAlert.reason || ''}
          risk={result.emergencyAlert.risk || ''}
          action={result.emergencyAlert.action || ''}
        />
      )}

      {/* View Toggle */}
      <div className="flex justify-center">
        <div className="glass-card p-1.5 inline-flex gap-1">
          <Button
            variant={activeView === 'patient' ? 'glow' : 'ghost'}
            onClick={() => setActiveView('patient')}
            className="gap-2"
          >
            <Eye className="w-4 h-4" />
            Patient View
          </Button>
          <Button
            variant={activeView === 'doctor' ? 'glow' : 'ghost'}
            onClick={() => setActiveView('doctor')}
            className="gap-2"
          >
            <Stethoscope className="w-4 h-4" />
            Doctor View
          </Button>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Image & Key Metrics */}
        <div className="space-y-6">
          {/* Image Preview */}
          <AnalysisCard title="Analyzed Image" icon={<Eye className="w-5 h-5" />} variant="glow">
            <div className="rounded-xl overflow-hidden bg-muted/50">
              <img 
                src={imagePreview} 
                alt="Medical scan" 
                className="w-full h-48 object-contain"
              />
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Modality:</span>
                <span className="text-foreground font-medium">{result.imageIdentification.modality}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Region:</span>
                <span className="text-foreground font-medium">{result.imageIdentification.bodyPart}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quality:</span>
                <span className="text-foreground font-medium">{result.imageIdentification.quality}</span>
              </div>
            </div>
          </AnalysisCard>

          {/* Risk Score */}
          <AnalysisCard title="Health Risk Assessment" icon={<Activity className="w-5 h-5" />}>
            <div className="flex justify-center py-4">
              <RiskGauge score={result.riskScore} />
            </div>
            {result.riskFactors.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs text-muted-foreground mb-2">Contributing factors:</p>
                <ul className="space-y-1">
                  {result.riskFactors.map((factor, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <ChevronRight className="w-3 h-3 mt-1 text-primary" />
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </AnalysisCard>

          {/* Confidence */}
          <AnalysisCard title="Analysis Confidence" icon={<Brain className="w-5 h-5" />}>
            <ConfidenceIndicator 
              score={result.confidenceScore} 
              factors={result.confidenceFactors} 
            />
          </AnalysisCard>
        </div>

        {/* Center & Right Columns */}
        <div className="lg:col-span-2 space-y-6">
          {activeView === 'patient' ? (
            <>
              {/* Patient Summary */}
              <AnalysisCard 
                title="Your Scan Summary" 
                icon={<Heart className="w-5 h-5" />}
                variant="gradient"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-muted-foreground">Severity:</span>
                  <SeverityBadge level={result.severity} />
                </div>
                <p className="text-foreground leading-relaxed">
                  {result.patientSummary}
                </p>
              </AnalysisCard>

              {/* Findings */}
              <div className="grid md:grid-cols-2 gap-6">
                <AnalysisCard title="Areas of Concern" icon={<AlertCircle className="w-5 h-5" />}>
                  {result.visualFindings.abnormalities.length > 0 ? (
                    <ul className="space-y-2">
                      {result.visualFindings.abnormalities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-warning mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-success">No significant abnormalities detected</p>
                  )}
                </AnalysisCard>

                <AnalysisCard title="Normal Findings" icon={<CheckCircle2 className="w-5 h-5" />}>
                  <ul className="space-y-2">
                    {result.visualFindings.normalStructures.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-success mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </AnalysisCard>
              </div>

              {/* Possible Conditions */}
              <AnalysisCard title="Possible Conditions" icon={<Stethoscope className="w-5 h-5" />}>
                <div className="space-y-4">
                  {result.possibleConditions.map((condition, i) => (
                    <div key={i} className="p-3 rounded-xl bg-muted/30 border border-border/30">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-foreground">{condition.condition}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/20 text-secondary">
                          {condition.probability}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{condition.description}</p>
                    </div>
                  ))}
                </div>
              </AnalysisCard>

              {/* Recovery & Recommendations */}
              <div className="grid md:grid-cols-2 gap-6">
                <AnalysisCard title="Recovery Outlook" icon={<TrendingUp className="w-5 h-5" />}>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Expected trend: </span>
                      <span className="text-foreground">{result.recovery.trend}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{result.recovery.timeframe}</span>
                    </div>
                  </div>
                </AnalysisCard>

                <AnalysisCard title="Recommendations" icon={<FileText className="w-5 h-5" />}>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <ChevronRight className="w-3 h-3 mt-1 text-primary shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </AnalysisCard>
              </div>
            </>
          ) : (
            /* Doctor View */
            <>
              <AnalysisCard 
                title="Clinical Radiology Summary" 
                icon={<FileText className="w-5 h-5" />}
                variant="gradient"
              >
                <div className="prose prose-invert prose-sm max-w-none">
                  <p className="text-foreground leading-relaxed whitespace-pre-line">
                    {result.doctorSummary}
                  </p>
                </div>
              </AnalysisCard>

              <div className="grid md:grid-cols-2 gap-6">
                <AnalysisCard title="Image Specifications">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Modality:</span>
                      <span className="font-mono text-foreground">{result.imageIdentification.modality}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Anatomical Region:</span>
                      <span className="font-mono text-foreground">{result.imageIdentification.bodyPart}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Orientation:</span>
                      <span className="font-mono text-foreground">{result.imageIdentification.orientation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Image Quality:</span>
                      <span className="font-mono text-foreground">{result.imageIdentification.quality}</span>
                    </div>
                  </div>
                </AnalysisCard>

                <AnalysisCard title="Key Abnormal Findings">
                  <ul className="space-y-2">
                    {result.visualFindings.abnormalities.length > 0 ? (
                      result.visualFindings.abnormalities.map((item, i) => (
                        <li key={i} className="text-sm text-foreground">• {item}</li>
                      ))
                    ) : (
                      <li className="text-sm text-success">No significant abnormalities</li>
                    )}
                  </ul>
                </AnalysisCard>
              </div>

              <AnalysisCard title="Differential Considerations">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="text-left py-2 text-muted-foreground font-medium">Condition</th>
                        <th className="text-left py-2 text-muted-foreground font-medium">Likelihood</th>
                        <th className="text-left py-2 text-muted-foreground font-medium">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.possibleConditions.map((c, i) => (
                        <tr key={i} className="border-b border-border/30">
                          <td className="py-2 font-medium text-foreground">{c.condition}</td>
                          <td className="py-2 text-secondary">{c.probability}</td>
                          <td className="py-2 text-muted-foreground">{c.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </AnalysisCard>

              {result.immediateConcerns.length > 0 && (
                <AnalysisCard title="Immediate Concerns" icon={<AlertCircle className="w-5 h-5" />}>
                  <ul className="space-y-1">
                    {result.immediateConcerns.map((concern, i) => (
                      <li key={i} className="text-sm text-warning">⚠ {concern}</li>
                    ))}
                  </ul>
                </AnalysisCard>
              )}
            </>
          )}

          {/* Disclaimer */}
          <div className="glass-card p-4 text-center">
            <p className="text-xs text-muted-foreground">
              ⚠️ {result.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
