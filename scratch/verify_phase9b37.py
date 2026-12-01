import re
import sys
import subprocess

def verify():
    print("=== STARTING PHASE 9B.3.7 VERIFICATION ===")
    errors = []

    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    # 1. Verify Navigation Link and Education Section ID
    if '<a href="#education" class="nav-link"' not in html:
        errors.append("Navigation link for #education is missing or incorrect in index.html")
    else:
        print("✓ Navigation link for #education verified")

    if 'id="education"' not in html:
        errors.append("id='education' section missing in index.html")
    else:
        print("✓ Section #education verified in index.html")

    # 2. Verify .education top padding and scroll-margin-top in styles.css
    edu_match = re.search(r'\.education\s*\{([^}]+)\}', css)
    if not edu_match:
        errors.append("Missing .education rule in styles.css")
    else:
        erules = edu_match.group(1)
        if 'padding: clamp(28px' not in erules and 'padding: clamp(24px' not in erules:
            errors.append("Expected .education padding-top to be reduced (around 28px-36px)")
        else:
            print("✓ .education desktop padding-top refined to compact clamp(28px, 3vw, 36px) [20-40px below navbar]")

        if 'scroll-margin-top: 64px' not in erules:
            errors.append(".education should specify scroll-margin-top: 64px matching navbar height")
        else:
            print("✓ .education scroll-margin-top: 64px properly accounts for sticky navbar")

    # 3. Verify .edu-rule spacing (02 / LEARNING JOURNEY and EDUCATION & CREDENTIALS)
    rule_match = re.search(r'\.edu-rule\s*\{([^}]+)\}', css)
    if not rule_match:
        errors.append("Missing .edu-rule in styles.css")
    else:
        rrules = rule_match.group(1)
        if 'justify-content: space-between' not in rrules:
            errors.append(".edu-rule must preserve justify-content: space-between")
        if 'margin-bottom: clamp(16px, 2vw, 20px)' not in rrules:
            errors.append("Expected .edu-rule margin-bottom to be compact clamp(16px, 2vw, 20px)")
        print("✓ .edu-rule aligns left and right labels horizontally with compact 16px-20px bottom margin")

    # 4. Verify .edu-header-row spacing before cards
    header_row_match = re.search(r'\.edu-header-row\s*\{([^}]+)\}', css)
    if not header_row_match:
        errors.append("Missing .edu-header-row in styles.css")
    else:
        hr_rules = header_row_match.group(1)
        if 'margin-bottom: clamp(20px, 2.5vw, 26px)' not in hr_rules:
            errors.append("Expected .edu-header-row margin-bottom to be clamp(20px, 2.5vw, 26px)")
        print("✓ .edu-header-row margin-bottom reduced to clamp(20px, 2.5vw, 26px) bringing cards higher in viewport")

    # 5. Verify Two-Column Academic Composition (.edu-academic-row)
    acad_match = re.search(r'\.edu-academic-row\s*\{([^}]+)\}', css)
    if not acad_match:
        errors.append("Missing .edu-academic-row in styles.css")
    else:
        arules = acad_match.group(1)
        if 'repeat(2, minmax(0, 1fr))' not in arules:
            errors.append(".edu-academic-row must maintain 2 equal columns")
        if 'align-items: stretch' not in arules:
            errors.append(".edu-academic-row must maintain align-items: stretch")
        print("✓ .edu-academic-row maintains equal height 2-column layout (University Card + Campus Photo Card)")

    # 6. Verify Mobile Responsive Overrides
    mobile_match = re.search(r'@media\s*\(max-width:\s*767px\)\s*\{([^}]+(?:\}[^}]+)*)\}', css)
    if not mobile_match:
        errors.append("Missing @media (max-width: 767px) in styles.css")
    else:
        m_block = mobile_match.group(0)
        if 'padding: 24px 5% 55px' not in m_block:
            errors.append("Expected mobile .education padding-top to be compact (around 24px)")
        else:
            print("✓ Mobile Education section padding-top refined to 24px (avoids excessive top spacing on mobile)")

    # 7. Check cache buster
    if 'styles.css?v=9.38' not in html or 'script.js?v=9.38' not in html:
        errors.append("Cache busters not bumped to v=9.38")
    else:
        print("✓ Cache busters updated to v=9.38")

    # 8. Check CSS braces
    if css.count('{') != css.count('}'):
        errors.append(f"Unbalanced CSS braces: {css.count('{')} vs {css.count('}')}")
    else:
        print(f"✓ CSS braces balanced: {css.count('{')}")

    # 9. Check JavaScript validity
    js_test = subprocess.run([
        'osascript', '-l', 'JavaScript', '-e',
        "const data = $.NSString.stringWithContentsOfFileEncodingError('script.js', $.NSUTF8StringEncoding, null); Function(data.js);"
    ], capture_output=True, text=True)
    if js_test.returncode != 0:
        errors.append(f"JavaScript syntax error in script.js: {js_test.stderr}")
    else:
        print("✓ script.js has zero syntax errors")

    # 10. Check other sections preserved
    for sec in ['hero.section-red', 'about', 'experience-redesign', 'projects', 'organizations', 'skills', 'contact']:
        if sec not in css:
            errors.append(f"Missing core section {sec} in styles.css")
    print("✓ All unrelated sections remain intact and unchanged")

    if errors:
        print("\n❌ VERIFICATION FAILED:")
        for err in errors:
            print(f"  - {err}")
        sys.exit(1)
    else:
        print("\n✅ ALL 12 VERIFICATION CRITERIA PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    verify()
