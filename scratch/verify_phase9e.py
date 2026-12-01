import json
import re
import sys

def verify():
    errors = []

    # 1. JSON Verification
    for lang in ['en', 'id']:
        path = f'locales/{lang}.json'
        try:
            with open(path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            org_data = data.get('organizations', {})
            heading = org_data.get('heading', '')
            if '<br>' not in heading:
                errors.append(f"Expected '<br>' in {path} organizations.heading, got: {heading}")
            else:
                print(f"✓ {path} valid JSON, organizations.heading = {heading}")
        except Exception as e:
            errors.append(f"JSON error in {path}: {e}")

    # 2. CSS Verification
    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    open_b = css.count('{')
    close_b = css.count('}')
    if open_b != close_b:
        errors.append(f"CSS brace mismatch: {open_b} open vs {close_b} close")
    else:
        print(f"✓ CSS braces balanced ({open_b} pairs)")

    # Verify .organizations rule
    org_block_match = re.search(r'\.organizations,\s*\.organizations\.section-cream\s*\{([^}]+)\}', css)
    if not org_block_match:
        errors.append("Could not find .organizations, .organizations.section-cream in styles.css")
    else:
        org_block = org_block_match.group(1)
        if '#FAF6F0' not in org_block:
            errors.append("Missing warm ivory base #FAF6F0 in .organizations")
        else:
            print("✓ .organizations warm ivory base #FAF6F0 confirmed")
        if 'rgba(238, 216, 218' not in org_block:
            errors.append("Missing subtle blush glow in .organizations")
        else:
            print("✓ .organizations subtle blush glow confirmed")
        if 'clamp(34px, 3.4vw, 42px)' not in org_block:
            errors.append("Missing top padding clamp(34px, 3.4vw, 42px) in .organizations")
        else:
            print("✓ Top padding clamp(34px, 3.4vw, 42px) confirmed in .organizations")
        if 'clamp(45px, 5vw, 65px)' not in org_block:
            errors.append("Missing bottom padding clamp(45px, 5vw, 65px) in .organizations")
        else:
            print("✓ Bottom padding clamp(45px, 5vw, 65px) confirmed in .organizations")

    # Verify .org-heading typography
    org_heading_match = re.search(r'\.organizations \.display-heading,\s*\.org-heading\s*\{([^}]+)\}', css)
    if not org_heading_match:
        errors.append("Could not find .organizations .display-heading, .org-heading in styles.css")
    else:
        h_block = org_heading_match.group(1)
        expected = {
            'font-family': "'Playfair Display', serif",
            'font-size': "clamp(46px, 5vw, 86px)",
            'font-weight': "400",
            'line-height': "1.05",
            'letter-spacing': "-0.05em"
        }
        for prop, val in expected.items():
            val_match = re.search(rf'{prop}\s*:\s*([^;]+);', h_block)
            if not val_match:
                errors.append(f"Missing {prop} in .org-heading")
            elif val_match.group(1).strip() != val:
                errors.append(f"Mismatch in .org-heading {prop}: expected '{val}', got '{val_match.group(1).strip()}'")
            else:
                print(f"✓ .org-heading {prop}: {val} (Matches ABOUT ME)")

    # 3. HTML Verification
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    if 'v=9.48' in html:
        print("✓ Cache buster bumped to v=9.48 in index.html")
    else:
        errors.append("Cache buster v=9.48 not found in index.html")

    if 'ORGANIZATIONAL<br>EXPERIENCE.' in html:
        print("✓ Two-line heading ORGANIZATIONAL<br>EXPERIENCE. found in index.html")
    else:
        errors.append("Two-line heading ORGANIZATIONAL<br>EXPERIENCE. missing in index.html")

    # Verify all 6 organization cards exist in index.html
    expected_orgs = [
        ('data-org="hmsi"', 'HMSI Telkom University'),
        ('data-org="sag"', 'SAG Laboratory'),
        ('data-org="esd"', 'ESD Laboratory'),
        ('data-org="search"', 'SEARCH Telkom University'),
        ('data-org="ea-lecture"', 'Enterprise Architecture Public Lecture'),
        ('data-org="jbc"', 'Java Business Competition')
    ]
    for attr, name in expected_orgs:
        if attr in html:
            print(f"✓ Organization card preserved: {name} ({attr})")
        else:
            errors.append(f"Organization card {name} ({attr}) missing in index.html!")

    # Verify 4 filter buttons exist in index.html
    filters = ['data-org-filter="all"', 'data-org-filter="leadership"', 'data-org-filter="academic-research"', 'data-org-filter="events-committees"']
    for flt in filters:
        if flt in html:
            print(f"✓ Filter button preserved: {flt}")
        else:
            errors.append(f"Filter button {flt} missing in index.html!")

    # Verify other sections intact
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
        print("\nALL PHASE 9E VERIFICATIONS PASSED PERFECTLY!")

if __name__ == '__main__':
    verify()
