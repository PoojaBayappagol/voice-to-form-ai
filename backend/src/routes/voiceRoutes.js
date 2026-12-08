
import express from "express";
import multer from "multer";
import { processVoice } from "../controllers/voiceController.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 20 * 1024 * 1024
  }
});

router.post(
  "/process",
  upload.single("audio"),
  processVoice
);

export default router;
