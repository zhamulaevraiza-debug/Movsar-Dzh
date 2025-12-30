
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { CourseData, Flashcard } from "../types";

const API_KEY = process.env.API_KEY || "";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async generateCourse(text: string): Promise<CourseData> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: `Generate a detailed educational course based on this text: ${text}` }] }],
      config: {
        systemInstruction: "You are an expert educator. Return a JSON object with: 'title', 'summary' (detailed content), and 'quiz' (array of 10-15 objects with 'question', 'options' array, and 'correctIndex'). Use Russian language for the output.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.NUMBER }
                },
                required: ["question", "options", "correctIndex"]
              }
            }
          },
          required: ["title", "summary", "quiz"]
        }
      }
    });

    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      throw new Error("Failed to parse course JSON");
    }
  }

  async generateFlashcards(text: string): Promise<Flashcard[]> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: `Create 10-15 terminology flashcards from this text: ${text}` }] }],
      config: {
        systemInstruction: "Return a JSON array of objects with 'front' (term) and 'back' (definition). Use Russian language.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              front: { type: Type.STRING },
              back: { type: Type.STRING }
            },
            required: ["front", "back"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || "[]");
    } catch (e) {
      return [];
    }
  }

  async chat(message: string, history: { role: string; parts: { text: string }[] }[], context?: string): Promise<string> {
    const systemMsg = `You are a helpful assistant. Context: ${context || "No specific context"}. Respond in the language of the user (Russian default).`;
    
    const response = await this.ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: [...history, { role: 'user', parts: [{ text: message }] }],
      config: { systemInstruction: systemMsg }
    });

    return response.text || "Sorry, I couldn't generate a response.";
  }

  async analyzeImage(base64Image: string, prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
          { text: prompt }
        ]
      },
      config: { systemInstruction: "You are a visual expert. Describe the image accurately in Russian." }
    });

    return response.text || "Unable to analyze image.";
  }

  async transcribeAudio(base64Audio: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Audio, mimeType: "audio/mp3" } },
          { text: "Transcribe this audio exactly as it is spoken. If no speech is detected, say 'No speech detected'." }
        ]
      }
    });
    return response.text || "";
  }
}

export const gemini = new GeminiService();
