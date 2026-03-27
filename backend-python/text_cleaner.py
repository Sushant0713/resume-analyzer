import re
import spacy

# Load small English model (disable slow components)
nlp = spacy.load("en_core_web_sm", disable=["ner", "parser"])

# Technical keywords that must NOT be removed or lemmatized aggressively
SAFE_KEYWORDS = {
    "c", "c++", "c#", "java", "python", "sql", "mysql", "mongodb", "react",
    "node", "js", "javascript", "html", "css", "aws", "azure", "gcp",
    "django", "flask", "git", "docker", "kubernetes", "ml", "ai", "nlp"
}

def clean_text(text: str) -> str:
    """Advanced text cleaner for resumes + job descriptions."""

    if not text:
        return ""

    # -------------------------------------------------
    # 1. Normalize encodings (remove weird unicode)
    # -------------------------------------------------
    text = text.encode("ascii", "ignore").decode()

    # -------------------------------------------------
    # 2. Lowercase
    # -------------------------------------------------
    text = text.lower()

    # -------------------------------------------------
    # 3. Remove URLs + emails
    # -------------------------------------------------
    text = re.sub(r"http\S+|www\.\S+", " ", text)
    text = re.sub(r"\S+@\S+", " ", text)

    # -------------------------------------------------
    # 4. Remove phone numbers
    # -------------------------------------------------
    text = re.sub(r"\b\d{10,13}\b", " ", text)

    # -------------------------------------------------
    # 5. Bullet symbols, unicode marks
    # -------------------------------------------------
    text = re.sub(r"[•●➡■□▪◆◦★✓✔✦]", " ", text)

    # -------------------------------------------------
    # 6. Keep useful technical punctuation: + / . _ -
    # -------------------------------------------------
    text = re.sub(r"[^a-z0-9+/\-._ ]+", " ", text)

    # -------------------------------------------------
    # 7. Remove repeating punctuation
    # -------------------------------------------------
    text = re.sub(r"[._]{2,}", ".", text)
    text = re.sub(r"[+]{2,}", "+", text)

    # -------------------------------------------------
    # 8. Collapse multiple spaces
    # -------------------------------------------------
    text = re.sub(r"\s+", " ", text)

    # -------------------------------------------------
    # 9. Lemmatization (preserve tech keywords)
    # -------------------------------------------------
    doc = nlp(text)
    tokens = []

    for token in doc:
        word = token.text

        # Preserve technical keywords EXACTLY
        if word in SAFE_KEYWORDS:
            tokens.append(word)
            continue

        # Remove default stopwords but keep important ones like "ML", "AI"
        if token.is_stop:
            continue

        tokens.append(token.lemma_)

    text = " ".join(tokens)

    # -------------------------------------------------
    # 10. Final cleanup
    # -------------------------------------------------
    text = re.sub(r"\s+", " ", text).strip()

    return text
