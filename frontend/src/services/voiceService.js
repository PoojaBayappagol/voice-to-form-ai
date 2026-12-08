
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function processVoice(audioFile) {
  const formData = new FormData();

  formData.append("audio", audioFile);

  const response = await axios.post(
    `${API_URL}/voice/process`,
    formData
  );

  return response.data;
}
