import json
import os
import re

def load_skills(domain):
    filepath = os.path.join("skills", f"{domain}.json")

    if not os.path.exists(filepath):
        filepath = os.path.join("skills", "common.json")

    with open(filepath) as f:
        data = json.load(f)

    # If JSON is an object → return "skills" + "keywords"
    if isinstance(data, dict):
        skills = data.get("skills", [])
        keywords = data.get("keywords", [])
        return skills + keywords

    # If JSON is already a list → return as-is
    return data


def extract_skills(text, domain):
    text = text.lower()

    domain_skills = load_skills(domain)

    with open("skills/common.json") as f:
        common_data = json.load(f)

    if isinstance(common_data, dict):
        common_skills = common_data.get("skills", []) + common_data.get("keywords", [])
    else:
        common_skills = common_data

    all_skills = domain_skills + common_skills
    matched = []

    for skill in all_skills:
        pattern = rf"\b{re.escape(skill.lower())}\b"
        if re.search(pattern, text):
            matched.append(skill)

    return list(set(matched))
