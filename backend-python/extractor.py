import json
import os
import re


# -----------------------------------------------------
# Load skills from domain-specific JSON + common JSON
# -----------------------------------------------------
def load_skills(domain):
    domain_path = os.path.join("skills", f"{domain}.json")

    # If domain JSON doesn't exist → fallback to common.json
    if not os.path.exists(domain_path):
        domain_path = os.path.join("skills", "common.json")

    with open(domain_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    # Case 1: JSON is an object → contains skills + keywords
    if isinstance(data, dict):
        domain_skills = data.get("skills", []) + data.get("keywords", [])
    else:
        # Case 2: JSON is a simple list
        domain_skills = data

    # Load common.json
    common_path = os.path.join("skills", "common.json")
    with open(common_path, "r", encoding="utf-8") as f:
        common_data = json.load(f)

    if isinstance(common_data, dict):
        common_skills = common_data.get("skills", []) + common_data.get("keywords", [])
    else:
        common_skills = common_data

    # Merge domain + common
    merged = list(set(domain_skills + common_skills))

    return merged


# -----------------------------------------------------
# Extract skills from Resume text
# -----------------------------------------------------
def extract_skills(text, domain):
    text = text.lower()

    # Load all skills for the detected domain
    all_skills = load_skills(domain)

    matched = []

    for skill in all_skills:
        skill_lower = skill.lower().strip()

        # Match whole words only → more accurate
        pattern = rf"\b{re.escape(skill_lower)}\b"

        if re.search(pattern, text):
            matched.append(skill)

    # Remove duplicates
    return list(set(matched))
