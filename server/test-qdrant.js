import "dotenv/config";
import qdrantClient from "./src/config/qdrant.js";

const testCollection = async () => {
  try {
    const info = await qdrantClient.getCollection("portfolio-rag");

    console.log("Collection found!");

    console.log(
      "Vector configuration:",
      info.config.params.vectors
    );

  } catch (error) {
    console.error("Error:", error.message);
  }
};

testCollection();