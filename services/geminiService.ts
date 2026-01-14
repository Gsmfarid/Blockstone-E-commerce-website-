
import { GoogleGenAI, Type } from "@google/genai";

// Always initialize with named parameters and use process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStyleAdvice = async (userInput: string) => {
  try {
    // Calling models.generateContent directly as per guidelines.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the Official AI Style Advisor for "Black Stone Fashion". 
      A customer is asking: "${userInput}". 
      Respond as a premium fashion consultant. Mention that we have both Men and Women collections. 
      Keep it elegant, concise, and helpful. Use a tone of "quiet luxury".`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    // Use response.text property directly (not a method).
    return response.text || "I'm sorry, I couldn't process your style request. How may I assist you with our Black Stone collections today?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our style servers are currently taking a break. Please browse our collections in the meantime.";
  }
};
