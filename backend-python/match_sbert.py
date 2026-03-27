from sentence_transformers import SentenceTransformer, util
import re

# Load model once
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


# -----------------------------------------------------
# Extract years of experience from text
# -----------------------------------------------------
def extract_experience(text):
    text = text.lower()

    patterns = [
        r"(\d+)\+?\s+years",
        r"(\d+)\s+yrs",
        r"experience\s+(\d+)\s+years",
        r"(\d+)\s+year experience",
    ]

    years = 0
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            years = max(years, int(match.group(1)))

    # Cap at 10 years for normalized scoring
    return min(years, 10)


# -----------------------------------------------------
# Weighted Resume Match Score
# -----------------------------------------------------
def compute_match_score(resume_text, jd_text, skills_list=None):
    if skills_list is None:
        skills_list = []

    # 1️⃣ Semantic Similarity Score
    emb_resume = model.encode(resume_text, convert_to_tensor=True)
    emb_jd = model.encode(jd_text, convert_to_tensor=True)
    similarity_score = float(util.cos_sim(emb_resume, emb_jd).item())

    # 2️⃣ Skill Score
    # More skills found = better score (up to 10 skills = full score)
    skill_count = len(skills_list)
    skill_score = min(skill_count / 10, 1)

    # 3️⃣ Experience Score
    years_resume = extract_experience(resume_text)
    exp_score = years_resume / 10  # normalized (max 10 = score 1)

    # -----------------------------------------------------
    # FINAL MATCH SCORE (Weighted)
    # -----------------------------------------------------
    final_score = (
        (similarity_score * 0.65) +  # semantic meaning
        (skill_score * 0.25) +       # skill strength
        (exp_score * 0.10)           # experience
    )

    

    return final_score
