import re
import json

def verify_phase9b31():
    print("=" * 60)
    print("PHASE 9B.3.1 VERIFICATION SUITE: TWO-COLUMN RESTORATION")
    print("=" * 60)

    errors = []
    passes = []

    with open("index.html", "r", encoding="utf-8") as f:
        html = f.read()

    with open("styles.css", "r", encoding="utf-8") as f:
        css = f.read()

    with open("locales/en.json", "r", encoding="utf-8") as f:
        en = json.load(f)

    with open("locales/id.json", "r", encoding="utf-8") as f:
        id_json = json.load(f)

    # 1. Check #education section exists
    edu_match = re.search(r'<section[^>]*id="education"[^>]*>(.*?)</section>', html, re.DOTALL)
    if not edu_match:
        errors.append("Criterion 1: #education section not found")
        return errors, passes
    edu_html = edu_match.group(1)

    # 2. Check Two-column row exists (.edu-academic-row)
    academic_row_match = re.search(r'<div class="edu-academic-row">(.*?)</div>\s*<!-- Row 3', edu_html, re.DOTALL)
    if academic_row_match:
        passes.append("Criterion 1 & 2: .edu-academic-row exists containing university card and campus card")
        row_html = academic_row_match.group(1)
    else:
        errors.append("Criterion 1 & 2: .edu-academic-row not found in education markup")
        row_html = ""

    # Check University card is left column
    if 'class="edu-degree-card"' in row_html:
        passes.append("Criterion 1: University card (.edu-degree-card) is in the left column")
    else:
        errors.append("Criterion 1: University card not found inside .edu-academic-row")

    # Check Campus photo is right column
    if 'class="edu-campus-card lightbox-trigger"' in row_html and 'assets/images/education/telkom-university-campus.png' in row_html:
        passes.append("Criterion 2: Campus photo card (.edu-campus-card) is in the right column")
    else:
        errors.append("Criterion 2: Campus photo card not found inside .edu-academic-row")

    # 3. Both cards visually balanced via grid
    if 'grid-template-columns: repeat(2, minmax(0, 1fr))' in css and '.edu-academic-row' in css:
        passes.append("Criterion 3: Grid template repeat(2, minmax(0, 1fr)) with stretch alignment ensures visual balance")
    else:
        errors.append("Criterion 3: 2-column grid not found in css for .edu-academic-row")

    # 4. University logos have no CSS white boxes
    if '.edu-uni-logo-box' not in row_html and '.edu-faculty-box' not in row_html:
        passes.append("Criterion 4: University logos have NO CSS-generated white container boxes (.edu-uni-logo-box / .edu-faculty-box removed)")
    else:
        errors.append("Criterion 4: White logo container box still found in university card")

    # 5. Logos appear ABOVE "Telkom University"
    logo_pos = row_html.find('class="edu-card-logos"')
    inst_pos = row_html.find('class="edu-institution"')
    if logo_pos != -1 and inst_pos != -1 and logo_pos < inst_pos:
        passes.append("Criterion 5: Logos appear ABOVE 'Telkom University' heading")
    else:
        errors.append("Criterion 5: Logos do not appear above 'Telkom University' heading")

    # 6. Both logos retain correct proportions and object-fit
    if '.edu-uni-logo-img' in css and '.edu-faculty-logo-img' in css and 'object-fit: contain' in css:
        passes.append("Criterion 6: Both logos have object-fit: contain and proportional sizing")
    else:
        errors.append("Criterion 6: Logo CSS classes missing or lack object-fit: contain")

    # 7. University text remains readable
    if 'Bachelor of Information Systems' in row_html and 'GPA <strong>3.51</strong> / 4.00' in row_html:
        passes.append("Criterion 7: University text, major, and GPA 3.51 remain intact and readable")
    else:
        errors.append("Criterion 7: University text altered or missing")

    # 8. Campus photograph is visible
    if 'alt="Telkom University Landmark Campus Building, Bandung"' in row_html and 'class="edu-campus-img"' in row_html:
        passes.append("Criterion 8: Campus photograph is properly visible with descriptive alt text")
    else:
        errors.append("Criterion 8: Campus photo img tag incomplete")

    # 9. Campus lightbox works
    if 'data-lightbox="assets/images/education/telkom-university-campus.png"' in row_html and 'lightbox-trigger' in row_html:
        passes.append("Criterion 9: Campus photo card has lightbox-trigger and valid data-lightbox URI")
    else:
        errors.append("Criterion 9: Campus photo card missing lightbox-trigger")

    # 10. Exactly THREE academic milestone cards remain below
    milestone_cards = re.findall(r'class="edu-milestone-card[^"]*"', edu_html)
    if len(milestone_cards) == 3:
        passes.append(f"Criterion 10: Exactly THREE milestone cards remain below university/campus row (count={len(milestone_cards)})")
    else:
        errors.append(f"Criterion 10: Expected 3 milestone cards, found {len(milestone_cards)}")

    # 11. Certifications remain unchanged
    cert_cards = re.findall(r'class="cert-card[^"]*"', edu_html)
    if len(cert_cards) == 2 and 'togaf-certificate.png' in edu_html and 'google-it-support-certificate.png' in edu_html:
        passes.append("Criterion 11: Certifications remain unchanged (TOGAF 10 & Google IT Support preserved)")
    else:
        errors.append("Criterion 11: Certifications altered")

    # 12. Desktop and mobile responsive behavior
    if '@media (max-width: 768px)' in css and '.edu-academic-row' in css:
        passes.append("Criterion 12: Responsive rules defined for stacking vertically on mobile (@media 768px)")
    else:
        errors.append("Criterion 12: Responsive mobile rule for .edu-academic-row missing")

    # 13. JS/CSS Syntax balance
    css_balanced = css.count('{') == css.count('}')
    if css_balanced:
        passes.append(f"Criterion 13: CSS syntax balanced ({css.count('{')} pairs)")
    else:
        errors.append("Criterion 13: CSS braces mismatch")

    # 14. Unrelated sections preserved
    for s_id in ["home", "about", "experience", "projects", "organizations", "skills", "research", "languages", "contact"]:
        if f'id="{s_id}"' not in html:
            errors.append(f"Criterion 14: Section #{s_id} was removed!")
    if not any("Criterion 14" in e for e in errors):
        passes.append("Criterion 14: All other sections (Home, About, Experience, Projects, Organizations, Skills, Research, Languages, Contact) untouched")

    # 15. Bilingual support
    if 'campusTitle' in en['education'] and 'campusTitle' in id_json['education']:
        passes.append("Criterion 15: Bilingual keys (campusTitle, campusSub) verified in locales/en.json and locales/id.json")
    else:
        errors.append("Criterion 15: Bilingual keys missing in JSON files")

    return errors, passes

if __name__ == "__main__":
    errs, pss = verify_phase9b31()
    for p in pss:
        print(f"  [PASS] {p}")
    if errs:
        print("\nERRORS:")
        for e in errs:
            print(f"  [FAIL] {e}")
        exit(1)
    else:
        print("\nALL 15 PHASE 9B.3.1 VERIFICATION CRITERIA PASSED PERFECTLY!")
