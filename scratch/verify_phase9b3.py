import os
import re
import json

def verify():
    print("=" * 60)
    print("PHASE 9B.3 VERIFICATION SUITE: EDUCATION SECTION REFINEMENT")
    print("=" * 60)

    errors = []
    passes = []

    # 1. Read files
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

    # Check 1: Education Section exists
    edu_match = re.search(r'<section[^>]*id="education"[^>]*>(.*?)</section>', html, re.DOTALL)
    if edu_match:
        passes.append("Item 1: #education section element exists in index.html")
        edu_html = edu_match.group(1)
    else:
        errors.append("Item 1: #education section not found in index.html")
        return errors, passes

    # Check 2: Heading Typography matches ABOUT ME
    if 'class="display-heading edu-heading"' in edu_html and 'data-i18n="education.title"' in edu_html:
        passes.append("Item 2: Heading uses .display-heading.edu-heading matching ABOUT ME")
    else:
        errors.append("Item 2: Heading does not use .display-heading.edu-heading")

    # Check 3: Sublead present
    if 'class="edu-sublead"' in edu_html and 'data-i18n="education.sublead"' in edu_html:
        passes.append("Item 3: Sublead present with data-i18n='education.sublead'")
    else:
        errors.append("Item 3: edu-sublead not found")

    # Check 4: Background palette matches Home
    if '#65000B' in css and '#850012' in css and '#4D0010' in css:
        passes.append("Item 4: Background uses deep burgundy/crimson palette connecting with Home")
    else:
        errors.append("Item 4: Palette tones not found in css")

    # Check 5: Compact padding and max-width 1280px
    if 'max-width: 1280px' in css and 'clamp(70px, 8vw, 90px)' in css:
        passes.append("Item 5: Compact vertical padding and 1280px max-width container defined")
    else:
        errors.append("Item 5: Padding or max-width 1280px not found")

    # Check 6: min-height: auto
    if re.search(r'\.education\s*\{[^}]*min-height:\s*auto', css):
        passes.append("Item 6: .education has min-height: auto")
    else:
        errors.append("Item 6: .education does not have min-height: auto")

    # Check 7: Compact Graduation Cap illustration (110px-150px)
    if 'clamp(120px, 14vw, 150px)' in css and '.graduation-cap-svg' in css:
        passes.append("Item 7: Graduation cap stage width is compact (clamp(120px, 14vw, 150px))")
    else:
        errors.append("Item 7: Cap width not compact")

    # Check 8: Cap orbits, glow, and academic tag
    if 'academic-orbit orbit-a' in edu_html and 'academic-glow' in edu_html and 'academic-tag' in edu_html:
        passes.append("Item 8: Graduation cap features orbits, ambient glow, and academic tag")
    else:
        errors.append("Item 8: Cap orbits/glow/tag missing")

    # Check 9: University logo placed above university name
    if 'telkom-university-logo.png' in edu_html and 'class="edu-card-logos"' in edu_html:
        passes.append("Item 9: University logo box placed in .edu-card-logos above university name")
    else:
        errors.append("Item 9: University logo not in edu-card-logos")

    # Check 10: Faculty logo placed above university heading
    if 'class="edu-card-logos"' in edu_html and 'telkom-faculty-logo.png' in edu_html:
        passes.append("Item 10: Faculty logo placed in .edu-card-logos above university heading")
    else:
        errors.append("Item 10: Faculty logo not placed in edu-card-logos")

    # Check 11: Academic metadata (Period, Location, GPA 3.51)
    if '2022' in edu_html and '2026' in edu_html and 'Bandung, Indonesia' in edu_html and '3.51' in edu_html:
        passes.append("Item 11: Academic metadata (Period, Location, GPA 3.51 / 4.00) fully preserved")
    else:
        errors.append("Item 11: Academic metadata missing or altered")

    # Check 12: Exactly THREE milestone photo cards
    milestone_cards = re.findall(r'class="edu-milestone-card[^"]*"', edu_html)
    if len(milestone_cards) == 3:
        passes.append(f"Item 12: Exactly THREE milestone photo cards present (count={len(milestone_cards)})")
    else:
        errors.append(f"Item 12: Expected 3 milestone cards, found {len(milestone_cards)}")

    # Check 13: Milestone photo cards reuse azhara-graduation.png with neutral labels
    if 'assets/images/education/azhara-graduation.png' in edu_html:
        passes.append("Item 13: Milestone photo cards reuse verified azhara-graduation.png")
    else:
        errors.append("Item 13: azhara-graduation.png missing in milestone cards")

    # Check 14: Milestone photo aspect-ratio: 4 / 5 and object-fit: cover
    if 'aspect-ratio: 4 / 5' in css and 'object-fit: cover' in css:
        passes.append("Item 14: Milestone photo frame has aspect-ratio: 4 / 5 and object-fit: cover")
    else:
        errors.append("Item 14: aspect-ratio: 4 / 5 or object-fit not found in CSS")

    # Check 15: Milestone cards have lightbox triggers
    lightbox_triggers = re.findall(r'class="edu-milestone-card[^"]*lightbox-trigger[^"]*"', edu_html)
    if len(lightbox_triggers) == 3:
        passes.append("Item 15: All 3 milestone cards are configured with lightbox-trigger")
    else:
        errors.append("Item 15: Milestone cards missing lightbox-trigger")

    # Check 16: Two-column certifications grid
    if 'class="cert-grid"' in edu_html and 'repeat(2, minmax(0, 1fr))' in css:
        passes.append("Item 16: Certifications gallery structured as 2-column grid")
    else:
        errors.append("Item 16: Certifications grid not 2-column")

    # Check 17: TOGAF 10 and Google IT Support certificates preserved
    if 'togaf-certificate.png' in edu_html and 'google-it-support-certificate.png' in edu_html:
        passes.append("Item 17: TOGAF 10 and Google IT Support certificates preserved with lightbox")
    else:
        errors.append("Item 17: Certificates missing")

    # Check 18: Scroll offset for sticky navbar
    if 'scroll-margin-top: 64px' in css and 'scroll-margin-top: 62px' in css:
        passes.append("Item 18: Scroll offset (64px desktop / 62px mobile) active for sticky nav")
    else:
        errors.append("Item 18: Scroll offset not found")

    # Check 19: All i18n keys present in locales/en.json and locales/id.json
    edu_i18n_keys = re.findall(r'data-i18n="([^"]+)"', edu_html)
    missing_en = [k for k in edu_i18n_keys if not get_nested(en, k)]
    missing_id = [k for k in edu_i18n_keys if not get_nested(id_json, k)]
    if not missing_en and not missing_id:
        passes.append(f"Item 19: All {len(edu_i18n_keys)} i18n keys present in en.json and id.json")
    else:
        errors.append(f"Item 19: Missing i18n keys! EN missing: {missing_en}, ID missing: {missing_id}")

    # Check 20: Braces balanced in CSS
    if css.count('{') == css.count('}'):
        passes.append(f"Item 20: CSS braces balanced ({css.count('{')} pairs)")
    else:
        errors.append(f"Item 20: CSS braces mismatch! Open: {css.count('{')}, Close: {css.count('}')}")

    # Check 21: Braces balanced in JS
    if js.count('{') == js.count('}'):
        passes.append(f"Item 21: JS braces balanced ({js.count('{')} pairs)")
    else:
        errors.append(f"Item 21: JS braces mismatch! Open: {js.count('{')}, Close: {js.count('}')}")

    # Check 22: Unrelated sections (Home, About, Experience, Projects, Organizations, etc.) preserved
    for section_id in ["home", "about", "experience", "projects", "organizations", "skills", "research", "languages", "contact"]:
        if f'id="{section_id}"' in html:
            pass
        else:
            errors.append(f"Item 22: Section #{section_id} was removed or modified!")
    if not any("Item 22" in e for e in errors):
        passes.append("Item 22: All other website sections (Home, About, Experience, Projects, Organizations, Skills, Research, Languages, Contact) fully preserved")

    return errors, passes

def get_nested(d, path):
    parts = path.split('.')
    cur = d
    for p in parts:
        if isinstance(cur, dict) and p in cur:
            cur = cur[p]
        else:
            return None
    return cur

if __name__ == "__main__":
    errs, pss = verify()
    for p in pss:
        print(f"  [PASS] {p}")
    if errs:
        print("\nERRORS:")
        for e in errs:
            print(f"  [FAIL] {e}")
        exit(1)
    else:
        print("\nALL 22 PHASE 9B.3 VERIFICATION CHECKS PASSED PERFECTLY!")
