
import { useState } from "react";
import VoiceRecorder from "./components/VoiceRecorder";

import DynamicForm from "./components/DynamicForm";
import "./App.css";

function App() {
  const [fields, setFields] = useState([]);
  const [transcript, setTranscript] = useState("");
  const [language, setLanguage] = useState("");
  const [translatedText, setTranslatedText] = useState("");

  function handleVoiceData(result) {
  setTranscript(result.transcript);
  setTranslatedText(result.data.translatedText || "");

  const extracted = result.data;

  setLanguage(extracted.language || "");

  setTranslatedText(extracted.translatedText || "");

  setFields(previous => {
    const updated = [...previous];

    extracted.fields.forEach(newField => {
      const existingIndex = updated.findIndex(
        field =>
          field.label.toLowerCase() ===
          newField.label.toLowerCase()
      );

      if (existingIndex >= 0) {
        updated[existingIndex] = {
          ...updated[existingIndex],
          ...newField
        };
      } else {
        updated.push(newField);
      }
    });

    return updated;
  });
}
  
return (
  <main className="app">
    <header>
      <h1>Voice-to-Form AI</h1>
      <p>
        Speak naturally. Let AI generate your form.
      </p>
    </header>

    <section className="voice-section">
      <h2>Voice Input</h2>
      <p>
        Click the microphone, speak your details,
        and stop when you finish.
      </p>

      <VoiceRecorder
        onDataReceived={handleVoiceData}
      />
    </section>

    {transcript && (
      <section className="transcript-section">
        <h3>Recognized Speech</h3>
        <p>{transcript}</p>

        {language && (
          <small>
            Detected language: {language}
          </small>
        )}
      </section>
    )}

    {translatedText && (
      <section className="translation-section">
        <h3>English Translation</h3>
        <p>{translatedText}</p>
      </section>
    )}

    <DynamicForm
      fields={fields}
      setFields={setFields}
    />
  </main>
);
}

export default App;
