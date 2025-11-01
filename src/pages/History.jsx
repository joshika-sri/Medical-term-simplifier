import React, { useEffect, useState } from "react";
import jsPDF from "jspdf";

const LOCAL_KEY = "simplifier_history";

// Helper to load history from localStorage
function loadHistory() {
  try {
    const data = localStorage.getItem(LOCAL_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

// Helper to save history to localStorage
export function saveToHistory(entry) {
  const history = loadHistory();
  history.unshift(entry); // Add to top
  localStorage.setItem(LOCAL_KEY, JSON.stringify(history.slice(0, 20))); // Keep last 20
}

// PDF generation (improved layout, no text overlay)
function generatePDF(entry) {
  const doc = new jsPDF({
    orientation: "p",
    unit: "mm",
    format: "a4"
  });

  let y = 15;
  doc.setFontSize(16);
  doc.text("Medical Report Simplifier - History", 10, y);
  y += 10;

  doc.setFontSize(12);

  // Helper to add a section
  function addSection(title, text) {
    doc.setFont("helvetica", "bold");
    doc.text(title, 10, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    const splitText = doc.splitTextToSize(text || "-", 190);
    doc.text(splitText, 10, y);
    y += splitText.length * 7 + 3;
  }

  addSection("Original Input:", entry.inputText);
  addSection("Simplified Text:", entry.simplified);
  addSection("English Summary:", entry.summary);
  addSection("Tamil Translation:", entry.tamilSummary);

  doc.save("simplified_report.pdf");
}

const History = () => {
  const [history, setHistory] = useState([]);
  const [viewIdx, setViewIdx] = useState(null);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>History</h1>
      <p>
        Here you can view your past converted reports, download them as PDF, or view details.
      </p>
      {history.length === 0 && (
        <div style={{ marginTop: 32, color: "#888" }}>
          No history found. Submit a report in the Simplifier page!
        </div>
      )}
      {history.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>#</th>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>Input Preview</th>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>Date</th>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry, idx) => (
                <tr key={idx}>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{idx + 1}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {entry.inputText?.slice(0, 60)}...
                  </td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>
                    {entry.date ? new Date(entry.date).toLocaleString() : "-"}
                  </td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>
                    <button onClick={() => setViewIdx(idx)} style={{ marginRight: 8 }}>
                      View
                    </button>
                    <button onClick={() => generatePDF(entry)}>
                      Download PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal for viewing details */}
      {viewIdx !== null && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 1000
          }}
          onClick={() => setViewIdx(null)}
        >
          <div
            style={{
              background: "#fff",
              padding: 24,
              borderRadius: 8,
              maxWidth: 600,
              width: "100%",
              boxShadow: "0 2px 16px rgba(0,0,0,0.2)",
              position: "relative"
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setViewIdx(null)}
              style={{
                position: "absolute", top: 8, right: 8, fontSize: 18, background: "none", border: "none", cursor: "pointer"
              }}
              aria-label="Close"
            >✖</button>
            <h2>Report Details</h2>
            <div style={{ marginBottom: 12 }}>
              <b>Date:</b> {history[viewIdx].date ? new Date(history[viewIdx].date).toLocaleString() : "-"}
            </div>
            <div style={{ marginBottom: 12 }}>
              <b>Original Input:</b>
              <div style={{ background: "#f8f8f8", padding: 8, borderRadius: 4, marginTop: 4, whiteSpace: "pre-wrap" }}>
                {history[viewIdx].inputText}
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <b>Simplified Text:</b>
              <div style={{ background: "#f8f8f8", padding: 8, borderRadius: 4, marginTop: 4, whiteSpace: "pre-wrap" }}>
                {history[viewIdx].simplified}
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <b>English Summary:</b>
              <div style={{ background: "#f8f8f8", padding: 8, borderRadius: 4, marginTop: 4, whiteSpace: "pre-wrap" }}>
                {history[viewIdx].summary}
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <b>Tamil Translation:</b>
              <div style={{ background: "#f8f8f8", padding: 8, borderRadius: 4, marginTop: 4, whiteSpace: "pre-wrap" }}>
                {history[viewIdx].tamilSummary}
              </div>
            </div>
            <button onClick={() => generatePDF(history[viewIdx])}>Download as PDF</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
