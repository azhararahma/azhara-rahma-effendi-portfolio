import re
import sys

def verify():
    errors = []
    
    # 1. Read styles.css
    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    # Brace balance
    open_b = css.count('{')
    close_b = css.count('}')
    if open_b != close_b:
        errors.append(f"CSS brace mismatch: {open_b} open vs {close_b} close")
    else:
        print(f"✓ CSS braces balanced ({open_b} pairs)")

    # Check .project-art .art-label has white-space: nowrap
    art_label_match = re.search(r'\.project-art \.art-label\s*\{([^}]+)\}', css)
    if not art_label_match:
        errors.append("Could not find .project-art .art-label in styles.css")
    else:
        block = art_label_match.group(1)
        if 'white-space: nowrap' not in block:
            errors.append("Missing white-space: nowrap in .project-art .art-label")
        else:
            print("✓ white-space: nowrap present in .project-art .art-label")
        if 'word-break' in block:
            errors.append("Found forbidden word-break in .project-art .art-label")
        else:
            print("✓ word-break removed from .project-art .art-label")
        if "'Playfair Display', serif" not in block:
            errors.append("Missing Playfair Display serif font in .art-label")
        else:
            print("✓ Playfair Display serif font confirmed")

    # Check .art-center
    art_center_match = re.search(r'\.art-center\s*\{([^}]+)\}', css)
    if not art_center_match:
        errors.append("Could not find .art-center in styles.css")
    else:
        block = art_center_match.group(1)
        if 'width: 100%' not in block:
            errors.append("Missing width: 100% in .art-center")
        else:
            print("✓ width: 100% present in .art-center")

    # Check all 5 per-project title selectors
    expected_selectors = [
        ('.art-governance .art-label', 'ADIGOV'),
        ('.art-analytics .art-label', 'DATA BI'),
        ('.art-engineering .art-label', 'SKILLHUB'),
        ('.art-process .art-label', 'Transtrack'),
        ('.art-ux .art-label', 'iStock')
    ]
    for sel, name in expected_selectors:
        if sel in css:
            print(f"✓ Found dedicated single-line rule for {name} ({sel})")
        else:
            errors.append(f"Missing rule {sel} for {name}")

    # Check script.js for the 5 project titles
    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    expected_titles = [
        ("artText: 'ADIGOV'", 'ADIGOV'),
        ("artText: 'DATA BI'", 'DATA BI'),
        ("artText: 'SKILLHUB'", 'SKILLHUB'),
        ("artText: 'Transtrack'", 'Transtrack'),
        ("artText: 'iStock'", 'iStock')
    ]
    for needle, name in expected_titles:
        if needle in js:
            print(f"✓ Title confirmed in script.js: {name}")
        else:
            errors.append(f"Title {name} not found in script.js")

    # Check index.html cache buster
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    if 'v=9.46' in html:
        print("✓ Cache buster bumped to v=9.46 in index.html")
    else:
        errors.append("Cache buster v=9.46 not found in index.html")

    # Ensure all 10 sections are intact
    for section_id in ['home', 'about', 'education', 'experience', 'projects', 'organizations', 'skills', 'research', 'languages', 'contact']:
        if f'id="{section_id}"' in html:
            print(f"✓ Section #{section_id} intact")
        else:
            errors.append(f"Section #{section_id} missing in index.html!")

    if errors:
        print("\nERRORS:")
        for err in errors:
            print(f"  ✗ {err}")
        sys.exit(1)
    else:
        print("\nALL PHASE 9D.1 VERIFICATIONS PASSED PERFECTLY!")

if __name__ == '__main__':
    verify()
