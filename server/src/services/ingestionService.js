import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";

import qdrantClient from "../config/qdrant.js";
import { generateEmbedding } from "./embeddingService.js";

const COLLECTION_NAME = "portfolio-rag";

const DATA_FILES = [
  "about.json",
  "education.json",
  "skills.json",
  "experience.json",
];

export const ingestPortfolioData = async () => {
  try {
    const points = [];

    // 1. Ingest normal portfolio data
    for (const file of DATA_FILES) {
      const filePath = new URL(`../data/${file}`, import.meta.url);

      const rawData = await readFile(filePath, "utf-8");
      const jsonData = JSON.parse(rawData);

      const text = JSON.stringify(jsonData, null, 2);
      const vector = await generateEmbedding(text);
      console.log("Embedding preview:", vector.slice(0, 10));
      console.log("Embedding length:", vector.length);
      points.push({
        id: randomUUID(),
        vector,
        payload: {
          text,
          source: file,
          category: file.replace(".json", ""),
        },
      });
    }

    // 2. Ingest each project separately
    const projectsPath = new URL(
      "../data/projects.json",
      import.meta.url
    );

    const rawProjects = await readFile(projectsPath, "utf-8");
    const projects = JSON.parse(rawProjects);

    for (const project of projects) {
     const text = `
Project Name: ${project.name}
Category: ${project.category}
Description: ${project.description}
Technologies: ${project.technologies.join(", ")}
Features: ${project.features.join(", ")}
Live Demo: ${project.liveUrl || "Not available"}
`;

      const vector = await generateEmbedding(text);

      points.push({
        id: randomUUID(),
        vector,
        payload: {
          text,
          source: "projects.json",
          category: "projects",
          projectId: project.id,
          projectName: project.name,
        },
      });
    }

   await qdrantClient.createPayloadIndex(COLLECTION_NAME, {
  field_name: "source",
  field_schema: "keyword",
  wait: true,
});

await qdrantClient.createPayloadIndex(COLLECTION_NAME, {
  field_name: "category",
  field_schema: "keyword",
  wait: true,
});

    // 3. Delete previous portfolio data
    await qdrantClient.delete(COLLECTION_NAME, {
      filter: {
        must: [
          {
            key: "source",
            match: {
              any: [
                "about.json",
                "education.json",
                "skills.json",
                "experience.json",
                "projects.json",
              ],
            },
          },
        ],
      },
      wait: true,
    });

    // 4. Insert updated documents
    await qdrantClient.upsert(COLLECTION_NAME, {
      wait: true,
      points,
    });

    console.log(`${points.length} portfolio documents stored.`);
    console.log("Portfolio ingestion completed!");

  } catch (error) {
    console.error("Portfolio ingestion failed:", error);
    throw error;
  }
};