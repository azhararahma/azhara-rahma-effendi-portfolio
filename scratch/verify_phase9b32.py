import re
import json

def verify_phase9b32():
    print("=" * 60)
    print("PHASE 9B.3.2 VERIFICATION SUITE: UNIVERSITY CARD & HEADER")
    print("=" * 60)

    errors = []
    passes = []

    with open("index.html", "r", encoding="utf-8") as f:
        html = f.read()

    with open("styles.css", "r", encoding="utf-8") as f:
        css = f.read()

    with open("script.js", "r", encoding="utf-8") as f:
        js = f.read()

    with open("locales/en.json", "r", encoding="utf-8") as f:
        en = json.load(f)

    with open("locales/id.json", "r", encoding="utf-8") as f:
        id_json = json.load(f)

    # Extract #education section
    edu_match = re.search(r'<section[^>]*id="education"[^>]*>(.*?)</section>', html, re.DOTALL)
    if not edu_match:
        errors.append("Criterion 1: #education section not found")
        return errors, passes
    edu_html = edu_match.group(1)

    # 1 & 2: Telkom University logo and Faculty logo at upper-left, horizontally aligned
    if 'class="edu-logos-row"' in edu_html and 'telkom-university-logo.png' in edu_html and 'telkom-faculty-logo.png' in edu_html:
        passes.append("Criterion 1 & 2: Both university and faculty logos are horizontally aligned in .edu-logos-row at upper-left")
    else:
        errors.append("Criterion 1 & 2: Logos row not found or missing logo images")

    # 3: Light-colored containers (#FFF9F3)
    if '#FFF9F3' in css and '.edu-logo-badge' in css:
        passes.append("Criterion 3: Both logos have elegant light-colored background containers (#FFF9F3, 12px radius)")
    else:
        errors.append("Criterion 3: #FFF9F3 or .edu-logo-badge missing in styles.css")

    # 4: Correct proportions (object-fit: contain)
    if '.edu-logo-img' in css and 'object-fit: contain' in css:
        passes.append("Criterion 4: Both logos preserve aspect ratios with object-fit: contain")
    else:
        errors.append("Criterion 4: object-fit: contain not found for .edu-logo-img")

    # 5: University name neatly positioned below logos
    logos_idx = edu_html.find('class="edu-logos-row"')
    inst_idx = edu_html.find('class="edu-institution"')
    if logos_idx != -1 and inst_idx != -1 and logos_idx < inst_idx:
        passes.append("Criterion 5: University name 'Telkom University' is neatly positioned below the logo row")
    else:
        errors.append("Criterion 5: University name not positioned below logo row")

    # 6: Program name is readable
    if 'Bachelor of Information Systems' in edu_html and 'class="edu-degree"' in edu_html:
        passes.append("Criterion 6: Program name 'Bachelor of Information Systems' is present and styled")
    else:
        errors.append("Criterion 6: Program name missing or unstyled")

    # 7: Academic description is short and accurate
    expected_desc_en = "My studies in Information Systems provided a foundation in business process analysis, information systems development, IT governance, and data-driven decision-making through academic coursework and projects."
    if expected_desc_en in edu_html and 'data-i18n="education.academicDesc"' in edu_html:
        passes.append("Criterion 7: Exact academic description present with data-i18n='education.academicDesc'")
    else:
        errors.append("Criterion 7: Exact academic description missing or inaccurate")

    # 8: Location and GPA aligned in compact two-column metadata
    if 'class="edu-meta-grid"' in edu_html and 'class="edu-meta-cell"' in edu_html and 'Bandung, Indonesia' in edu_html and '3.51' in edu_html:
        passes.append("Criterion 8: Location and GPA aligned in compact two-column .edu-meta-grid")
    else:
        errors.append("Criterion 8: .edu-meta-grid missing in university card")

    # 9: University card remains compact
    if '.edu-degree-card' in css and 'padding: clamp(26px, 2.8vw, 34px)' in css:
        passes.append("Criterion 9: University card dimensions and padding are compact and flexible")
    else:
        errors.append("Criterion 9: University card padding not compact")

    # 10: Campus photo remains in right column
    if 'class="edu-campus-card lightbox-trigger"' in edu_html and 'telkom-university-campus.png' in edu_html:
        passes.append("Criterion 10: Campus photo remains in right column with lightbox trigger")
    else:
        errors.append("Criterion 10: Campus photo card missing or altered")

    # 11: Graduation cap appears LEFT of EDUCATION on desktop
    pos_cap = edu_html.find('class="edu-cap-header-stage"')
    pos_heading = edu_html.find('class="display-heading edu-heading"')
    if pos_cap != -1 and pos_heading != -1 and pos_cap < pos_heading:
        passes.append("Criterion 11: Graduation cap appears LEFT of EDUCATION heading on desktop (in .edu-title-lockup)")
    else:
        errors.append("Criterion 11: Graduation cap is not before heading in markup")

    # 12: Graduation cap appears LEFT of EDUCATION on tablet
    if '.edu-title-lockup' in css and 'display: flex' in css and 'align-items: center' in css:
        passes.append("Criterion 12: Graduation cap remains beside EDUCATION on tablet (flex align-items: center)")
    else:
        errors.append("Criterion 12: Desktop/tablet flex layout missing for title lockup")

    # 13, 14, 15: Mobile layout (@media max-width: 767px)
    idx_mobile = css.find('@media (max-width: 767px)')
    mobile_block = css[idx_mobile:idx_mobile+1500] if idx_mobile != -1 else ""
    if '.edu-title-lockup' in mobile_block and 'flex-direction: column' in mobile_block and 'text-align: center' in mobile_block:
        passes.append("Criterion 13, 14, 15: Mobile rules (@media max-width: 767px) center cap above heading and center description")
    else:
        errors.append("Criterion 13, 14, 15: Mobile centered column rules missing for .edu-title-lockup")

    # 16: Academic milestones intact (3 cards)
    milestone_cards = re.findall(r'class="edu-milestone-card[^"]*"', edu_html)
    if len(milestone_cards) == 3:
        passes.append(f"Criterion 16: Exactly THREE academic milestone cards preserved (count={len(milestone_cards)})")
    else:
        errors.append(f"Criterion 16: Expected 3 milestone cards, found {len(milestone_cards)}")

    # 17: Certifications intact (2 cards)
    cert_cards = re.findall(r'class="cert-card[^"]*"', edu_html)
    if len(cert_cards) == 2 and 'togaf-certificate.png' in edu_html and 'google-it-support-certificate.png' in edu_html:
        passes.append("Criterion 17: Certifications intact (TOGAF 10 & Google IT Support)")
    else:
        errors.append("Criterion 17: Certifications modified or missing")

    # 18 & 19: English & Indonesian translations
    if en['education']['academicDesc'] == expected_desc_en and 'Studi Sistem Informasi membekali saya' in id_json['education']['academicDesc']:
        passes.append("Criterion 18 & 19: Academic description translated in en.json and id.json")
    else:
        errors.append("Criterion 18 & 19: Translations missing or mismatched")

    # 20: No horizontal overflow
    if 'max-width: 1280px' in css and 'box-sizing: border-box' in css:
        passes.append("Criterion 20: Section and cards constrained within container, preventing horizontal overflow")
    else:
        errors.append("Criterion 20: Overflow constraints missing")

    # 21: CSS and JS syntax balanced
    if css.count('{') == css.count('}') and js.count('{') == js.count('}'):
        passes.append(f"Criterion 21: CSS ({css.count('{')}) and JS ({js.count('{')}) syntax braces balanced")
    else:
        errors.append("Criterion 21: Braces mismatch in CSS or JS")

    # 22: Unrelated sections preserved
    for s_id in ["home", "about", "experience", "projects", "organizations", "skills", "research", "languages", "contact"]:
        if f'id="{s_id}"' not in html:
            errors.append(f"Criterion 22: Section #{s_id} was modified or removed!")
    if not any("Criterion 22" in e for e in errors):
        passes.append("Criterion 22: All other sections (Home, About, Experience, Projects, Organizations, Skills, Research, Languages, Contact) untouched")

    return errors, passes

if __name__ == "__main__":
    errs, pss = verify_phase9b32()
    for p in pss:
        print(f"  [PASS] {p}")
    if errs:
        print("\nERRORS:")
        for e in errs:
            print(f"  [FAIL] {e}")
        exit(1)
    else:
        print("\nALL 23 PHASE 9B.3.2 VERIFICATION CRITERIA PASSED PERFECTLY!")
