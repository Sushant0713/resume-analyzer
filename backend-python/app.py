from flask import Flask, request, jsonify
from flask_cors import CORS

# Local imports
from pdf_reader import read_pdf_from_base64
from text_cleaner import clean_text
from extractor import extract_skills
from match_sbert import compute_match_score
from domain_detector import detect_domain

from sentence_transformers import SentenceTransformer, util

# ------------------------------
# Flask App Setup
# ------------------------------
app = Flask(__name__)
CORS(app)

@app.get("/")
def home():
    return "Python backend running successfully 🚀"


# ------------------------------
# Load SBERT Model Once
# ------------------------------
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


# ------------------------------
# Helper: Highlight Sentences
# ------------------------------
def highlight_sentences(resume_text, jd_text, threshold=0.45):
    resume_sentences = [s.strip() for s in resume_text.split(".") if len(s.strip()) > 5]
    jd_sentences = [s.strip() for s in jd_text.split(".") if len(s.strip()) > 5]

    if not resume_sentences or not jd_sentences:
        return []

    emb_resume = model.encode(resume_sentences, convert_to_tensor=True)
    emb_jd = model.encode(jd_sentences, convert_to_tensor=True)

    highlighted = []

    for i, res_emb in enumerate(emb_resume):
        best_score = 0

        for jd_emb in emb_jd:
            score = util.cos_sim(res_emb, jd_emb).item()
            best_score = max(best_score, score)

        if best_score >= threshold:
            highlighted.append({
                "sentence": resume_sentences[i],
                "score": round(float(best_score), 3)
            })

    return highlighted


# ------------------------------
# 🔹 Route 1: Extract Text From PDF
# ------------------------------
@app.post("/extract")
def extract_text():
    data = request.get_json()

    if not data or "file" not in data:
        return jsonify({"error": "Invalid JSON. Expected key 'file'"}), 400

    b64 = data["file"]

    if not b64 or b64.strip() == "":
        return jsonify({"error": "Base64 'file' string is empty"}), 400

    try:
        text = read_pdf_from_base64(b64)
    except Exception as e:
        return jsonify({"error": "Failed to decode PDF", "details": str(e)}), 400

    cleaned = clean_text(text)

    return jsonify({"resumeText": cleaned}), 200


# ------------------------------
# 🔹 Route 2: Detect Domain
# ------------------------------
@app.post("/domain")
def domain_route():
    data = request.get_json()

    if not data or "text" not in data:
        return jsonify({"error": "Send JSON with key 'text'"}), 400

    domain = detect_domain(data["text"])
    return jsonify({"domain": domain})


# ------------------------------
# 🔹 Route 3: Match Resume with Job Description
# ------------------------------
@app.post("/match")
def match_route():
    data = request.get_json()

    required_keys = ["resumeText", "jobDescription", "domain"]

    if not data or not all(key in data for key in required_keys):
        return jsonify({"error": "JSON must include resumeText, jobDescription, domain"}), 400

    resume = data["resumeText"]
    jd = data["jobDescription"]
    domain = data["domain"]

    # STEP 1: Extract skills
    skills = extract_skills(resume, domain)

    # STEP 2: Compute score (skills + similarity + experience)
    score = compute_match_score(resume, jd, skills)

    # STEP 3: highlight matches
    highlights = highlight_sentences(resume, jd)

    return jsonify({
        "score": round(score, 3),
        "skills": skills,
        "highlights": highlights,
        "highlightCount": len(highlights)
    })


# ------------------------------
# Run App
# ------------------------------
if __name__ == "__main__":
    app.run(port=8000, debug=True)
