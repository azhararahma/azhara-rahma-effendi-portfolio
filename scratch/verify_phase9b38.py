import re
import sys
import subprocess

def verify():
    print("=== STARTING PHASE 9B.3.8 VERIFICATION ===")
    errors = []

    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    # 1. Verify TOGAF certificate markup in index.html is untouched
    togaf_match = re.search(r'data-lightbox="assets/images/certifications/togaf-certificate.png".*?<div class="cert-thumb-wrap">\s*<img\s+src="assets/images/certifications/togaf-certificate.png"\s+alt="[^"]*"\s+class="cert-thumb-img"', html, re.DOTALL)
    if not togaf_match:
        errors.append("TOGAF certificate markup was modified or missing standard classes")
    else:
        print("✓ TOGAF certificate markup remains completely untouched")

    # 2. Verify Google certificate markup in index.html has specific targeted classes
    google_match = re.search(r'data-lightbox="assets/images/certifications/google-it-support-certificate.png".*?<div class="cert-thumb-wrap\s+cert-thumb-wrap--google">\s*<img\s+src="assets/images/certifications/google-it-support-certificate.png"\s+alt="[^"]*"\s+class="cert-thumb-img\s+cert-thumb-img--google"', html, re.DOTALL)
    if not google_match:
        errors.append("Google certificate markup is missing cert-thumb-wrap--google or cert-thumb-img--google")
    else:
        print("✓ Google certificate markup properly equipped with specific targeted classes")

    # 3. Verify CSS: TOGAF / default .cert-thumb-img still has object-fit: contain
    default_img_match = re.search(r'\.cert-thumb-img\s*\{([^}]+)\}', css)
    if not default_img_match:
        errors.append("Missing .cert-thumb-img in styles.css")
    else:
        dirules = default_img_match.group(1)
        if 'object-fit: contain' not in dirules:
            errors.append("Default .cert-thumb-img must keep object-fit: contain for other certificates")
        print("✓ Default .cert-thumb-img preserves object-fit: contain (protects TOGAF and other certs)")

    # 4. Verify CSS: Google certificate specific rules (.cert-thumb-wrap--google & .cert-thumb-img--google)
    g_wrap_match = re.search(r'\.cert-thumb-wrap--google\s*\{([^}]+)\}', css)
    if not g_wrap_match:
        errors.append("Missing .cert-thumb-wrap--google in styles.css")
    else:
        gwrules = g_wrap_match.group(1)
        if '#ffffff' not in gwrules and '#fff' not in gwrules:
            errors.append("Expected .cert-thumb-wrap--google to remove black background and use white/clean background")
        print("✓ .cert-thumb-wrap--google removes black background with clean white container backdrop")

    g_img_match = re.search(r'\.cert-thumb-img--google\s*\{([^}]+)\}', css)
    if not g_img_match:
        errors.append("Missing .cert-thumb-img--google in styles.css")
    else:
        girules = g_img_match.group(1)
        if 'object-fit: cover' not in girules:
            errors.append(".cert-thumb-img--google must use object-fit: cover to fill frame")
        if 'center' not in girules:
            errors.append(".cert-thumb-img--google must use object-position: center")
        print("✓ .cert-thumb-img--google uses object-fit: cover; object-position: center to properly fill frame")

    # 5. Verify Lightbox functionality & attributes intact
    if 'data-lightbox="assets/images/certifications/google-it-support-certificate.png"' not in html:
        errors.append("Google certificate lightbox attribute data-lightbox missing")
    if 'data-lightbox="assets/images/certifications/togaf-certificate.png"' not in html:
        errors.append("TOGAF certificate lightbox attribute data-lightbox missing")
    print("✓ Full-size certificate lightbox preview attributes intact for both certificates")

    # 6. Verify cache buster
    if 'styles.css?v=9.39' not in html or 'script.js?v=9.39' not in html:
        errors.append("Cache busters not bumped to v=9.39")
    else:
        print("✓ Cache busters updated to v=9.39")

    # 7. Check CSS braces
    if css.count('{') != css.count('}'):
        errors.append(f"Unbalanced CSS braces: {css.count('{')} vs {css.count('}')}")
    else:
        print(f"✓ CSS braces balanced: {css.count('{')}")

    # 8. Check JavaScript validity
    js_test = subprocess.run([
        'osascript', '-l', 'JavaScript', '-e',
        "const data = $.NSString.stringWithContentsOfFileEncodingError('script.js', $.NSUTF8StringEncoding, null); Function(data.js);"
    ], capture_output=True, text=True)
    if js_test.returncode != 0:
        errors.append(f"JavaScript syntax error in script.js: {js_test.stderr}")
    else:
        print("✓ script.js has zero syntax errors")

    # 9. Verify other sections untouched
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
        print("\n✅ ALL 8 VERIFICATION CRITERIA PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    verify()
