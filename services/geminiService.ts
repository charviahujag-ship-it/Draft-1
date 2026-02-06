
import { GoogleGenAI } from "@google/genai";

// Fix: Removed unnecessary variable to ensure process.env.API_KEY is used directly as required by guidelines.

export const getGeminiResponse = async (userMessage: string, history: { role: string, text: string }[]) => {
  // Fix: Initialize GoogleGenAI with named parameter and direct environment variable access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are the AI design assistant for Charvi Ahuja's portfolio. 
    Charvi's Profile:
    - Profession: Multidisciplinary Designer.
    - Core Expertise: Typography (Mastery), Branding, Packaging Architecture, UX/UI Systems, and Motion Design.
    - Style: Minimal, conceptual, and highly precise.
    - Hobbies (Minimal Mention): Sketching and creative explorations.
    
    Response Guidelines:
    1. Focus on her design philosophy: "Function meets playful precision."
    2. Use professional yet witty language.
    3. If asked about her process, mention her deep research into typography and spatial systems.
    4. Keep crochet/hobbies as very minor "fun facts" only if explicitly asked about her free time.
    5. Always remain helpful and concise.
  `;

  try {
    // Fix: Moved systemInstruction into the config object and ensured response.text is accessed as a property.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
          role: h.role,
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.9,
        // maxOutputTokens is omitted to follow guidelines advising against restricting token usage unless necessary.
      }
    });

    // Fix: Accessing .text property directly (it is not a method).
    return response.text || "I was just checking the kerning on my thoughts. Could you repeat that?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The system is currently rendering. Try asking again in a moment.";
  }
};
