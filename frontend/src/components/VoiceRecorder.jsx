
import { useState, useRef } from "react";
import { generateForm } from "../services/voiceService";

function VoiceRecorder({ onDataReceived }) {
  const [recording, setRecording] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");

  const recognitionRef = useRef(null);

  const startRecording = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language;
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setRecording(true);
      setError("");
      setTranscript("");
    };

    recognition.onresult = (event) => {
      let text = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        if (event.results[i].isFinal) {
          text += event.results[i][0].transcript + " ";
        }
      }

      if (text) {
        setTranscript((previous) => previous + text);
      }
    };

    recognition.onerror = (event) => {
      setError("Speech recognition error: " + event.error);
      setRecording(false);
    };

    recognition.onend = () => {
      setRecording(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
  };

  const processTranscript = async () => {
  if (!transcript.trim()) {
    setError("Please record your voice first.");
    return;
  }

  try {
    setError("");

    const result = await generateForm(transcript);

    onDataReceived({
      transcript: result.transcript,
      data: {
        language,
        translatedText: "",
        fields: result.fields
      }
    });

  } catch (error) {
    setError(
      error.response?.data?.message ||
      "Unable to generate form. Please try again."
    );
  }
};

  return (
    <div className="voice-recorder">

      <label>Select Language</label>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        disabled={recording}
      >
        <option value="en-IN">English</option>
        <option value="hi-IN">Hindi</option>
        <option value="kn-IN">Kannada</option>
      </select>

      <div>
        {!recording ? (
          <button onClick={startRecording}>
            Start Recording
          </button>
        ) : (
          <button onClick={stopRecording}>
            Stop Recording
          </button>
        )}
      </div>

      {recording && <p>Listening...</p>}

      {error && <p>{error}</p>}

      {transcript && (
        <div>
          <h3>Recognized Speech</h3>
          <p>{transcript}</p>

          <button onClick={processTranscript}>
            Process Voice
          </button>
        </div>
      )}

    </div>
  );
}

export default VoiceRecorder;
