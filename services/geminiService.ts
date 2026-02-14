
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  analyzeTrack: async (title: string, artist: string) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this track title: "${title}" by "${artist}". Suggest a primary musical genre, mood, and three relevant tags. Return strictly in JSON.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              genre: { type: Type.STRING },
              mood: { type: Type.STRING },
              tags: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["genre", "mood", "tags"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("AI Analysis failed:", error);
      return { genre: "Unknown", mood: "Unknown", tags: [] };
    }
  },

  getRecommendations: async (history: string[]) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Based on these recently liked track titles: [${history.join(', ')}], suggest 5 similar styles or genres of music the user might enjoy. Return strictly as a JSON list of strings.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });
      return JSON.parse(response.text || '[]');
    } catch (error) {
      console.error("AI Recommendation failed:", error);
      return [];
    }
  }
};
