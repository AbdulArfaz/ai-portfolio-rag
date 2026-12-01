import { ingestPortfolioData } from "../services/ingestionService.js";

export const ingestPortfolio = async (req, res) => {
  try {
    await ingestPortfolioData();

    return res.status(200).json({
      success: true,
      message: "Portfolio data successfully stored in Qdrant.",
    });
  } catch (error) {
    console.error("Ingestion controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Portfolio ingestion failed.",
      error: error.message,
    });
  }
};
