import { readFile } from "node:fs/promises";


const readPortfolioData = async (fileName) => {

    const filePath = new URL(
        `../data/${fileName}`,
        import.meta.url
    );

    const fileContent = await readFile(filePath, "utf-8");

    return JSON.parse(fileContent);
};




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