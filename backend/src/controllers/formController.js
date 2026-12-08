
import { extractFormFields } from "../services/formService.js";

export function generateForm(req, res) {
  try {
    const { transcript } = req.body;

    if (!transcript || !transcript.trim()) {
      return res.status(400).json({
        success: false,
        message: "Transcript is required"
      });
    }

    const fields = extractFormFields(transcript);

    return res.status(200).json({
      success: true,
      transcript,
      fields
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}
