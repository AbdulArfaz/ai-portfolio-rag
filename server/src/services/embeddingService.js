import { pipeline } from "@xenova/transformers";

let embeddingPipeline = null;

// Load the embedding model only once
const getEmbeddingModel = async () => {
  if (!embeddingPipeline) {
    embeddingPipeline = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );
  }

  return embeddingPipeline;
};

// Generate embedding for a text
export const generateEmbedding = async (text) => {
  try {
    const model = await getEmbeddingModel();

    const output = await model(text, {
      pooling: "mean",
      normalize: true,
    });

    return Array.from(output.data);
  } catch (error) {
    console.error("Embedding generation failed:", error);
    throw error;
  }
};