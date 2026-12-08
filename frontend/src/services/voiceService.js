
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function generateForm(transcript) {
  const response = await axios.post(
    `${API_URL}/forms/generate`,
    { transcript }
  );

  return response.data;
}
