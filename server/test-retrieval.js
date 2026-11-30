import "dotenv/config";

import { retrievePortfolioData } from "./src/services/retrievalService.js";

const testRetrieval = async () => {
  try {
    const query = "What are Abdul Arfaz's AI and RAG projects?";

    console.log("Searching for:", query);

    const results = await retrievePortfolioData(query);

    console.log("\nRetrieved Results:\n");
    console.log(JSON.stringify(results, null, 2));

  } catch (error) {
    console.error("Retrieval test failed:", error);
  }
};

testRetrieval();