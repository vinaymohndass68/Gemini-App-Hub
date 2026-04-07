
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiApp } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const geminiService = {
  async fetchAppDescriptions(apps: Partial<GeminiApp>[]): Promise<GeminiApp[]> {
    const prompt = `Enhance the following app list with professional descriptions and categories. 
    Current apps: ${JSON.stringify(apps)}.
    Return an array of complete app objects.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING, description: "productivity, creative, technical, or utility" },
              icon: { type: Type.STRING, description: "A Lucide icon name or emoji" },
              createdAt: { type: Type.STRING }
            },
            required: ["id", "name", "description", "category", "icon", "createdAt"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text.trim());
    } catch (e) {
      console.error("Failed to parse Gemini response", e);
      return [];
    }
  },

  async onboardingNewApp(appName: string, userDescription: string): Promise<GeminiApp> {
    const prompt = `Create a professional profile for a new Gemini app named "${appName}". 
    User input: "${userDescription}".
    Output must be a JSON object for a single app.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            category: { type: Type.STRING },
            icon: { type: Type.STRING },
            createdAt: { type: Type.STRING }
          }
        }
      }
    });

    return JSON.parse(response.text.trim());
  }
};
