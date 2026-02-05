from sentence_transformers import SentenceTransformer, util

model = SentenceTransformer("all-MiniLM-L6-v2")

def compute_match_score(resume, jd):
    emb_resume = model.encode(resume, convert_to_tensor=True)
    emb_jd = model.encode(jd, convert_to_tensor=True)
    score = util.cos_sim(emb_resume, emb_jd)
    return float(score.item())
