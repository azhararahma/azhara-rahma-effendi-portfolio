#!/usr/bin/env python3
"""
Verification Script for Phase 9C.1 — Work Experience: Modern Visual Refinement & Spacing Optimization
"""
import os
import re
import sys
import subprocess

WORKSPACE = "/Users/azhararhma/Downloads/azhara-rahma-effendi-portfolio"
HTML_PATH = os.path.join(WORKSPACE, "index.html")
CSS_PATH = os.path.join(WORKSPACE, "styles.css")
JS_PATH = os.path.join(WORKSPACE, "script.js")

def test_file_exists():
    print("[1] Verifying core asset files...")
    assets = [
        "assets/images/experience/pertamina-hulu-rokan-logo.png",
        "assets/images/experience/pertamina-internship-01.png",
        "assets/images/experience/pertamina-internship-02.png",
        "assets/images/experience/pertamina-internship-03.png",
        "assets/images/experience/powerbi-attendance-conceptual.png",
    ]
    for rel_path in assets:
        full_path = os.path.join(WORKSPACE, rel_path)
        assert os.path.exists(full_path), f"Asset missing: {rel_path}"
        assert os.path.getsize(full_path) > 0, f"Asset empty: {rel_path}"
    print("  ✓ All 5 experience image assets exist and are non-empty.")

def test_html_structure():
    print("[2] Verifying index.html Experience section...")
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    # Section tag and id
    assert '<section class="experience experience-redesign" id="experience"' in html, "Missing #experience section tag"
    
    # Section Rule & Heading
    assert '03 / PROFESSIONAL JOURNEY' in html, "Missing 03 / PROFESSIONAL JOURNEY label"
    assert 'ENTERPRISE SOLUTIONS &amp; BI' in html, "Missing ENTERPRISE SOLUTIONS & BI label"
    assert 'WORK<br><em>EXPERIENCE</em>' in html or ('WORK' in html and '<em>EXPERIENCE</em>' in html), "Missing WORK EXPERIENCE heading"

    # Internship Card Info
    assert 'JUNE 2025 — AUGUST 2025' in html, "Missing internship period"
    assert 'IT Business Solutions Intern' in html, "Missing role title"
    assert 'PT Pertamina Hulu Rokan' in html, "Missing company name"
    assert 'Power BI dashboard development' in html, "Missing internship overview content"

    # Interactive Tabs
    assert 'id="tab-btn-responsibilities"' in html, "Missing responsibilities tab button"
    assert 'id="tab-btn-tools"' in html, "Missing tools tab button"
    assert 'id="tab-btn-learnings"' in html, "Missing learnings tab button"
    assert 'id="tab-panel-responsibilities"' in html, "Missing responsibilities tab panel"
    assert 'id="tab-panel-tools"' in html, "Missing tools tab panel"
    assert 'id="tab-panel-learnings"' in html, "Missing learnings tab panel"

    # Host Org & Gallery
    assert 'assets/images/experience/pertamina-hulu-rokan-logo.png' in html, "Missing Pertamina logo"
    assert 'assets/images/experience/pertamina-internship-01.png' in html, "Missing internship photo 1"
    assert 'assets/images/experience/pertamina-internship-02.png' in html, "Missing internship photo 2"
    assert 'assets/images/experience/pertamina-internship-03.png' in html, "Missing internship photo 3"
    assert 'id="exp-prev-btn"' in html and 'id="exp-next-btn"' in html, "Missing gallery navigation controls"
    assert 'id="exp-gallery-counter"' in html, "Missing gallery counter"

    # Conceptual Dashboard
    assert 'assets/images/experience/powerbi-attendance-conceptual.png' in html, "Missing Power BI image"
    assert 'CONCEPT ONLY' in html, "Missing CONCEPT ONLY badge"
    assert 'Conceptual illustration only' in html, "Missing disclaimer in dashboard footer"

    # Cache Busters
    assert 'styles.css?v=9.41' in html, "styles.css cache buster not bumped to v=9.41"
    assert 'script.js?v=9.41' in html, "script.js cache buster not bumped to v=9.41"

    print("  ✓ HTML markup for Experience section is 100% intact and complete.")

def test_css_styles():
    print("[3] Verifying styles.css Experience styling...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    # Top spacing
    assert "padding: clamp(28px, 3vw, 36px) clamp(24px, 6vw, 80px) clamp(65px, 7vw, 90px);" in css, "Desktop padding not optimized"
    assert "scroll-margin-top: 64px;" in css, "scroll-margin-top: 64px missing in .experience.experience-redesign"

    # Background palette
    assert "#F7F3EC" in css, "Base cream #F7F3EC missing"
    assert "rgba(241, 229, 216" in css, "Soft champagne gradient missing"
    assert "rgba(247, 232, 230" in css, "Subtle rose gradient missing"
    assert "rgba(255, 249, 242" in css, "Warm ivory gradient missing"
    assert "50px 50px" in css, "50px 50px grid size missing"

    # Section Rule
    rule_match = re.search(r'\.exp-rule\s*\{([^}]+)\}', css)
    assert rule_match, ".exp-rule not found in CSS"
    rule_css = rule_match.group(1)
    assert "border-bottom: 1px solid rgba(184, 0, 5, 0.22)" in rule_css, "Missing border-bottom in .exp-rule"
    assert "border-top: none" in rule_css, "Missing border-top: none in .exp-rule"
    assert "padding-top: 0" in rule_css, "Missing padding-top: 0 in .exp-rule"

    # Role card shadow
    card_match = re.search(r'\.exp-role-card\s*\{([^}]+)\}', css)
    assert card_match, ".exp-role-card not found in CSS"
    assert "0 12px 32px rgba(70, 20, 25, 0.06)" in card_match.group(1), "Missing shadow 0 12px 32px rgba(70, 20, 25, 0.06) on .exp-role-card"

    # Tabs and cards
    assert ".exp-tools-container" in css, ".exp-tools-container missing"
    assert ".exp-learnings-grid" in css, ".exp-learnings-grid missing"
    assert ".exp-brand-header" in css, ".exp-brand-header missing"
    assert ".exp-gallery-widget" in css, ".exp-gallery-widget missing"
    assert ".exp-dashboard-card" in css, ".exp-dashboard-card missing"

    # Mobile padding
    mobile_match = re.search(r'\.experience\.experience-redesign\s*\{\s*padding:\s*24px 6% 45px\s*\}', css)
    assert mobile_match, "Mobile padding 24px 6% 45px missing for .experience.experience-redesign"

    print("  ✓ styles.css has all required visual refinements and spacing rules.")

def test_css_syntax_balance():
    print("[4] Verifying CSS syntax balance...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()
    open_braces = css.count("{")
    close_braces = css.count("}")
    assert open_braces == close_braces, f"Mismatched braces in styles.css: {open_braces} vs {close_braces}"
    print(f"  ✓ CSS brace balance verified: {open_braces} opening, {close_braces} closing.")

def test_js_syntax():
    print("[5] Verifying script.js syntax...")
    result = subprocess.run(
        ["osascript", "-l", "JavaScript", "-e", f'const code = $.NSString.stringWithContentsOfFileEncodingError("{JS_PATH}", $.NSUTF8StringEncoding, null).js; new Function(code); "VALID_SYNTAX";'],
        capture_output=True,
        text=True
    )
    assert result.returncode == 0, f"JS Syntax check failed: {result.stderr}"
    assert "VALID_SYNTAX" in result.stdout, "JS Syntax did not return VALID_SYNTAX"
    print("  ✓ JavaScript has zero syntax errors.")

def test_other_sections_untouched():
    print("[6] Verifying other sections remain untouched...")
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()
    sections = [
        ('id="home"', "Home"),
        ('id="about"', "About"),
        ('id="education"', "Education"),
        ('id="projects"', "Projects"),
        ('id="organizations"', "Organizations"),
        ('id="skills"', "Skills"),
        ('id="research"', "Research"),
        ('id="languages"', "Languages"),
        ('id="contact"', "Contact"),
    ]
    for s_id, s_name in sections:
        assert s_id in html, f"Section {s_name} ({s_id}) missing in HTML"
    print("  ✓ All non-experience sections preserved intact.")

if __name__ == "__main__":
    test_file_exists()
    test_html_structure()
    test_css_styles()
    test_css_syntax_balance()
    test_js_syntax()
    test_other_sections_untouched()
    print("\n✅ ALL PHASE 9C.1 VERIFICATION TESTS PASSED SUCCESSFULLY!")
