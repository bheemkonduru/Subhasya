import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GeneratedQuote } from '../types';

export const generateAIQuote = async (
  topic: string, 
  language: string
): Promise<GeneratedQuote> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key is missing from environment variables");

  const ai = new GoogleGenAI({ apiKey });
  
  // Define Schema for structured output
  const quoteSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      text: {
        type: Type.STRING,
        description: `The quote in the requested language (${language}).`,
      },
      translation: {
        type: Type.STRING,
        description: "English translation of the quote.",
      },
      language: {
        type: Type.STRING,
        description: "The language of the quote.",
      },
      imagePrompt: {
        type: Type.STRING,
        description: "A creative English prompt to generate a background image that matches the mood of the quote. Be descriptive, artistic, and suitable for a background.",
      }
    },
    required: ["text", "translation", "language", "imagePrompt"],
  };

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Generate a profound, inspiring, or poetic quote about "${topic}" in ${language}. Also provide an English translation and a prompt for a background image.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: quoteSchema,
      temperature: 0.7,
    },
  });

  const jsonStr = response.text || "{}";
  const data = JSON.parse(jsonStr);

  return {
    text: data.text,
    translation: data.translation,
    language: data.language,
    // We return the prompt too if we want to chain it, but for the interface we just return the text data first
    // In a real app we might chain this to an image generation call.
    // Let's actually generate the image too if we can.
    imageUrl: undefined 
  };
};

// Separate function to generate image to avoid long wait times if user just wants text
export const generateAIImage = async (prompt: string): Promise<string> => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key is missing from environment variables");
    
    const ai = new GoogleGenAI({ apiKey });
    
    // Using gemini-2.5-flash-image for generation as per guide instructions for general image tasks
    // Or we could use imagen-3.0-generate-001 if available, but 2.5-flash-image is often safer for defaults
    // The prompt says: "High-Quality Image Generation...: 'gemini-3-pro-image-preview'"
    // Let's try gemini-2.5-flash-image for speed or 3-pro for quality. Let's stick to flash-image for speed in demo.
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }]
            },
            config: {
                imageConfig: {
                    aspectRatio: "3:4", // Portrait for mobile friendly quotes
                }
            }
        });

        // Extract image
        // response.candidates[0].content.parts should contain inlineData
        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData && part.inlineData.data) {
                return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            }
        }
        return "";
    } catch (e) {
        console.error("Image gen failed", e);
        return ""; // Fallback will be handled by UI
    }
}