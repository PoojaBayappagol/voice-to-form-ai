
import {
  transcribeAudio,
  extractFormData
} from "../services/openaiService.js";

export async function processVoice(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Audio file is required"
      });
    }

    // 1. Convert audio into text
    const transcript = await transcribeAudio(req.file);

    if (!transcript || !transcript.trim()) {
      return res.status(400).json({
        success: false,
        message: "No speech detected"
      });
    }

    // 2. Extract dynamic fields
    const formData = await extractFormData(transcript);

    return res.status(200).json({
      success: true,
      transcript,
      data: formData
    });

  } catch (error) {
    console.error("Voice processing error:", error);

    return res.status(500).json({
      success: false,
      message: "Voice processing failed"
    });
  }
}
