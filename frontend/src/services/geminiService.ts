import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client with Vite env var
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY || '' });

export const analyzeCostData = async (
  csvData: string,
  context: string
): Promise<any> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        totalCost: { type: Type.NUMBER, description: "Total credits or cost calculated from the data" },
        projectedCost: { type: Type.NUMBER, description: "Projected cost for next month" },
        inefficiencyScore: { type: Type.NUMBER, description: "A score from 0-100 indicating waste" },
        topDrivers: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              cost: { type: Type.NUMBER },
              percentage: { type: Type.NUMBER }
            }
          }
        },
        dailyCosts: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING },
              credits: { type: Type.NUMBER },
              cost: { type: Type.NUMBER }
            }
          }
        },
        recommendations: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              category: { type: Type.STRING, enum: ['WAREHOUSE', 'QUERY', 'STORAGE', 'CLUSTERING'] },
              severity: { type: Type.STRING, enum: ['HIGH', 'MEDIUM', 'LOW'] },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              potentialSavings: { type: Type.STRING }
            }
          }
        }
      }
    };

    const prompt = `
      You are an expert Snowflake Cost Optimization Engineer.
      Analyze the following Snowflake usage data (CSV format) and provided context.
      
      Context: ${context}
      
      Data Sample (first 50 rows):
      ${csvData.substring(0, 10000)}
      
      Task:
      1. Identify cost anomalies.
      2. Detect warehouse under-utilization or clustering issues.
      3. Recommend specific optimizations.
      4. Forecast next month's spend.
      
      Return the result in strict JSON format matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("No response from Gemini");

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
