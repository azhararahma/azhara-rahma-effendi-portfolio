import re
import sys

def verify():
    print("=== STARTING PHASE 9B.3.3 VERIFICATION ===")
    errors = []

    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    # 1. Check order inside .edu-degree-card
    card_start = html.find('<div class="edu-degree-card">')
    if card_start == -1:
        errors.append("Could not find .edu-degree-card in index.html")
    else:
        card_content = html[card_start:card_start+2500]
        pos_badge = card_content.find('class="edu-period-badge"')
        pos_logos = card_content.find('class="edu-logos-row"')
        pos_body = card_content.find('class="edu-degree-body"')
        pos_meta = card_content.find('class="edu-meta-grid"')

        if pos_badge == -1:
            errors.append("edu-period-badge missing in .edu-degree-card")
        if pos_logos == -1:
            errors.append("edu-logos-row missing in .edu-degree-card")
        if pos_body == -1:
            errors.append("edu-degree-body missing in .edu-degree-card")
        if pos_meta == -1:
            errors.append("edu-meta-grid missing in .edu-degree-card")

        if not (pos_badge < pos_logos < pos_body < pos_meta):
            errors.append(f"Incorrect DOM order in .edu-degree-card: badge({pos_badge}), logos({pos_logos}), body({pos_body}), meta({pos_meta})")
        else:
            print("✓ DOM order verified: [Period Badge] -> [Equal Logos Row] -> [Degree Body] -> [Meta Grid]")

    # 2. Check logo badges in index.html
    badge_matches = re.findall(r'<div class="edu-logo-badge">(.*?)</div>', html, re.DOTALL)
    if len(badge_matches) != 2:
        errors.append(f"Expected exactly 2 .edu-logo-badge containers, found {len(badge_matches)}")
    else:
        print("✓ Exactly 2 .edu-logo-badge containers found in index.html")

    # 3. Check CSS rules
    if '.edu-card-top' in css:
        errors.append(".edu-card-top still exists in styles.css")

    if '.edu-logo-badge--uni' in css or '.edu-logo-badge--faculty' in css:
        errors.append("Found unequal badge classes (.edu-logo-badge--uni or --faculty) in styles.css")

    # Check .edu-logos-row in CSS
    logos_row_match = re.search(r'\.edu-logos-row\s*\{([^}]+)\}', css)
    if not logos_row_match:
        errors.append("Could not find .edu-logos-row in styles.css")
    else:
        row_rules = logos_row_match.group(1)
        if 'grid' not in row_rules or 'repeat(2, minmax(0, 1fr))' not in row_rules:
            errors.append("Expected .edu-logos-row to use 2-column grid repeat(2, minmax(0, 1fr))")
        if 'margin-bottom' not in row_rules or '22px' not in row_rules or '26px' not in row_rules:
            errors.append("Expected .edu-logos-row margin-bottom to be clamp(22px, 2.5vw, 26px)")
        print("✓ .edu-logos-row CSS matches equal 2-column grid and 22px-26px margin-bottom")

    # Check .edu-logo-badge in CSS
    badge_match = re.search(r'\.edu-logo-badge\s*\{([^}]+)\}', css)
    if not badge_match:
        errors.append("Could not find .edu-logo-badge in styles.css")
    else:
        badge_rules = badge_match.group(1)
        if '#FFF9F3' not in badge_rules and '#fff9f3' not in badge_rules:
            errors.append("Expected .edu-logo-badge to have background #FFF9F3")
        if 'height: 76px' not in badge_rules:
            errors.append("Expected .edu-logo-badge to have height: 76px")
        if 'border-radius: 12px' not in badge_rules:
            errors.append("Expected .edu-logo-badge to have border-radius: 12px")
        print("✓ .edu-logo-badge CSS matches height: 76px, border-radius: 12px, background #FFF9F3")

    # Check .edu-period-badge in CSS
    period_match = re.search(r'\.edu-period-badge\s*\{([^}]+)\}', css)
    if not period_match:
        errors.append("Could not find .edu-period-badge in styles.css")
    else:
        period_rules = period_match.group(1)
        if 'position: absolute' in period_rules:
            errors.append(".edu-period-badge must not use absolute positioning")
        if 'margin-bottom' not in period_rules or '16px' not in period_rules or '20px' not in period_rules:
            errors.append("Expected .edu-period-badge to have margin-bottom: clamp(16px, 2vw, 20px)")
        print("✓ .edu-period-badge CSS matches normal flow and 16px-20px margin-bottom")

    # Check .edu-logo-img in CSS
    img_match = re.search(r'\.edu-logo-img\s*\{([^}]+)\}', css)
    if not img_match:
        errors.append("Could not find .edu-logo-img in styles.css")
    else:
        img_rules = img_match.group(1)
        if 'object-fit: contain' not in img_rules:
            errors.append("Expected .edu-logo-img to have object-fit: contain")
        print("✓ .edu-logo-img has object-fit: contain")

    # Check critical sections and content integrity
    required_texts = [
        "AUG 2022 — AUG 2026",
        "Telkom University",
        "Bachelor of Information Systems",
        "Bandung, Indonesia",
        "3.51",
        "assets/images/education/telkom-university-logo.png",
        "assets/images/education/telkom-faculty-logo.png",
        "assets/images/education/telkom-university-campus.png",
        "assets/images/education/azhara-graduation.png",
        "assets/images/certifications/togaf-certificate.png",
        "assets/images/certifications/google-it-support-certificate.png"
    ]
    for text in required_texts:
        if text not in html:
            errors.append(f"Missing required text in index.html: {text}")
    print("✓ All critical educational assets and texts preserved intact")

    # Check CSS balance
    opens = css.count('{')
    closes = css.count('}')
    if opens != closes:
        errors.append(f"Unbalanced CSS braces: {opens} opens vs {closes} closes")
    else:
        print(f"✓ CSS braces balanced: {opens}/{closes}")

    if errors:
        print("\n❌ VERIFICATION FAILED:")
        for err in errors:
            print(f"  - {err}")
        sys.exit(1)
    else:
        print("\n✅ ALL VERIFICATIONS PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    verify()
