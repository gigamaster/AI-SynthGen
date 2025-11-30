import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GenerationConfig, DatasetEntry, OutputFormat } from "../types";

const apiKey = process.env.API_KEY;

// We strictly enforce the output schema based on the requested format
const getResponseSchema = (format: OutputFormat): Schema => {
  const baseProperties: Record<string, Schema> = {
    category: { type: Type.STRING, description: "The specific topic of this entry" },
    output: { type: Type.STRING, description: "The desired model response or answer" },
  };

  if (format === OutputFormat.INSTRUCTION) {
    baseProperties.instruction = { type: Type.STRING, description: "The instruction or prompt" };
    baseProperties.input = { type: Type.STRING, description: "Optional context or input data (can be empty)" };
  } else if (format === OutputFormat.QA) {
    baseProperties.question = { type: Type.STRING, description: "The question being asked" };
  } else if (format === OutputFormat.SUMMARIZATION) {
    baseProperties.text = { type: Type.STRING, description: "The full text to be summarized" };
    baseProperties.summary = { type: Type.STRING, description: "The generated summary (mapped to output)" };
  }

  return {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: baseProperties,
      required: Object.keys(baseProperties),
    },
  };
};

export const generateSyntheticData = async (config: GenerationConfig): Promise<DatasetEntry[]> => {
  if (!apiKey) {
    throw new Error("API Key is missing from environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const topicList = config.topics.length > 0 ? config.topics.join(", ") : "General Knowledge";
  
  const prompt = `
    Generate a high-quality synthetic dataset for training LLMs.
    
    Parameters:
    - Language: ${config.language}
    - Topics: ${topicList}
    - Count: ${config.rowCount} rows
    - Format: ${config.format}
    
    Ensure diversity in the examples. The content must be accurate, safe, and strictly adhere to the requested language.
    For 'category', use specific sub-domains related to the requested topics.
  `;

  try {
    const response = await ai.models.generateContent({
      model: config.model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: getResponseSchema(config.format),
        temperature: 0.7, // Slightly creative but grounded
        // We use a high output limit because datasets can be verbose
        maxOutputTokens: 8192, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No data returned from model.");
    }

    const data = JSON.parse(text) as DatasetEntry[];
    return data;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};
