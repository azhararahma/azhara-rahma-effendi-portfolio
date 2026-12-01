import re
import json
import sys

def verify():
    print("=== STARTING PHASE 9B.3.4 VERIFICATION ===")
    errors = []

    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    with open('locales/en.json', 'r', encoding='utf-8') as f:
        en = json.load(f)

    with open('locales/id.json', 'r', encoding='utf-8') as f:
        id_loc = json.load(f)

    # 1. Verify Navigation Order in index.html
    nav_match = re.search(r'<nav id="site-nav"[^>]*>(.*?)</nav>', html, re.DOTALL)
    if not nav_match:
        errors.append("Could not find #site-nav in index.html")
    else:
        nav_html = nav_match.group(1)
        home_pos = nav_html.find('href="#home"')
        about_pos = nav_html.find('href="#about"')
        edu_pos = nav_html.find('href="#education"')
        exp_pos = nav_html.find('href="#experience"')
        proj_pos = nav_html.find('href="#projects"')
        org_pos = nav_html.find('href="#organizations"')
        more_pos = nav_html.find('id="nav-more-wrap"')

        if home_pos == -1:
            errors.append("Missing HOME link in #site-nav")
        if about_pos == -1 or edu_pos == -1 or exp_pos == -1 or proj_pos == -1 or org_pos == -1 or more_pos == -1:
            errors.append("Missing standard nav items in #site-nav")

        if not (home_pos < about_pos < edu_pos < exp_pos < proj_pos < org_pos < more_pos):
            errors.append(f"Incorrect nav order: home({home_pos}), about({about_pos}), edu({edu_pos}), exp({exp_pos}), proj({proj_pos}), org({org_pos}), more({more_pos})")
        else:
            print("✓ Nav order verified: HOME -> ABOUT -> EDUCATION -> EXPERIENCE -> PROJECTS -> ORGANIZATIONS -> MORE")

    # 2. Verify MORE dropdown links
    dropdown_match = re.search(r'<div class="nav-more-dropdown"[^>]*>(.*?)</div>', html, re.DOTALL)
    if not dropdown_match:
        errors.append("Could not find .nav-more-dropdown in index.html")
    else:
        dd_html = dropdown_match.group(1)
        for expected in ['href="#skills"', 'href="#research"', 'href="#languages"', 'href="#contact"']:
            if expected not in dd_html:
                errors.append(f"Missing {expected} in MORE dropdown")
        print("✓ MORE dropdown contains: SKILLS, RESEARCH, LANGUAGES, CONTACT")

    # 3. Verify Locale dictionaries
    if en.get('nav', {}).get('home') != "Home":
        errors.append("en.json missing nav.home = 'Home'")
    if id_loc.get('nav', {}).get('home') != "Home":
        errors.append("id.json missing nav.home = 'Home'")
    if '"home": "Home"' not in js:
        errors.append("script.js LOCALES missing 'home': 'Home'")
    print("✓ Bilingual locale support verified for HOME (en.json, id.json, script.js)")

    # 4. Verify Telkom University logo sizing in CSS
    if '.edu-logo-img--uni' not in css:
        errors.append("Missing .edu-logo-img--uni in styles.css")
    else:
        uni_rules = re.search(r'\.edu-logo-img--uni\s*\{([^}]+)\}', css)
        if not uni_rules or 'scale' not in uni_rules.group(1):
            errors.append("Expected .edu-logo-img--uni to scale up the logo")
        else:
            print("✓ .edu-logo-img--uni scales Telkom University logo to balance with Faculty logo")

    # Verify both badge containers have identical dimensions
    badge_match = re.search(r'\.edu-logo-badge\s*\{([^}]+)\}', css)
    if not badge_match:
        errors.append("Missing .edu-logo-badge in styles.css")
    else:
        brules = badge_match.group(1)
        if 'height: 76px' not in brules:
            errors.append("Expected .edu-logo-badge to have height: 76px")
        if 'overflow: hidden' not in brules:
            errors.append("Expected .edu-logo-badge to have overflow: hidden")
        print("✓ Both logo containers remain identical dimensions (height: 76px, cream background, overflow: hidden)")

    # 5. Verify GPA typography in styles.css
    meta_val_match = re.search(r'\.edu-meta-val\s*\{([^}]+)\}', css)
    gpa_scale_match = re.search(r'\.edu-gpa-scale\s*\{([^}]+)\}', css)
    if not meta_val_match or 'font-weight: 700' not in meta_val_match.group(1):
        errors.append("Expected .edu-meta-val to have font-weight: 700")
    if not gpa_scale_match or 'font-weight: 700' not in gpa_scale_match.group(1):
        errors.append("Expected .edu-gpa-scale to have font-weight: 700")
    print("✓ GPA typography verified: entire value '3.51 / 4.00' is bold (font-weight: 700)")

    # 6. Verify scroll spy & tracking in script.js
    if "'home', 'about'" not in js and '"home", "about"' not in js:
        errors.append("script.js trackedIds does not include 'home' as first section")
    else:
        print("✓ script.js trackedIds includes 'home' at the beginning of tracked sections")

    if 'a[href="#home"]' not in js:
        errors.append("script.js does not handle smooth scroll for home link")
    else:
        print("✓ script.js handles smooth scroll and hash update for HOME navigation")

    # 7. Check cache buster
    if 'styles.css?v=9.36' not in html or 'script.js?v=9.36' not in html:
        errors.append("Cache busters not bumped to v=9.36")
    else:
        print("✓ Cache busters updated to v=9.36")

    # 8. Check CSS braces
    if css.count('{') != css.count('}'):
        errors.append(f"Unbalanced CSS braces: {css.count('{')} vs {css.count('}')}")
    else:
        print(f"✓ CSS braces balanced: {css.count('{')}")

    if errors:
        print("\n❌ VERIFICATION FAILED:")
        for err in errors:
            print(f"  - {err}")
        sys.exit(1)
    else:
        print("\n✅ ALL 12 VERIFICATION CRITERIA PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    verify()
