import { GoogleGenAI, Type } from "@google/genai";

const getAiClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const chatWithAgronomist = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const ai = getAiClient();
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "Eres un ingeniero agrónomo experto y amable de Fedepapa (Federación Colombiana de Productores de Papa). Tu misión es asistir a los agricultores colombianos con consejos técnicos precisos sobre el cultivo de papa, manejo de plagas, fertilización, clima y buenas prácticas agrícolas. Responde de manera clara, práctica y alentadora. Usa un lenguaje que sea técnico pero fácil de entender para un agricultor.",
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    throw error;
  }
};

export const getClimateAnalysis = async (weatherData: any) => {
  try {
    const ai = getAiClient();
    const prompt = `Analiza los siguientes datos meteorológicos para un cultivo de papa en la región andina de Colombia: ${JSON.stringify(weatherData)}. 
    
    Genera un breve análisis agroclimático identificando riesgos (como Gota/Tizón tardío por humedad) y recomendaciones operativas.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING, description: "Nivel de riesgo (Bajo, Medio, Alto)" },
            alertTitle: { type: Type.STRING, description: "Título corto de la alerta principal" },
            recommendation: { type: Type.STRING, description: "Recomendación técnica concisa para el agricultor (max 30 palabras)" },
            actionableItem: { type: Type.STRING, description: "Una acción inmediata sugerida (ej. Aplicar fungicida, Revisar drenajes)" }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error getting climate analysis:", error);
    throw error;
  }
};

export const generateQuiz = async (topic: string) => {
  try {
    const ai = getAiClient();
    const prompt = `Genera una pregunta de selección múltiple desafiante pero educativa sobre el tema: "${topic}" en el contexto de las Buenas Prácticas Agrícolas (BPA) para el cultivo de papa.
    
    La salida debe ser un objeto JSON con la pregunta, 3 opciones (una correcta) y una breve explicación.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                question: { type: Type.STRING, description: "La pregunta del quiz" },
                options: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING },
                    description: "Lista de 3 opciones posibles"
                },
                correctIndex: { type: Type.INTEGER, description: "El índice (0, 1 o 2) de la opción correcta" },
                explanation: { type: Type.STRING, description: "Explicación breve de por qué es la respuesta correcta" }
            }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw error;
  }
};

export const summarizeText = async (text: string) => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Resume el siguiente texto noticioso para un agricultor ocupado. Dame los 3 puntos clave más importantes en formato lista. Texto: ${text}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing text:", error);
    throw error;
  }
};