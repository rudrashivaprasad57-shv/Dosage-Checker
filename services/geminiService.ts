
import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, DosageReport, RiskLevel } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const reportSchema = {
  type: Type.OBJECT,
  properties: {
    isSafe: {
      type: Type.BOOLEAN,
      description: "A simple boolean indicating if the dosage is considered safe. True for safe, false for not safe or risky."
    },
    riskLevel: {
      type: Type.STRING,
      description: `The assessed risk level. Must be one of: "${RiskLevel.SAFE}", "${RiskLevel.LOW_RISK}", "${RiskLevel.MODERATE_RISK}", "${RiskLevel.HIGH_RISK}".`,
      enum: [RiskLevel.SAFE, RiskLevel.LOW_RISK, RiskLevel.MODERATE_RISK, RiskLevel.HIGH_RISK],
    },
    assessment: {
      type: Type.STRING,
      description: "A detailed but easy-to-understand explanation for the dosage assessment. Explain why it's safe or what the specific risks are (e.g., interactions, age/weight concerns, contraindications)."
    },
    recommendations: {
      type: Type.STRING,
      description: "Actionable recommendations for the patient. E.g., 'Proceed with caution and monitor for side effects,' 'Consult your doctor to discuss a dosage adjustment,' or 'Do not take this medication and see a doctor immediately.'"
    },
    alternatives: {
      type: Type.ARRAY,
      description: "A list of potential alternative medications or treatments that could be discussed with a doctor, especially if the current drug is high-risk. Provide 2-3 suggestions if applicable.",
      items: {
        type: Type.STRING
      }
    }
  },
  required: ['isSafe', 'riskLevel', 'assessment', 'recommendations', 'alternatives']
};


const constructPrompt = (input: UserInput): string => {
  return `
    Analyze the safety of a medication dosage based on the following patient information. Provide a detailed risk assessment.

    **Patient Details:**
    - Age: ${input.age} years
    - Weight: ${input.weight} kg
    - Gender: ${input.gender}
    - Pre-existing Medical Conditions: ${input.conditions || 'None'}
    - Known Allergies: ${input.allergies || 'None'}
    - Current Medications (besides the one being checked): ${input.medications || 'None'}

    **Medication to Check:**
    - Drug Name: ${input.drugToCheck}
    - Dosage: ${input.dosage}

    **Analysis Request:**
    Based on all the provided information, please evaluate the safety of the specified dosage for this patient. Consider potential drug interactions, age and weight appropriateness, contraindications from their medical conditions, and general safety guidelines. 
    
    Return your analysis in the specified JSON format.
  `;
};

export const generateDosageReport = async (userInput: UserInput): Promise<DosageReport> => {
  const prompt = constructPrompt(userInput);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: reportSchema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);

    // Validate the riskLevel from the API response
    const validRiskLevels = Object.values(RiskLevel);
    if (!validRiskLevels.includes(parsedJson.riskLevel)) {
        console.warn(`Received invalid risk level: ${parsedJson.riskLevel}. Defaulting to UNKNOWN.`);
        parsedJson.riskLevel = RiskLevel.UNKNOWN;
    }
    
    return parsedJson as DosageReport;
  } catch (error) {
    console.error("Error generating report from Gemini API:", error);
    throw new Error("Failed to get a valid response from the AI model.");
  }
};
