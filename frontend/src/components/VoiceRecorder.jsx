
import { useRef, useState } from "react";
import { Mic, Square, LoaderCircle } from "lucide-react";
import { processVoice } from "../services/voiceService";

function VoiceRecorder({ onDataReceived }) {
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startRecording() {
    try {
      setError("");

      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: true
        });

      const recorder = new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach(track => track.stop());

        const audioBlob = new Blob(chunksRef.current, {
          type: recorder.mimeType
        });

        if (audioBlob.size === 0) {
          setError("No audio was recorded.");
          setLoading(false);
          return;
        }

        const extension = recorder.mimeType.includes("mp4")
          ? "mp4"
          : "webm";

        const audioFile = new File(
          [audioBlob],
          `recording.${extension}`,
          { type: recorder.mimeType }
        );

        try {
          setLoading(true);

          const result = await processVoice(audioFile);

          onDataReceived(result);
        } catch (err) {
          setError(
            err.response?.data?.message ||
            "Unable to process your voice."
          );
        } finally {
          setLoading(false);
        }
      };

      recorder.start();
      setRecording(true);

    } catch (err) {
      setError("Please allow microphone access.");
    }
  }

  function stopRecording() {
    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state === "recording") {
      recorder.stop();
      setRecording(false);
      setLoading(true);
    }
  }

  function handleClick() {
    if (recording) {
      stopRecording();
    } else if (!loading) {
      startRecording();
    }
  }

  return (
    <div className="voice-recorder">
      <button
        className={`mic-button ${recording ? "recording" : ""}`}
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? (
          <LoaderCircle className="spin" />
        ) : recording ? (
          <Square />
        ) : (
          <Mic />
        )}

        {loading
          ? "Processing..."
          : recording
          ? "Stop recording"
          : "Start speaking"}
      </button>

      {recording && (
        <p className="status">
          Listening... Speak your information.
        </p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}
    </div>
  );
}

export default VoiceRecorder;
