import json

def update_locales():
    with open('locales/en.json', 'r', encoding='utf-8') as f:
        en = json.load(f)
    with open('locales/id.json', 'r', encoding='utf-8') as f:
        id_ = json.load(f)

    # English updates
    en['nav']['more'] = "More"
    en['nav']['skills'] = "Skills & Toolkit"
    en['nav']['research'] = "Research & Publication"
    en['nav']['languages'] = "Languages & Communication"
    en['nav']['contact'] = "Contact"

    # Indonesian updates
    id_['nav']['more'] = "Lainnya"
    id_['nav']['skills'] = "Keahlian & Perangkat"
    id_['nav']['research'] = "Riset & Publikasi"
    id_['nav']['languages'] = "Bahasa & Komunikasi"
    id_['nav']['contact'] = "Kontak"

    with open('locales/en.json', 'w', encoding='utf-8') as f:
        json.dump(en, f, indent=2, ensure_ascii=False)
        f.write('\n')

    with open('locales/id.json', 'w', encoding='utf-8') as f:
        json.dump(id_, f, indent=2, ensure_ascii=False)
        f.write('\n')

    print("Locales updated successfully.")
    print("EN nav:", en['nav'])
    print("ID nav:", id_['nav'])

if __name__ == '__main__':
    update_locales()
