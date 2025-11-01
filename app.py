from flask import Flask, request, jsonify
import re
import spacy
from transformers import pipeline
from flask_cors import CORS
from datasets import load_dataset
from googletrans import Translator

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

nlp = spacy.load("en_core_web_sm")
bio_ner = pipeline("token-classification", model="d4data/biomedical-ner-all", aggregation_strategy="simple", framework="pt")
summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")

ds = load_dataset("huhucheck/medical_jargon")
train_ds = ds["train"]
jargon_dict = {row["input"]: row["output"] for row in train_ds}

def canonical(s: str) -> str:
    return re.sub(r"\s+", " ", s.strip().lower())

def extract_biomedical_entities(text):
    ner_results = bio_ner(text)
    entities = []
    for r in ner_results:
        entities.append({
            "term": r["word"],
            "label": r.get("entity_group", r.get("entity", "ENTITY")),
            "start": r["start"],
            "end": r["end"],
            "score": float(r.get("score", 0.0)),
        })
    unique = {(e["term"], e["start"], e["end"]): e for e in entities}
    return list(unique.values())

# def map_to_patient_friendly(term):
    key = canonical(term)
    return TERM_TO_SIMPLE.get(key, f"Medical term: “{term}”. Ask your clinician for the exact meaning in your case.")

def simplify_text_with_dictionary(text, term_map):
    terms_sorted = sorted(term_map.keys(), key=lambda k: len(k), reverse=True)
    out = text
    for t in terms_sorted:
        simple = term_map[t]
        pattern = re.compile(rf"\b{re.escape(t)}\b", flags=re.IGNORECASE)
        out = pattern.sub(lambda m: f"{m.group(0)} ({simple})", out)
    return out

def annotate_jargon(text, jargon_dict):
    for jargon, layman in jargon_dict.items():
        pattern = re.compile(rf"\b{re.escape(jargon)}\b", re.IGNORECASE)
        text = pattern.sub(lambda m: f"{m.group(0)} ({layman})", text)
    return text

@app.route("/api/simplify", methods=["POST"])
def simplify():
    data = request.json
    text = data.get("text", "")
    # Use Hugging Face dataset for jargon annotation
    simplified_inline = annotate_jargon(text, jargon_dict)
    # Summarize
    summary = summarizer(simplified_inline, do_sample=False, max_length=220, min_length=60)[0]["summary_text"]
    # Tamil translation using googletrans
    translator = Translator()
    tamil = translator.translate(summary, dest="ta").text
    return jsonify({
        "simplified_text": simplified_inline,
        "summary": summary,
        "tamil_summary": tamil
    })

# Add to your Flask app
@app.route("/")
def home():
    return "API is running."

if __name__ == "__main__":
    app.run(debug=True)

