const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';export interface AnalysisResult {
  imageIdentification: {
    modality: string;
    bodyPart: string;
    orientation: string;
    quality: string;
  };
  visualFindings: {
    abnormalities: string[];
    normalStructures: string[];
    symmetry: string;
  };
  patientSummary: string;
  possibleConditions: Array<{
    condition: string;
    probability: string;
    description: string;
  }>;
  severity: 'mild' | 'moderate' | 'severe';
  immediateConcerns: string[];
  complications: string[];
  recovery: {
    trend: string;
    risks: string[];
    timeframe: string;
  };
  recommendations: string[];
  confidenceScore: number;
  confidenceFactors: string[];
  riskScore: number;
  riskFactors: string[];
  emergencyAlert: {
    isEmergency: boolean;
    level?: 'critical' | 'high' | 'moderate';
    reason?: string;
    risk?: string;
    action?: string;
  };
  doctorSummary: string;
  disclaimer: string;
}

const analysisPrompt = `You are an advanced AI medical image analysis assistant. Analyze the provided medical image and return a JSON response with the following structure. Be thorough but remember this is for informational purposes only.

Return ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:

{
  "imageIdentification": {
    "modality": "X-ray/CT/MRI/Ultrasound/Other",
    "bodyPart": "identified body part",
    "orientation": "AP/PA/Lateral/Axial/Sagittal/Coronal/etc",
    "quality": "Good/Fair/Poor with brief explanation"
  },
  "visualFindings": {
    "abnormalities": ["list of identified abnormalities"],
    "normalStructures": ["list of normal structures visible"],
    "symmetry": "description of symmetry assessment"
  },
  "patientSummary": "Patient-friendly explanation in simple language, avoiding medical jargon. Explain what looks normal and what needs attention.",
  "possibleConditions": [
    {
      "condition": "condition name",
      "probability": "may indicate/could be associated with/possibly suggests",
      "description": "brief description"
    }
  ],
  "severity": "mild/moderate/severe",
  "immediateConcerns": ["list of immediate concerns if any"],
  "complications": ["potential complications if untreated"],
  "recovery": {
    "trend": "expected progression or healing trend",
    "risks": ["risk factors for complications"],
    "timeframe": "short/medium/long term with estimate"
  },
  "recommendations": ["lifestyle and care recommendations - NO medications"],
  "confidenceScore": 75,
  "confidenceFactors": ["factors affecting confidence level"],
  "riskScore": 45,
  "riskFactors": ["top 3 factors contributing to risk score"],
  "emergencyAlert": {
    "isEmergency": false,
    "level": "critical/high/moderate (only if isEmergency is true)",
    "reason": "trigger reason",
    "risk": "potential risk",
    "action": "recommended action"
  },
  "doctorSummary": "Concise clinical summary in radiology-style language including: modality, region, key findings, suspected conditions, risk level, and recommended follow-up",
  "disclaimer": "This AI-generated analysis is for informational purposes only and does not replace professional medical interpretation."
}

Important guidelines:
- Use probability-based language (may indicate, could suggest, possibly associated with)
- Never provide definitive diagnoses
- Do not prescribe medications
- If image quality is poor, reduce confidence score
- Set emergency alert if life-threatening conditions are detected
- Risk score: 0-30 = Low, 31-60 = Moderate, 61-100 = High`;

// Helper function for retry delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function analyzeImage(base64Image: string, retries = 3): Promise<AnalysisResult> {
  const imageData = base64Image.replace(/^data:image\/[a-z]+;base64,/, '');

  for (let i = 0; i < retries; i++) {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: analysisPrompt },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: imageData
              }
            }
          ]
        }],
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 4096,
        }
      })
    });

    // Handle Rate Limiting (429)
    if (response.status === 429) {
      console.warn(`Rate limit hit. Retrying in ${Math.pow(2, i)} seconds...`);
      await delay(Math.pow(2, i) * 1000);
      continue;
    }

    if (!response.ok) {
      const error = await response.text();
      console.error('Gemini API error:', error);
      throw new Error(`Gemini API error: ${error}`);
    }

    const data = await response.json();
    const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!textContent) {
      throw new Error('No analysis result from AI');
    }
    // Increase the delay multiplier to give the API more time to recover
if (response.status === 429) {
  const waitTime = Math.pow(3, i) * 2000; // Wait 2s, 6s, 18s...
  console.warn(`Rate limit hit. Retrying in ${waitTime/1000} seconds...`);
  await delay(waitTime);
  continue;
}

    // Parse JSON from response (handle potential markdown code blocks)
    let jsonString = textContent;
    const jsonMatch = textContent.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonString = jsonMatch[1];
    }

    try {
      return JSON.parse(jsonString.trim()) as AnalysisResult;
    } catch (e) {
      console.error('Failed to parse JSON:', textContent);
      throw new Error('Failed to parse analysis result');
    }
  }

  throw new Error('Maximum retries exceeded. Please wait a moment before trying again.');
}
