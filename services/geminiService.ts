import { GoogleGenAI, Type } from "@google/genai";
import { CategorizedEntities } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    symptoms: {
      type: Type.ARRAY,
      description: "A list of all patient-reported signs and symptoms mentioned in the conversation.",
      items: {
        type: Type.STRING,
      },
    },
    diagnoses: {
      type: Type.ARRAY,
      description: "A list of all diagnoses, differential diagnoses, or conditions discussed.",
      items: {
        type: Type.STRING,
      },
    },
    medications: {
      type: Type.ARRAY,
      description: "A list of all medications mentioned, including prescriptions and over-the-counter drugs.",
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ["symptoms", "diagnoses", "medications"],
};

export const extractMedicalEntities = async (transcription: string): Promise<CategorizedEntities> => {
  if (!transcription.trim()) {
    return { symptoms: [], diagnoses: [], medications: [] };
  }

  const systemInstruction = `You are an expert AI clinical scribe. Your task is to analyze the following transcription of a doctor-patient conversation.
  Extract all relevant medical entities and categorize them into three distinct groups: 'symptoms', 'diagnoses', and 'medications'.
  - Symptoms are subjective experiences reported by the patient (e.g., 'headache', 'fatigue', 'chest pain').
  - Diagnoses are medical conditions identified by the clinician (e.g., 'hypertension', 'type 2 diabetes', 'acute bronchitis').
  - Medications are drugs or treatments prescribed or discussed (e.g., 'Lisinopril 10mg', 'Metformin', 'Ibuprofen').
  Return the result as a JSON object that strictly adheres to the provided schema. Do not include any entities that do not fit these categories. If a category is empty, return an empty array for it.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: transcription,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Validate the parsed JSON against the expected structure
    const isValid = 
      'symptoms' in parsedJson && Array.isArray(parsedJson.symptoms) &&
      'diagnoses' in parsedJson && Array.isArray(parsedJson.diagnoses) &&
      'medications' in parsedJson && Array.isArray(parsedJson.medications);

    if (!isValid) {
      throw new Error("Invalid JSON structure received from API.");
    }

    return parsedJson as CategorizedEntities;
  } catch (error) {
    console.error("Error processing transcription with Gemini API:", error);
    throw new Error("Failed to extract medical entities. Please check the console for details.");
  }
};
