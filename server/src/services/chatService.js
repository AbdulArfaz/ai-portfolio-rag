import { retrievePortfolioData } from "./retrievalService.js";
import { generateAIResponse } from "./geminiService.js";

export const askPortfolioQuestion = async (query) => {
  try {

    const context = await retrievePortfolioData(query);


    if (!context || context.length === 0) {
      return {
        answer:
          "Sorry, I couldn't find relevant information in Abdul Arfaz's portfolio.",
        sources: [],
      };
    }

    const answer = await generateAIResponse(query, context);

    return {
      answer,
      sources: [...new Set(context.map((item) => item.source))],
    };
  } catch (error) {
    console.error("Chat service failed:", error);
    throw error;
  }
};