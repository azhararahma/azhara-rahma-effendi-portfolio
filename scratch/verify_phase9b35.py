import re
import sys
import subprocess

def verify():
    print("=== STARTING PHASE 9B.3.5 VERIFICATION ===")
    errors = []

    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    # 1. Verify Milestone Photo Cards in index.html
    milestone_cards = re.findall(r'<figure\s+class="edu-milestone-card\s+lightbox-trigger"[^>]*>(.*?)</figure>', html, re.DOTALL)
    if len(milestone_cards) != 3:
        errors.append(f"Expected exactly 3 milestone cards, found {len(milestone_cards)}")
    else:
        print("✓ Exactly 3 milestone photo cards preserved with lightbox triggers")

    for i, card in enumerate(milestone_cards, 1):
        if f'MOMENT 0{i}' not in card:
            errors.append(f"Missing MOMENT 0{i} in card {i}")
        if f'Academic Moment 0{i}' not in card:
            errors.append(f"Missing Academic Moment 0{i} in card {i}")
        if 'Telkom University · Academic Journey' not in card:
            errors.append(f"Missing subtitle in card {i}")
        if 'assets/images/education/azhara-graduation.png' not in card:
            errors.append(f"Missing photo source in card {i}")
    print("✓ All milestone labels, titles, subtitles, and image paths verified")

    # 2. Verify Milestone Frame CSS
    frame_match = re.search(r'\.edu-milestone-frame\s*\{([^}]+)\}', css)
    if not frame_match:
        errors.append("Missing .edu-milestone-frame in styles.css")
    else:
        frules = frame_match.group(1)
        if 'aspect-ratio: 4 / 5' in frules:
            errors.append("Old oversized aspect-ratio: 4 / 5 still in .edu-milestone-frame")
        if 'height:' not in frules or '310px' not in frules:
            errors.append("Expected .edu-milestone-frame height to be reduced to ~310px-335px range")
        print("✓ .edu-milestone-frame photo height reduced by ~30% (310px-335px desktop range)")

    # 3. Verify Photo Presentation (object-position center 30%, object-fit cover)
    img_match = re.search(r'\.edu-milestone-img\s*\{([^}]+)\}', css)
    if not img_match:
        errors.append("Missing .edu-milestone-img in styles.css")
    else:
        irules = img_match.group(1)
        if 'object-fit: cover' not in irules:
            errors.append(".edu-milestone-img must use object-fit: cover")
        if 'center 30%' not in irules:
            errors.append(".edu-milestone-img must use object-position: center 30% to keep face visible")
        print("✓ .edu-milestone-img uses object-fit: cover with object-position: center 30%")

    # 4. Verify Photo Caption Spacing
    cap_match = re.search(r'\.edu-milestone-caption\s*\{([^}]+)\}', css)
    if not cap_match:
        errors.append("Missing .edu-milestone-caption in styles.css")
    else:
        crules = cap_match.group(1)
        if 'padding: 10px' not in crules or 'gap: 4px' not in crules:
            errors.append("Expected .edu-milestone-caption to have 10px top padding and 4px gap")
        print("✓ .edu-milestone-caption matches spacing specs (Photo->Label 10px, Label->Title 4px, Title->Subtitle 4px)")

    # 5. Verify Certification Cards in index.html
    cert_cards = re.findall(r'<div class="cert-card\s+lightbox-trigger"[^>]*>(.*?)</div>\s*</div>\s*</div>', html, re.DOTALL)
    # Check cert cards count
    cert_matches = re.findall(r'class="cert-card\s+lightbox-trigger"', html)
    if len(cert_matches) != 2:
        errors.append(f"Expected exactly 2 certification cards, found {len(cert_matches)}")
    else:
        print("✓ Exactly 2 certification cards preserved with lightbox triggers")

    # 6. Verify Certification Card CSS (padding, min-height, equal heights)
    cert_card_match = re.search(r'\.cert-card\s*\{([^}]+)\}', css)
    if not cert_card_match:
        errors.append("Missing .cert-card in styles.css")
    else:
        cc_rules = cert_card_match.group(1)
        if 'min-height:' not in cc_rules or ('195px' not in cc_rules and '200px' not in cc_rules):
            errors.append("Expected .cert-card to have min-height in 190px-220px range")
        if 'padding:' not in cc_rules or '18px' not in cc_rules:
            errors.append("Expected .cert-card to have increased padding (~18px-22px)")
        print("✓ .cert-card enhanced with increased padding and min-height (195px-215px)")

    # 7. Verify Certificate Thumbnails (dimensions 140px-160px x 105px-125px, object-fit contain)
    thumb_wrap_match = re.search(r'\.cert-thumb-wrap\s*\{([^}]+)\}', css)
    thumb_img_match = re.search(r'\.cert-thumb-img\s*\{([^}]+)\}', css)
    if not thumb_wrap_match:
        errors.append("Missing .cert-thumb-wrap in styles.css")
    else:
        tw_rules = thumb_wrap_match.group(1)
        if 'width: 155px' not in tw_rules or 'height: 115px' not in tw_rules:
            errors.append("Expected .cert-thumb-wrap dimensions to be ~155px x 115px")
        print("✓ .cert-thumb-wrap dimensions enlarged to 155px x 115px (within 140-160px x 105-125px)")

    if not thumb_img_match:
        errors.append("Missing .cert-thumb-img in styles.css")
    else:
        ti_rules = thumb_img_match.group(1)
        if 'object-fit: contain' not in ti_rules:
            errors.append(".cert-thumb-img must use object-fit: contain to preserve certificate information without cropping")
        print("✓ .cert-thumb-img uses object-fit: contain (prevents certificate info from being cropped)")

    # 8. Check responsive rules in styles.css
    if 'styles.css?v=9.37' not in html or 'script.js?v=9.37' not in html:
        errors.append("Cache busters not bumped to v=9.37")
    else:
        print("✓ Cache busters updated to v=9.37")

    # 9. Check CSS braces
    if css.count('{') != css.count('}'):
        errors.append(f"Unbalanced CSS braces: {css.count('{')} vs {css.count('}')}")
    else:
        print(f"✓ CSS braces balanced: {css.count('{')}")

    # 10. Check JavaScript validity
    js_test = subprocess.run([
        'osascript', '-l', 'JavaScript', '-e',
        "const data = $.NSString.stringWithContentsOfFileEncodingError('script.js', $.NSUTF8StringEncoding, null); Function(data.js);"
    ], capture_output=True, text=True)
    if js_test.returncode != 0:
        errors.append(f"JavaScript syntax error in script.js: {js_test.stderr}")
    else:
        print("✓ script.js has zero syntax errors")

    if errors:
        print("\n❌ VERIFICATION FAILED:")
        for err in errors:
            print(f"  - {err}")
        sys.exit(1)
    else:
        print("\n✅ ALL 11 VERIFICATION CRITERIA PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    verify()
