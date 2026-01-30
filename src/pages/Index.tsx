import { useState } from 'react';
import { Sparkles, Shield, Zap, Brain, ArrowDown } from 'lucide-react';
import { StarField } from '@/components/StarField';
import { MouseFollower } from '@/components/MouseFollower';
import { CosmicOrbs } from '@/components/CosmicOrbs';
import { ImageUpload } from '@/components/ImageUpload';
import { AnalysisDashboard } from '@/components/AnalysisDashboard';
import { analyzeImage, AnalysisResult } from '@/lib/geminiAnalysis';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const { toast } = useToast();

  const handleImageSelect = async (file: File, base64: string) => {
    setImagePreview(base64);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeImage(base64);
      setAnalysisResult(result);
      toast({
        title: "Analysis Complete",
        description: "Your medical image has been analyzed successfully.",
      });
    } catch (error: any) {
      console.error('Analysis error:', error);
      
      // Fix: Consolidated specific handling for Quota and Retry errors
      const isRetryError = error.message?.includes('Maximum retries exceeded');
      const isQuotaError = error.message?.includes('429') || error.message?.includes('quota');

      toast({
        title: (isRetryError || isQuotaError) ? "Quota Exceeded" : "Analysis Failed",
        description: (isRetryError || isQuotaError) 
          ? "You've reached the free tier limit for today. Please try again in a few hours or tomorrow." 
          : "Failed to analyze the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background Effects */}
      <StarField />
      <MouseFollower />
      <CosmicOrbs />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-20 pb-16">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-fade-in-up">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                AI-Powered Medical Insights
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 animate-fade-in-up animation-delay-200">
              <span className="text-gradient-cosmic">Medical Image</span>
              <br />
              <span className="text-foreground">Analysis</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-fade-in-up animation-delay-400">
              Upload X-rays, CT scans, MRI, or ultrasound images for intelligent, 
              explainable AI analysis with risk assessment and personalized insights.
            </p>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-4 mb-12 animate-fade-in-up animation-delay-600">
              {[
                { icon: Shield, title: 'Safe & Private', desc: 'Your data never stored' },
                { icon: Zap, title: 'Instant Analysis', desc: 'Results in seconds' },
                { icon: Brain, title: 'AI Powered', desc: 'Advanced vision models' },
              ].map((feature, i) => (
                <div key={i} className="glass-card p-4 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-medium text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Upload Section */}
        <section className="container mx-auto px-4 pb-16">
          <ImageUpload 
            onImageSelect={handleImageSelect} 
            isAnalyzing={isAnalyzing}
          />

          {!analysisResult && !isAnalyzing && (
            <div className="flex flex-col items-center mt-8 animate-fade-in-up">
              <ArrowDown className="w-6 h-6 text-muted-foreground animate-bounce" />
              <p className="text-sm text-muted-foreground mt-2">
                Upload an image to begin analysis
              </p>
            </div>
          )}
        </section>

        {/* Analysis Results */}
        {analysisResult && (
          <section className="container mx-auto px-4 pb-20">
            <AnalysisDashboard 
              result={analysisResult} 
              imagePreview={imagePreview}
            />
          </section>
        )}

        {/* Footer Disclaimer */}
        <footer className="container mx-auto px-4 pb-8">
          <div className="glass-card p-6 text-center max-w-3xl mx-auto">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Important Disclaimer:</strong> This AI-powered tool provides 
              informational insights only and does not constitute medical advice, diagnosis, or treatment.
              Always consult qualified healthcare professionals for medical decisions.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;