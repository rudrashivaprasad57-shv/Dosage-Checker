
import { GoogleGenAI } from "@google/genai";
import { DosageReport, RiskLevel } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const constructPrompt = (input: string): string => {
  return `
    Analyze the safety of a medication dosage based on the following user-provided description.

    **User's Description:**
    "${input}"

    **Analysis Request:**
    Act as an AI medical analysis assistant. Your primary function is to evaluate the safety of the specified medication and dosage for the described patient.
    - Use the information provided by the user.
    - Use Google Search to find relevant, up-to-date medical information, guidelines, and known interactions.
    - Consider potential drug interactions with other medications mentioned, age and weight appropriateness, contraindications from their medical conditions, and general safety guidelines.

    **Output Format:**
    You MUST return your analysis as a single, raw JSON object without any markdown formatting (i.e., no \`\`\`json ... \`\`\`). The JSON object must strictly adhere to the following structure:
    {
      "isSafe": boolean,
      "riskLevel": "Safe" | "Low Risk" | "Moderate Risk" | "High Risk",
      "assessment": "A detailed but easy-to-understand explanation for the dosage assessment. Explain why it's safe or what the specific risks are (e.g., interactions, age/weight concerns, contraindications).",
      "potentialInteractions": "A summary of potential interactions with other conditions or medications mentioned. If none are apparent, state that clearly.",
      "recommendations": "Actionable recommendations for the patient. E.g., 'Proceed with caution and monitor for side effects,' or 'Consult your doctor to discuss a dosage adjustment.'",
      "alternatives": ["An array of 2-3 potential alternative medications or treatments that could be discussed with a doctor, especially if the current drug is high-risk. Provide an empty array if not applicable."]
    }
  `;
};

export const generateDosageReport = async (userInput: string): Promise<DosageReport> => {
  const prompt = constructPrompt(userInput);
  let parsedJson: any;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}],
        temperature: 0.2,
      },
    });

    let rawText = response.text.trim();
    
    // Attempt to extract JSON from markdown or plain text
    const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch && jsonMatch[1]) {
        rawText = jsonMatch[1];
    } else {
        const firstBrace = rawText.indexOf('{');
        const lastBrace = rawText.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace > firstBrace) {
            rawText = rawText.substring(firstBrace, lastBrace + 1);
        }
    }

    try {
        parsedJson = JSON.parse(rawText);
    } catch (parseError) {
        console.error("Failed to parse JSON response from API.", parseError);
        console.error("Original API response text:", response.text);
        throw new Error("The AI returned a response in an unexpected format.");
    }

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map(chunk => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
      }))
      // Filter out potential duplicates and empty URIs
      .filter((value, index, self) => value.uri && index === self.findIndex((t) => (t.uri === value.uri))) 
      || [];

    // Validate the riskLevel from the API response
    const validRiskLevels = Object.values(RiskLevel);
    if (!validRiskLevels.includes(parsedJson.riskLevel)) {
        console.warn(`Received invalid risk level: '${parsedJson.riskLevel}'. Defaulting to UNKNOWN.`);
        parsedJson.riskLevel = RiskLevel.UNKNOWN;
    }
    
    return { ...parsedJson, sources } as DosageReport;

  } catch (error) {
    console.error("Error generating report from Gemini API:", error);
    // Re-throw specific errors or a generic one
    if (error instanceof Error && error.message.includes("unexpected format")) {
        throw error;
    }
    throw new Error("Failed to get a valid response from the AI model. Please check your connection and try again.");
  }
};
