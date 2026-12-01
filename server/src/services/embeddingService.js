import { pipeline } from "@xenova/transformers";

let embeddingPipeline = null;


const getEmbeddingModel = async () => {
  if (!embeddingPipeline) {
    embeddingPipeline = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );
  }

  return embeddingPipeline;
};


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