import {
    getAbout,
    getEducation,
    getSkills,
    getExperience,
    getProjects
} from "../services/portfolioService.js";


export const fetchAbout = async (req, res) => {

    try {
        const about = await getAbout();

        res.status(200).json({
            success: true,
            data: about
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch about information"
        });
    }
};


export const fetchEducation = async (req, res) => {

    try {
        const education = await getEducation();

        res.status(200).json({
            success: true,
            data: education
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch education"
        });
    }
};


export const fetchSkills = async (req, res) => {

    try {
        const skills = await getSkills();

        res.status(200).json({
            success: true,
            data: skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch skills"
        });
    }
};


export const fetchExperience = async (req, res) => {

    try {
        const experience = await getExperience();

        res.status(200).json({
            success: true,
            data: experience
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch experience"
        });
    }
};


export const fetchProjects = async (req, res) => {

    try {
        const projects = await getProjects();

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch projects"
        });
    }
};