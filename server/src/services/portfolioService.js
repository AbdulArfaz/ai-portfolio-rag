import { readFile } from "node:fs/promises";

// Reusable function to read JSON files
const readPortfolioData = async (fileName) => {

    const filePath = new URL(
        `../data/${fileName}`,
        import.meta.url
    );

    const fileContent = await readFile(filePath, "utf-8");

    return JSON.parse(fileContent);
};


// Portfolio Data Services

export const getAbout = () => {
    return readPortfolioData("about.json");
};

export const getEducation = () => {
    return readPortfolioData("education.json");
};

export const getSkills = () => {
    return readPortfolioData("skills.json");
};

export const getExperience = () => {
    return readPortfolioData("experience.json");
};

export const getProjects = () => {
    return readPortfolioData("projects.json");
};