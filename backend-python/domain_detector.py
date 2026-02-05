def detect_domain(text):
    text = text.lower()

    mapping = {
        "it": ["developer", "react", "python", "software", "node", "javascript"],
        "medical": ["clinic", "patient", "nurse", "hospital"],
        "finance": ["account", "tally", "gst", "audit", "finance"],
        "marketing": ["brand", "sales", "campaign"],
        "hr": ["recruitment", "payroll", "interview"],
        "data_science": ["machine learning", "ml", "deep learning", "ai"],
        "mechanical": ["solidworks", "mechanical", "cad"],
        "civil": ["autocad", "construction", "site engineer"]
    }

    for domain, keywords in mapping.items():
        if any(word in text for word in keywords):
            return domain

    return "common"
