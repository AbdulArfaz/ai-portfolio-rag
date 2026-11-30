import { askPortfolioQuestion } from "../services/chatService.js";

export const chatWithPortfolio = async (req, res) => {
  try {
    const { query } = req.body;

    // Validate user question
    if (!query || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a question.",
      });
    }

    // Get AI response
    const result = await askPortfolioQuestion(query);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("Chat controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate response.",
    });
  }
};