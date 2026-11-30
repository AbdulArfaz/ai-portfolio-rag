import { generateEmbedding } from "./embeddingService.js";

const COLLECTION_NAME = "portfolio-rag";

export const retrievePortfolioData = async (query) => {
  try {
    // 1. Convert user question into embedding
    const queryVector = await generateEmbedding(query);

    // 2. Search relevant information directly through Qdrant REST API
    const response = await fetch(
      `${process.env.QDRANT_URL.replace(/\/$/, "")}/collections/${COLLECTION_NAME}/points/query`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.QDRANT_API_KEY,
        },
        body: JSON.stringify({
          query: queryVector,
          limit: 8,
          with_payload: true,
        }),
      }
    );

    // 3. Handle Qdrant API errors
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(`Qdrant API error: ${errorMessage}`);
    }

    const searchResult = await response.json();

    // 4. Extract relevant text from search results
    const context = searchResult.result.points.map((item) => ({
      text: item.payload.text,
      source: item.payload.source,
      score: item.score,
    }));

    return context;
  } catch (error) {
    console.error("Portfolio retrieval failed:", error);
    throw error;
  }
};