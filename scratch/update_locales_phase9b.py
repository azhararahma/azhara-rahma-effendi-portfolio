import json

def update_locales():
    with open('locales/en.json', 'r', encoding='utf-8') as f:
        en = json.load(f)
    with open('locales/id.json', 'r', encoding='utf-8') as f:
        id_ = json.load(f)

    # English updates
    en['about']['title'] = "ABOUT ME"
    en['about']['greeting'] = "Hi! I'm Azhara 👋"
    en['about']['typingPhrases'] = [
        "I'm an Information Systems Graduate",
        "I'm an Aspiring Business Analyst",
        "I'm an IT Governance Enthusiast",
        "I'm Interested in IT Risk & Compliance",
        "I'm Passionate About Digital Transformation"
    ]
    en['about']['quickFacts']['gradLabel'] = "GRADUATION"

    # Indonesian updates
    id_['about']['title'] = "TENTANG SAYA"
    id_['about']['greeting'] = "Hai! Saya Azhara 👋"
    id_['about']['typingPhrases'] = [
        "Saya Lulusan Sistem Informasi",
        "Saya Calon Business Analyst",
        "Saya Antusias terhadap Tata Kelola TI",
        "Saya Tertarik pada Risiko dan Kepatuhan TI",
        "Saya Antusias terhadap Transformasi Digital"
    ]
    id_['about']['quickFacts']['gradLabel'] = "KELULUSAN"

    with open('locales/en.json', 'w', encoding='utf-8') as f:
        json.dump(en, f, indent=2, ensure_ascii=False)
        f.write('\n')

    with open('locales/id.json', 'w', encoding='utf-8') as f:
        json.dump(id_, f, indent=2, ensure_ascii=False)
        f.write('\n')

    print("Locales updated successfully.")
    print("EN about keys:", list(en['about'].keys()))
    print("ID about keys:", list(id_['about'].keys()))
    print("EN phrases count:", len(en['about']['typingPhrases']))
    print("ID phrases count:", len(id_['about']['typingPhrases']))

if __name__ == '__main__':
    update_locales()
