import express from "express";

import {
    fetchAbout,
    fetchEducation,
    fetchSkills,
    fetchExperience,
    fetchProjects
} from "../controllers/portfolioController.js";

const router = express.Router();

router.get("/about", fetchAbout);

router.get("/education", fetchEducation);

router.get("/skills", fetchSkills);

router.get("/experience", fetchExperience);

router.get("/projects", fetchProjects);

export default router;