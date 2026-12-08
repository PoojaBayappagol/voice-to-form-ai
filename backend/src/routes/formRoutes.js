
import express from "express";
import { generateForm } from "../controllers/formController.js";

const router = express.Router();

router.post("/generate", generateForm);

export default router;
