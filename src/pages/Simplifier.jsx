import React, { useState, useRef } from "react";
import "./Simplifier.css";
import { saveToHistory } from "./History"; // Add this import at the top

const exampleReports = [
  {
    title: "Diabetes Follow-up",
    text: `Patient presents with poorly controlled Type 2 Diabetes Mellitus. HbA1c is 9.2%. Prescribed Metformin and advised dietary modifications. No evidence of retinopathy or nephropathy.`
  },
  {
    title: "Hypertension Discharge Summary",
    text: `Patient admitted for uncontrolled hypertension. Blood pressure stabilized with Amlodipine. ECG normal. Advised regular monitoring and salt restriction.`
  },
  {
    title: "General Health Checkup",
    text: `All vital parameters within normal limits. Mild anemia detected. Advised iron supplements and follow-up in 3 months.`
  }
];

export default function Simplifier() {
  const [inputText, setInputText] = useState("");
  const [simplified, setSimplified] = useState("");
  const [summary, setSummary] = useState("");
  const [tamilSummary, setTamilSummary] = useState("");
  const [pdfName, setPdfName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeakingEn, setIsSpeakingEn] = useState(false);
  const [isSpeakingTa, setIsSpeakingTa] = useState(false);
  const recognitionRef = useRef(null);

  // Voice note to text using Web Speech API
  function handleVoiceNote() {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = "en-US";
      recognitionRef.current.interimResults = false;
      recognitionRef.current.maxAlternatives = 1;
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsRecording(false);
      };
      recognitionRef.current.onerror = (event) => {
        setIsRecording(false);
        alert("Voice recognition error: " + event.error);
      };
      recognitionRef.current.onend = () => setIsRecording(false);
    }
    setIsRecording(true);
    recognitionRef.current.start();
  }

  function stopVoiceNote() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  }

  // Call backend to simplify + summarize + translate
  async function handleSimplify() {
    setLoading(true);
    setSimplified("");
    setSummary("");
    setTamilSummary("");
    try {
      const res = await fetch("http://localhost:5000/api/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText })
      });
      const data = await res.json();
      setSimplified(data.simplified_text || "");
      setSummary(data.summary || "");
      setTamilSummary(data.tamil_summary || "");

      // Save to history in localStorage
      saveToHistory({
        inputText,
        simplified: data.simplified_text || "",
        summary: data.summary || "",
        tamilSummary: data.tamil_summary || "",
        date: new Date().toISOString()
      });
    } catch (err) {
      console.error("Backend error:", err);
      setSummary("Error: Could not connect to backend.");
    }
    setLoading(false);
  }

  // Handle PDF uploads (placeholder until integration)
  function handlePdfUpload(e) {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setPdfName(file.name);
      setInputText("PDF text extraction will be available after integration.");
      setSimplified("");
      setSummary("");
      setTamilSummary("");
    }
  }

  // Load example report text
  function handleExample(text) {
    setInputText(text);
    setSimplified("");
    setSummary("");
    setTamilSummary("");
    setPdfName("");
  }

  // Text-to-speech function with start/stop
  function readAloud(text, lang, setSpeaking) {
    if (!window.speechSynthesis) {
      alert("Text-to-speech not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel(); // Stop any ongoing speech
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    // Try to pick a matching voice for the language
    const voices = window.speechSynthesis.getVoices();
    const selectedVoice = voices.find(v => v.lang.startsWith(lang));
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  function stopAloud(setSpeaking) {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  }

  return (
    <div className="simplifier-main">
      <h1 className="simplifier-title">Medical Report Simplifier</h1>
      <p className="simplifier-subtitle">
        Paste your medical report, upload a PDF, or record a voice note. Click <b>SIMPLIFY</b> to
        convert complex terms, get a summary, and see Tamil translation.
      </p>
      <div className="simplifier-sections">
        {/* Left Section: Input */}
        <div className="simplifier-left">

          {/* Voice Note Button */}
          <div className="voice-note-area">
            <button
              className={`voice-note-btn${isRecording ? " recording" : ""}`}
              onClick={isRecording ? stopVoiceNote : handleVoiceNote}
              type="button"
            >
              {isRecording ? "Stop Recording" : "🎤 Record Voice Note"}
            </button>
          </div>

          <textarea
            className="simplifier-textarea"
            rows={8}
            placeholder="Paste your medical report text here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />

          <div className="simplifier-examples">
            <span>Example Reports:</span>
            {exampleReports.map((ex, idx) => (
              <button
                key={idx}
                className="example-btn"
                onClick={() => handleExample(ex.text)}
              >
                {ex.title}
              </button>
            ))}
          </div>

          <button
            className="simplify-btn"
            onClick={handleSimplify}
            disabled={!inputText || loading}
          >
            {loading ? "Simplifying..." : "SIMPLIFY"}
          </button>
        </div>

        {/* Right Section: Output */}
        <div className="simplifier-right">
          <div className="output-card">
            <h2>Simplified Report</h2>
            <div className="output-text">{simplified}</div>
          </div>
          <div className="output-card">
            <h2>
              Summary{" "}
              {summary && (
                <>
                  <button
                    style={{ marginLeft: 8, fontSize: "1rem" }}
                    onClick={() => readAloud(summary, "en", setIsSpeakingEn)}
                    aria-label="Read English summary aloud"
                    type="button"
                    disabled={isSpeakingEn}
                  >
                    🔊 Read Aloud
                  </button>
                  <button
                    style={{ marginLeft: 4, fontSize: "1rem" }}
                    onClick={() => stopAloud(setIsSpeakingEn)}
                    aria-label="Stop English summary speech"
                    type="button"
                    disabled={!isSpeakingEn}
                  >
                    ⏹️ Stop
                  </button>
                </>
              )}
            </h2>
            <div className="output-text">{summary}</div>
          </div>
          <div className="output-card">
            <h2>
              Tamil Translation{" "}
              {tamilSummary && (
                <>
                  <button
                    style={{ marginLeft: 8, fontSize: "1rem" }}
                    onClick={() => readAloud(tamilSummary, "ta", setIsSpeakingTa)}
                    aria-label="தமிழில் வாசிக்க"
                    type="button"
                    disabled={isSpeakingTa}
                  >
                    🔊 வாசிக்க
                  </button>
                  <button
                    style={{ marginLeft: 4, fontSize: "1rem" }}
                    onClick={() => stopAloud(setIsSpeakingTa)}
                    aria-label="Stop Tamil speech"
                    type="button"
                    disabled={!isSpeakingTa}
                  >
                    ⏹️ நிறுத்து
                  </button>
                </>
              )}
            </h2>
            <div className="output-text">{tamilSummary}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
