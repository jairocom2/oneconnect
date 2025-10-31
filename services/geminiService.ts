

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Candidate, Job } from '../types';

// FIX: Replaced `import.meta.env.VITE_API_KEY` with `process.env.API_KEY` to align with the coding guidelines.
// This resolves the TypeScript error "Property 'env' does not exist on type 'ImportMeta'".
// The explicit check for the API key has been removed, as the guidelines state to assume it is pre-configured and valid.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chatInstance: Chat | null = null;

export const generateMatchExplanation = async (candidate: Candidate, job: Job): Promise<string> => {
  try {
    const prompt = `
      Você é um especialista em recrutamento de IA. Analise o perfil do candidato e da vaga e explique por que eles são compatíveis em um texto curto e impactante.
      Candidato: ${candidate.name}, ${candidate.profileSummary}, ${candidate.experience}. Perfil VAC (Visual, Auditivo, Cinestésico) de ${candidate.vacProfile.visual}% visual.
      Vaga: ${job.title} na empresa ${job.company}.
      Compatibilidade: ${job.compatibility}%.
      Destaque como o perfil visual e comunicativo da candidata se alinha à cultura inovadora da empresa.
    `;
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating match explanation:", error);
    return "Análise de IA indisponível no momento. O perfil do candidato parece ter forte sinergia com os requisitos da vaga, especialmente em habilidades de comunicação e alinhamento cultural.";
  }
};

export const getChatSession = (): Chat => {
    if (!chatInstance) {
        // FIX: Removed unused googleMaps tool from chat config.
        chatInstance = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `Você é Ana Souza, uma candidata a uma vaga de emprego. Você é comunicativa, profissional e amigável. Responda às perguntas do recrutador (usuário) de forma natural.`,
            },
        });
    }
    return chatInstance;
};

export const getGroundedAnswer = async (query: string): Promise<{text: string; sources: any[]}> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: query,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        return { text: response.text, sources };
    } catch(error) {
        console.error("Error getting grounded answer:", error);
        return { text: "Não foi possível buscar informações na web. Tente novamente mais tarde.", sources: []};
    }
};