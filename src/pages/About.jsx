import React from "react";
import "./About.css";
import penguin from "/assets/penguin.png"; // Place a penguin logo image in src/assets

export default function About() {
  return (
    <div className="about-container">
      <header className="about-header">
        <img src={penguin} alt="Linux Penguin" className="about-penguin" />
        <h1>About the Project</h1>
        <p className="about-motivation">
          <span role="img" aria-label="sparkles">✨</span> 
          Making Medical Reports Simple & Accessible for Everyone!
        </p>
      </header>

      <section className="about-description">
        <p>
          This project was developed as part of the <b>FOSS Festival (Free and Open Source Software Festival)</b>, a celebration of Linux and open-source technologies. The goal of the project is to demonstrate how powerful open-source NLP tools can simplify complex <b>medical reports</b> by recognizing specialized terms, mapping them to plain English, and generating concise summaries.
        </p>
        <p>
          By leveraging <b>open-source libraries and datasets</b>, this project highlights the accessibility, transparency, and collaborative spirit of the FOSS community in solving real-world challenges, especially in the healthcare domain.
        </p>
      </section>

      <section className="about-tools">
        <h2>🛠️ Tools & Technologies Used</h2>
        <div className="about-tool-list">
          <div className="about-tool-card">
            <h3>spaCy <span className="about-badge">en_core_web_sm</span></h3>
            <ul>
              <li>A popular open-source NLP library.</li>
              <li>Used for <b>Named Entity Recognition (NER)</b> in general English text.</li>
              <li>Identifies entities like names, dates, and places within medical reports.</li>
            </ul>
          </div>
          <div className="about-tool-card">
            <h3>SciSpaCy</h3>
            <ul>
              <li>spaCy extension for <b>biomedical and scientific text processing</b>.</li>
              <li>Recognizes <b>medical and clinical entities</b> in reports.</li>
            </ul>
          </div>
          <div className="about-tool-card">
            <h3>Hugging Face Transformers</h3>
            <ul>
              <li>State-of-the-art NLP pipelines and pre-trained models.</li>
              <li>
                <b>Biomedical NER</b> with <span className="about-badge">d4data/biomedical-ner-all</span>
              </li>
              <li>
                <b>Summarization</b> with <span className="about-badge">sshleifer/distilbart-cnn-12-6</span>
              </li>
            </ul>
          </div>
          <div className="about-tool-card">
            <h3>Hugging Face Datasets</h3>
            <ul>
              <li>
                <span className="about-badge">huhucheck/medical_jargon</span>
              </li>
              <li>Contains medical jargon and simplified mappings.</li>
              <li>Used for converting technical text into <b>patient-friendly language</b>.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="about-workflow">
        <h2>🔄 Workflow Summary</h2>
        <ol>
          <li>
            <b>NER with spaCy & SciSpaCy:</b> Extract entities from medical text (general + scientific terms).
          </li>
          <li>
            <b>Biomedical NER with Hugging Face:</b> Use specialized models for domain-specific entity recognition.
          </li>
          <li>
            <b>Mapping & Simplification:</b> Align recognized jargon with simpler terms using datasets.
          </li>
          <li>
            <b>Summarization:</b> Generate concise, easy-to-understand reports using Hugging Face summarization models.
          </li>
        </ol>
      </section>

      <section className="about-theme">
        <h2>
          <span role="img" aria-label="rocket">🚀</span> Why FOSS? Why Healthcare?
        </h2>
        <p>
          <b>Motivation:</b> Medical information should be <b>accessible</b> and <b>understandable</b> for everyone, regardless of background or ability. By combining open-source tools, we empower patients and caregivers to take charge of their health with clarity and confidence.
        </p>
        <p>
          <b>Open-source</b> means <span className="about-highlight">transparency</span>, <span className="about-highlight">community-driven innovation</span>, and <span className="about-highlight">freedom</span>—values at the heart of both Linux and modern healthcare technology.
        </p>
      </section>

      <footer className="about-footer">
        <p>
          <span role="img" aria-label="tada">🎉</span> 
          This demo showcases how <b>open-source tools</b> can be combined to make medical information more <b>accessible, transparent, and understandable</b> — aligning perfectly with the spirit of the FOSS Festival.
        </p>
      </footer>
    </div>
  );
}