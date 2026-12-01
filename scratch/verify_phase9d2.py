import re
import sys

def verify():
    errors = []

    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    # 1. Brace balance
    open_b = css.count('{')
    close_b = css.count('}')
    if open_b != close_b:
        errors.append(f"CSS brace mismatch: {open_b} open vs {close_b} close")
    else:
        print(f"✓ CSS braces balanced ({open_b} pairs)")

    # 2. Extract .display-heading reference block
    display_heading_match = re.search(r'\.display-heading\s*\{([^}]+)\}', css)
    if not display_heading_match:
        errors.append("Could not find .display-heading in styles.css")
    else:
        dh_block = display_heading_match.group(1)
        print("✓ ABOUT ME reference (.display-heading):")
        for prop in ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing']:
            val = re.search(rf'{prop}\s*:\s*([^;]+);', dh_block)
            if val:
                print(f"    {prop}: {val.group(1).strip()}")
            else:
                errors.append(f"Missing {prop} in .display-heading")

    # 3. Verify .exp-heading matches .display-heading
    exp_heading_match = re.search(r'\.exp-heading\s*\{([^}]+)\}', css)
    if not exp_heading_match:
        errors.append("Could not find .exp-heading in styles.css")
    else:
        exp_block = exp_heading_match.group(1)
        print("✓ WORK EXPERIENCE (.exp-heading):")
        expected_exp = {
            'font-family': "'Playfair Display', serif",
            'font-size': "clamp(46px, 5vw, 86px)",
            'font-weight': "400",
            'line-height': "1.05",
            'letter-spacing': "-0.05em",
            'color': "#191818"
        }
        for prop, expected_val in expected_exp.items():
            val_match = re.search(rf'{prop}\s*:\s*([^;]+);', exp_block)
            if not val_match:
                errors.append(f"Missing {prop} in .exp-heading")
            elif val_match.group(1).strip() != expected_val:
                errors.append(f"Mismatch in .exp-heading {prop}: expected '{expected_val}', got '{val_match.group(1).strip()}'")
            else:
                print(f"    {prop}: {expected_val} (MATCH)")

    # Check .exp-heading em
    exp_em_match = re.search(r'\.exp-heading em\s*\{([^}]+)\}', css)
    if not exp_em_match:
        errors.append("Could not find .exp-heading em in styles.css")
    else:
        em_block = exp_em_match.group(1)
        if '#be0005' not in em_block:
            errors.append("Missing #be0005 in .exp-heading em")
        else:
            print("    em color: #be0005 (italic preserved)")

    # 4. Verify .proj-heading matches .display-heading
    proj_heading_match = re.search(r'\.proj-heading,\s*\.proj-script\s*\{([^}]+)\}', css)
    if not proj_heading_match:
        errors.append("Could not find .proj-heading, .proj-script in styles.css")
    else:
        proj_block = proj_heading_match.group(1)
        print("✓ WORK PROJECTS (.proj-heading):")
        expected_proj = {
            'font-family': "'Playfair Display', serif",
            'font-size': "clamp(46px, 5vw, 86px)",
            'font-weight': "400",
            'line-height': "1.05",
            'letter-spacing': "-0.05em",
            'color': "#ffffff"
        }
        for prop, expected_val in expected_proj.items():
            val_match = re.search(rf'{prop}\s*:\s*([^;]+);', proj_block)
            if not val_match:
                errors.append(f"Missing {prop} in .proj-heading")
            elif val_match.group(1).strip() != expected_val:
                errors.append(f"Mismatch in .proj-heading {prop}: expected '{expected_val}', got '{val_match.group(1).strip()}'")
            else:
                print(f"    {prop}: {expected_val} (MATCH)")

    # Check .proj-heading em
    proj_em_match = re.search(r'\.proj-heading em,\s*\.proj-script em\s*\{([^}]+)\}', css)
    if not proj_em_match:
        errors.append("Could not find .proj-heading em, .proj-script em in styles.css")
    else:
        em_block = proj_em_match.group(1)
        if '#ff9187' not in em_block:
            errors.append("Missing #ff9187 in .proj-heading em")
        else:
            print("    em color: #ff9187 (italic preserved)")

    # 5. Verify HTML layout preservation
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    if 'WORK<br><em>EXPERIENCE</em>' in html:
        print("✓ WORK<br><em>EXPERIENCE</em> two-line layout preserved in index.html")
    else:
        errors.append("WORK<br><em>EXPERIENCE</em> layout changed in index.html")

    if 'WORK<br><em>PROJECTS</em>' in html:
        print("✓ WORK<br><em>PROJECTS</em> two-line layout preserved in index.html")
    else:
        errors.append("WORK<br><em>PROJECTS</em> layout changed in index.html")

    # 6. Check cache buster
    if 'v=9.47' in html:
        print("✓ Cache buster bumped to v=9.47 in index.html")
    else:
        errors.append("Cache buster v=9.47 not found in index.html")

    # 7. Check all 10 portfolio sections remain intact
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
        print("\nALL PHASE 9D.2 TYPOGRAPHY VERIFICATIONS PASSED PERFECTLY!")

if __name__ == '__main__':
    verify()
