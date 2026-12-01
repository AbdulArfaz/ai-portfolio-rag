import { generateEmbedding } from "./embeddingService.js";

const COLLECTION_NAME = "portfolio-rag";

const detectCategory = (query) => {
  const question = query.toLowerCase();

  if (
    /\b(project|projects|built|build|developed|application|applications)\b/.test(
      question
    )
  ) {
    return "projects";
  }

  if (
    /\b(skill|skills|technology|technologies|tech stack|programming language)\b/.test(
      question
    )
  ) {
    return "skills";
  }

  if (
    /\b(education|degree|college|university|qualification|academic)\b/.test(
      question
    )
  ) {
    return "education";
  }

  if (/\b(experience|internship|intern|work experience)\b/.test(question)) {
    return "experience";
  }

  return null;
};

export const retrievePortfolioData = async (query) => {
  try {
    const queryVector = await generateEmbedding(query);

    const category = detectCategory(query);

    const requestBody = {
      query: queryVector,
      limit: 8,
      with_payload: true,
    };

    if (category) {
      requestBody.filter = {
        must: [
          {
            key: "category",
            match: {
              value: category,
            },
          },
        ],
      };
    }

    const response = await fetch(
      `${process.env.QDRANT_URL.replace(/\/$/, "")}/collections/${COLLECTION_NAME}/points/query`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.QDRANT_API_KEY,
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(`Qdrant API error: ${errorMessage}`);
    }

    const searchResult = await response.json();

    const context = searchResult.result.points.map((item) => ({
      text: item.payload.text,
      source: item.payload.source,
      category: item.payload.category,
      score: item.score,
    }));

    return context;
  } catch (error) {
    console.error("Portfolio retrieval failed:", error);
    throw error;
  }
};
