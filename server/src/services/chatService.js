import { retrievePortfolioData } from "./retrievalService.js";
import { generateAIResponse } from "./geminiService.js";

export const askPortfolioQuestion = async (query) => {
  try {
    // 1. Retrieve relevant portfolio information
    const context = await retrievePortfolioData(query);

    // 2. Check whether relevant information exists
    if (!context || context.length === 0) {
      return {
        answer:
          "Sorry, I couldn't find relevant information in Abdul Arfaz's portfolio.",
        sources: [],
      };
    }

    // 3. Generate answer using retrieved context
    const answer = await generateAIResponse(query, context);

    // 4. Return answer and sources
    return {
      answer,
      sources: [...new Set(context.map((item) => item.source))],
    };
  } catch (error) {
    console.error("Chat service failed:", error);
    throw error;
  }
};