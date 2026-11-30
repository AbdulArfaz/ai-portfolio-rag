import ai from "../config/gemini.js";

export const generateAIResponse = async (query, context) => {
  try {
    const portfolioContext = context
      .map((item) => item.text)
      .join("\n\n");

    const prompt = `
You are the AI assistant for Abdul Arfaz's developer portfolio.

Answer the visitor's question using ONLY the portfolio information provided below.

Instructions:
- Give clear, friendly and professional answers.
- Do not invent personal details, skills, projects or experience.
- If the answer is not available in the context, politely say you don't have that information.
- Keep answers relevant and concise.
- When the visitor asks about projects, mention all relevant projects available in the provided context.
- Use bullet points when listing multiple projects.
- Do not focus on only one project if multiple relevant projects are available.

Portfolio Information:
${portfolioContext}

Visitor Question:
${query}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return response.text;

  } catch (error) {
    console.error("Gemini response generation failed:", error);
    throw error;
  }
};