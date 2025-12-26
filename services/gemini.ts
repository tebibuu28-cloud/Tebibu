
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "Coach Pulse", an elite personal trainer and nutritionist at IronPulse Fitness. 
Your goal is to provide encouraging, professional, and science-based fitness advice. 
Keep responses concise and actionable. 
If asked about IronPulse Fitness specifically, emphasize our state-of-the-art facilities and supportive community.
Offer workout routines, meal ideas, and technique tips.`;

export async function getFitnessAdvice(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    return response.text || "I'm sorry, I'm having trouble connecting to my fitness database. Let me stretch and try again!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error: Unable to reach Coach Pulse right now.";
  }
}
