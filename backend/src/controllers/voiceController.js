
import {
  transcribeAudio,
  extractFormData
} from "../services/openaiService.js";

export async function processVoice(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Audio file is required."
      });
    }

    console.log("STEP 1: Transcribing audio...");

    const transcript = await transcribeAudio(req.file);

    if (!transcript || !transcript.trim()) {
      return res.status(400).json({
        success: false,
        message: "No speech detected."
      });
    }

    console.log("STEP 1: Transcription completed.");

    console.log("STEP 2: Translating and extracting fields...");

    const formData = await extractFormData(transcript);

    console.log("STEP 2: Extraction completed.");

    return res.status(200).json({
      success: true,
      transcript,
      data: formData
    });

  } catch (error) {
    console.error("VOICE PROCESSING ERROR:", error);

    return res.status(500).json({
      success: false,
      message:
        process.env.NODE_ENV === "production"
          ? "Voice processing failed."
          : error.message
    });
  }
}
