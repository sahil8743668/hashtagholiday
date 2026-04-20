
import { GoogleGenAI, Type } from "@google/genai";
import { AIItineraryResponse } from "../types";

export const generateItinerary = async (params: {
  destination: string;
  duration: number;
  budget: string;
  theme: string;
}): Promise<AIItineraryResponse | null> => {
  // Always use the required initialization pattern with process.env.API_KEY directly.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a detailed day-by-day travel itinerary for ${params.duration} days in ${params.destination}. 
                 Theme: ${params.theme}. Budget: ${params.budget}. 
                 Return ONLY a JSON object following the schema provided. No conversational text.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            duration: { type: Type.NUMBER },
            theme: { type: Type.STRING },
            estimatedTotalCost: { type: Type.STRING },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.NUMBER },
                  title: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        activity: { type: Type.STRING },
                        description: { type: Type.STRING }
                      }
                    }
                  },
                  localTips: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["day", "title", "activities"]
              }
            }
          },
          required: ["destination", "duration", "days", "estimatedTotalCost"],
          propertyOrdering: ["destination", "duration", "theme", "estimatedTotalCost", "days"]
        }
      }
    });

    // Access text property directly from the response object
    const text = response.text;
    
    if (!text) {
      return null;
    }
    
    try {
      // Improved JSON extraction: find the first { and last } to handle potential wrapping text
      const startIndex = text.indexOf('{');
      const endIndex = text.lastIndexOf('}');
      
      if (startIndex !== -1 && endIndex !== -1) {
        const jsonString = text.substring(startIndex, endIndex + 1);
        return JSON.parse(jsonString);
      }
      
      return JSON.parse(text);
    } catch (parseError) {
      console.error("JSON Parsing Error:", parseError, "Response Text:", text);
      return null;
    }
  } catch (error) {
    console.error("AI Itinerary Error:", error);
    return null;
  }
};
