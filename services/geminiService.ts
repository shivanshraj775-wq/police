
import { GoogleGenAI, Type } from "@google/genai";
import type { GeminiSuspectAnalysis } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        estimatedAge: {
            type: Type.INTEGER,
            description: "Estimated age of the person in the image.",
        },
        gender: {
            type: Type.STRING,
            description: "Gender of the person (e.g., 'Male', 'Female').",
        },
        hairColor: {
            type: Type.STRING,
            description: "Color of the person's hair.",
        },
        facialHair: {
            type: Type.STRING,
            description: "Type of facial hair, if any (e.g., 'Beard', 'Mustache', 'None').",
        },
        notableFeatures: {
            type: Type.ARRAY,
            items: { 
                type: Type.STRING,
                description: "Distinctive features like scars, tattoos, glasses, etc."
            },
        },
        clothing: {
            type: Type.ARRAY,
            items: { 
                type: Type.STRING,
                description: "Description of the clothing worn by the person."
            },
        }
    },
    required: ["estimatedAge", "gender", "hairColor", "facialHair", "notableFeatures", "clothing"]
};

export const analyzeImageForSuspectDescription = async (
  imageBase64: string
): Promise<GeminiSuspectAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
          parts: [
              {
                  inlineData: {
                      mimeType: 'image/jpeg',
                      data: imageBase64,
                  },
              },
              {
                  text: 'Analyze the person in this image for a police database. Provide a detailed description in JSON format.'
              }
          ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    return result as GeminiSuspectAnalysis;

  } catch (error) {
    console.error("Error analyzing image with Gemini:", error);
    throw new Error("Failed to analyze suspect image. Please check the API key and try again.");
  }
};
