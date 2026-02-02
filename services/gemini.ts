import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ChapterContent } from "../types";

const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      chapterTitle: { type: Type.STRING },
      mcqs: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 4 options"
            },
            correctIndex: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
            correctExplanation: { type: Type.STRING, description: "Short explanation for why this is correct" },
            comprehensiveExplanation: { type: Type.STRING, description: "Detailed explanation analyzing why the chosen option is correct and why others are incorrect." }
          },
          required: ["question", "options", "correctIndex", "correctExplanation", "comprehensiveExplanation"]
        }
      },
      shortQuestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            answer: { type: Type.STRING, description: "Simple, easy-to-read, exam-oriented answer." }
          },
          required: ["question", "answer"]
        }
      },
      longQuestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            answer: { type: Type.STRING, description: "Markdown formatted structured answer with headings and bullet points." }
          },
          required: ["question", "answer"]
        }
      }
    },
    required: ["chapterTitle", "mcqs", "shortQuestions", "longQuestions"]
  }
};

export const generateStudyMaterial = async (file: File): Promise<ChapterContent[]> => {
  if (!API_KEY) {
    throw new Error("API Key is missing.");
  }

  const base64Data = await fileToGenerativePart(file);

  try {
    const model = "gemini-3-flash-preview"; 
    
    const prompt = `
      You are an expert academic assistant for the subject Theory of Automata (CS402).
      Analyze the provided course handout file.
      
      Extract and organize the content into chapters. For each chapter, generate:
      
      1. MCQs: Create 4-option multiple choice questions. 
         - 'correctExplanation': A cheerful, short confirmation and reason.
         - 'comprehensiveExplanation': A detailed breakdown explaining the correct answer and why other distractors are wrong (for corrective feedback).
      
      2. Short Questions: 
         - Provide student-friendly, simple, exam-oriented answers.
         - Avoid heavy jargon. Use bullet points if helpful.
      
      3. Long Questions:
         - Provide structured, high-scoring answers (headings, sub-points).
         - Use Markdown formatting for the answer string (e.g., ## Headings, **bold**, - lists).
      
      Ensure the output is a valid JSON array matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          { inlineData: { mimeType: file.type, data: base64Data } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are a helpful, encouraging, and precise computer science tutor specializing in Automata Theory."
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No content generated.");
    }

    // Parse the JSON response
    const data = JSON.parse(text) as ChapterContent[];
    return data;

  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
};

async function fileToGenerativePart(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // Remove the Data-URI prefix (e.g. "data:application/pdf;base64,")
        const base64String = reader.result.split(',')[1];
        resolve(base64String);
      } else {
        reject(new Error("Failed to read file"));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
