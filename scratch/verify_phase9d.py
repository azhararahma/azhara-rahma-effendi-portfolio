import json
import re
import sys

def verify_all():
    errors = []
    
    # 1. JSON Validity
    for lang in ['en', 'id']:
        path = f'locales/{lang}.json'
        try:
            with open(path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            projects_data = data.get('projects', {})
            if 'title' not in projects_data:
                errors.append(f"Missing 'title' in {path} projects")
            if 'scriptTitle' not in projects_data:
                errors.append(f"Missing 'scriptTitle' in {path} projects")
            print(f"✓ {path} valid JSON, projects.title = {projects_data.get('title')}")
        except Exception as e:
            errors.append(f"JSON error in {path}: {e}")

    # 2. CSS Brace Balance & Specific Rules
    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()
    
    open_b = css.count('{')
    close_b = css.count('}')
    if open_b != close_b:
        errors.append(f"CSS brace mismatch: {open_b} open vs {close_b} close")
    else:
        print(f"✓ CSS braces balanced ({open_b} pairs)")

    # Verify .projects styles
    if '#0d0f12' in css.split('.projects {')[1].split('}')[0]:
        errors.append("Found #0d0f12 still in .projects rule!")
    else:
        print("✓ #0d0f12 removed from .projects rule")

    if '#52000e' in css and '#690016' in css:
        print("✓ Deep burgundy palette (#52000e, #690016) present in styles.css")
    else:
        errors.append("Missing deep burgundy palette colors in styles.css")

    if 'clamp(34px, 3.4vw, 42px)' in css:
        print("✓ Top padding clamp(34px, 3.4vw, 42px) present in .projects")
    else:
        errors.append("Missing top padding clamp(34px, 3.4vw, 42px)")

    if 'clamp(45px, 5vw, 65px)' in css:
        print("✓ Bottom padding clamp(45px, 5vw, 65px) present in .projects")
    else:
        errors.append("Missing bottom padding clamp(45px, 5vw, 65px)")

    if 'scroll-margin-top: 64px;' in css:
        print("✓ scroll-margin-top: 64px present")
    else:
        errors.append("Missing scroll-margin-top: 64px")

    # Verify heading font
    if ".proj-heading" in css and "'Playfair Display', serif" in css:
        print("✓ .proj-heading using Playfair Display serif")
    else:
        errors.append("Missing Playfair Display for .proj-heading")

    # Verify Project 02 .art-analytics
    art_analytics_block = css.split('.art-analytics {')[1].split('}')[0]
    if 'repeating-linear-gradient' in art_analytics_block or 'grid' in art_analytics_block:
        errors.append("Found repeating-linear-gradient/grid in .art-analytics")
    else:
        print("✓ .art-analytics free of repeating-linear-gradient/grid")

    # 3. HTML Verification
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    if 'v=9.45' in html:
        print("✓ Cache buster bumped to v=9.45")
    else:
        errors.append("Cache buster v=9.45 not found in index.html")

    if 'proj-heading' in html and 'WORK<br><em>PROJECTS</em>' in html:
        print("✓ WORK<br><em>PROJECTS</em> and proj-heading found in index.html")
    else:
        errors.append("Missing WORK<br><em>PROJECTS</em> or proj-heading in index.html")

    # 4. JS Verification
    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    if "artText: 'Transtrack'" in js:
        print("✓ Project 04 artText is 'Transtrack'")
    else:
        errors.append("Project 04 artText: 'Transtrack' not found in script.js")

    if "BAI11 Manage Project" in js and "COBIT 2019" in js:
        print("✓ BAI11 Manage Project and COBIT 2019 preserved in script.js")
    else:
        errors.append("BAI11 Manage Project / COBIT 2019 lost in script.js")

    # 5. Check other sections intact in index.html
    for section_id in ['home', 'about', 'education', 'experience', 'projects', 'organizations', 'skills', 'research', 'languages', 'contact']:
        if f'id="{section_id}"' in html:
            print(f"✓ Section #{section_id} intact")
        else:
            errors.append(f"Section #{section_id} missing in index.html!")

    if errors:
        print("\nERRORS ENCOUNTERED:")
        for err in errors:
            print(f"  ✗ {err}")
        sys.exit(1)
    else:
        print("\nALL PHASE 9D CHECKS PASSED PERFECTLY!")

if __name__ == '__main__':
    verify_all()
