
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const extractJson = (text: string) => {
  const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
  const cleanText = jsonMatch ? jsonMatch[1] : text;
  try {
    return JSON.parse(cleanText.trim());
  } catch (e) {
    console.error("Failed to parse JSON from text:", text);
    throw e;
  }
};

export const generateMischiefFiles = async (persona: string, customConcept?: string) => {
  const prompt = customConcept 
    ? `Architect a hyper-realistic, deceptive document tree for a honeypot based on the concept: "${customConcept}". 
       The target is a ${persona} persona. Generate 4-6 folders with extremely tempting names for a corporate spy or hacker. 
       Provide 3-5 files per folder with realistic but deceptive filenames.`
    : `Generate a high-value, realistic document tree for a honeypot targeting a ${persona} persona in a corporate environment. 
       Include folders like "Vault_Backups", "Strategic_Partnerships", "Credential_Shards", "Tax_Exemptions_2025".
       Provide 3-5 files per folder with realistic but deceptive filenames (e.g., "prod_db_access.keys", "salary_spreadsheet_2025.xlsx").`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            type: { type: Type.STRING },
            children: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  type: { type: Type.STRING },
                  content: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    }
  });

  try {
    return extractJson(response.text);
  } catch (e) {
    return [];
  }
};

export const generatePersonaArtifacts = async (persona: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 3 fake artifacts for a ${persona} persona. 1 email, 1 browser history entry, and 1 set of credentials. 
    Make them look extremely realistic and tempting for data exfiltration.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING, description: "Must be 'email', 'history', or 'credential'" },
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            timestamp: { type: Type.STRING }
          }
        }
      }
    }
  });
  try {
    return extractJson(response.text);
  } catch (e) {
    return [];
  }
};

export const analyzeIntruderIntent = async (event: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this security event: "${event}". 
    What is the likely intent of the attacker? Provide a brief profile and suggest the best Loki illusion.`,
  });
  return response.text;
};
