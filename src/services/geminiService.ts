import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getSchemeRecommendations(profile: any) {
  const prompt = `Analyze government scheme eligibility for the following user profile:
    ${JSON.stringify(profile, null, 2)}
    
    Provide recommendations for Indian Government and Karnataka State schemes.
    For each scheme, include:
    - Scheme Name
    - Category (Central/State)
    - Why eligible
    - Key benefits
    - Required documents
    - Application steps
    - Probability (High/Medium/Low)
    
    Also, if NOT eligible for major schemes (like PM-KISAN, National Scholarship), explain why.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          eligibleSchemes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                category: { type: Type.STRING },
                reason: { type: Type.STRING },
                benefits: { type: Type.ARRAY, items: { type: Type.STRING } },
                documents: { type: Type.ARRAY, items: { type: Type.STRING } },
                steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                probability: { type: Type.STRING }
              }
            }
          },
          notEligibleSchemes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                reason: { type: Type.STRING },
                fix: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text);
}

export async function chatWithAssistant(history: { role: string, parts: any[] }[], message: string) {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: "You are Yojana AI, an intelligent Government Scheme Assistant for Karnataka and India. You help users find schemes, explain eligibility, and guide applications. Be professional, helpful, and support multiple languages (English, Kannada, Hindi).",
    },
    history
  });

  const result = await chat.sendMessage({ message });
  return result.text;
}
