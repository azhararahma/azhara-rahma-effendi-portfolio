#!/usr/bin/env python3
"""
Verification Script for Phase 9C.3 — Experience Section: Bottom Spacing & CTA Alignment Fix
"""
import os
import re
import sys
import subprocess

WORKSPACE = "/Users/azhararhma/Downloads/azhara-rahma-effendi-portfolio"
HTML_PATH = os.path.join(WORKSPACE, "index.html")
CSS_PATH = os.path.join(WORKSPACE, "styles.css")
JS_PATH = os.path.join(WORKSPACE, "script.js")

def test_bottom_spacing_reduced():
    print("[1] Verifying reduced bottom spacing in styles.css...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    # Verify reduced section bottom padding
    assert "clamp(32px, 3.5vw, 44px)" in css, "Reduced bottom padding clamp(32px, 3.5vw, 44px) not found in .experience.experience-redesign"
    assert "clamp(65px, 7vw, 90px)" not in css, "Old oversized bottom padding clamp(65px, 7vw, 90px) is still present!"

    # Verify spacing breakdown in .exp-bottom-cta
    cta_block = re.search(r'\.exp-bottom-cta\s*\{([^}]+)\}', css)
    assert cta_block, ".exp-bottom-cta block not found in CSS"
    cta_css = cta_block.group(1)
    assert "margin-top: clamp(32px, 3.2vw, 44px)" in cta_css, "Main content to divider margin-top missing or incorrect"
    assert "padding-top: clamp(16px, 1.8vw, 22px)" in cta_css, "Divider to CTA padding-top missing or incorrect"
    assert "border-top: 1px solid rgba(184, 0, 5, 0.12)" in cta_css, "Bottom divider border-top missing"

    # Mobile padding
    assert ".experience.experience-redesign{padding:24px 6% 32px}" in css, "Mobile padding with reduced bottom spacing (32px) missing"

    print("  ✓ Bottom spacing is substantially reduced and adheres to the 32px–48px / 16px–24px / 32px–48px guidelines.")

def test_cta_left_alignment():
    print("[2] Verifying left alignment of 'See applied academic projects' CTA...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    # Desktop alignment
    cta_block = re.search(r'\.exp-bottom-cta\s*\{([^}]+)\}', css)
    assert cta_block, ".exp-bottom-cta block not found"
    cta_css = cta_block.group(1)
    assert "justify-content: flex-start;" in cta_css, "Desktop .exp-bottom-cta must have justify-content: flex-start"
    assert "justify-content: flex-end" not in cta_css, "Old justify-content: flex-end still present in desktop .exp-bottom-cta"

    # Mobile alignment
    mobile_rule = re.search(r'\.exp-bottom-cta\{([^}]+)\}', css[css.find("@media(max-width:720px)"):])
    assert mobile_rule, "Mobile .exp-bottom-cta rule not found in @media(max-width:720px)"
    mobile_cta_css = mobile_rule.group(1)
    assert "justify-content:flex-start" in mobile_cta_css, "Mobile .exp-bottom-cta must have justify-content:flex-start"
    assert "justify-content:flex-end" not in mobile_cta_css, "Mobile still has justify-content:flex-end!"

    # HTML verification
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    exp_match = re.search(r'<section\s+class="experience[^"]*"[^>]*>(.*?)</section>', html, re.DOTALL)
    assert exp_match, "Experience section missing"
    exp_content = exp_match.group(1)
    assert 'class="exp-bottom-cta"' in exp_content, "exp-bottom-cta container missing in Experience"
    assert 'class="exp-projects-cta"' in exp_content, "exp-projects-cta missing in Experience"
    assert 'href="#projects"' in exp_content, "href='#projects' missing in CTA"
    assert 'See applied academic projects' in exp_content, "CTA text missing"
    assert 'class="exp-cta-arrow"' in exp_content, "CTA arrow missing"

    print("  ✓ CTA is aligned to the bottom-left of the Experience section across all screen sizes.")

def test_background_and_grid_integrity():
    print("[3] Verifying background gradient and grid pattern...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    assert "#F8F4ED" in css, "Base color #F8F4ED missing"
    assert "rgba(235, 217, 200" in css, "Soft champagne accent missing"
    assert "rgba(235, 202, 203" in css, "Dusty rose accent missing"
    assert "rgba(155, 40, 59" in css, "Burgundy tint accent missing"
    assert "50px 50px" in css, "50px 50px grid pattern missing"

    print("  ✓ Background gradient and grid pattern are fully intact.")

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

def test_core_sections_and_cache_busters():
    print("[6] Verifying cache busters and all sections...")
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    assert "styles.css?v=9.43" in html, "styles.css not bumped to v=9.43"
    assert "script.js?v=9.43" in html, "script.js not bumped to v=9.43"

    sections = [
        ('id="home"', "Home"),
        ('id="about"', "About"),
        ('id="education"', "Education"),
        ('id="experience"', "Experience"),
        ('id="projects"', "Projects"),
        ('id="organizations"', "Organizations"),
        ('id="skills"', "Skills"),
        ('id="research"', "Research"),
        ('id="languages"', "Languages"),
        ('id="contact"', "Contact"),
    ]
    for s_id, s_name in sections:
        assert s_id in html, f"Section {s_name} ({s_id}) missing in HTML"

    # Experience details preserved
    assert "IT Business Solutions Intern" in html, "Role missing"
    assert "PT Pertamina Hulu Rokan" in html, "Company missing"
    assert "tab-btn-responsibilities" in html, "Tab 1 missing"
    assert "tab-btn-tools" in html, "Tab 2 missing"
    assert "tab-btn-learnings" in html, "Tab 3 missing"
    assert "pertamina-internship-01.png" in html, "Photo 1 missing"
    assert "pertamina-internship-02.png" in html, "Photo 2 missing"
    assert "pertamina-internship-03.png" in html, "Photo 3 missing"
    assert "powerbi-attendance-conceptual.png" in html, "Dashboard image missing"
    assert "CONCEPT ONLY" in html, "Concept-only badge missing"

    print("  ✓ Cache busters bumped to v=9.43 and all portfolio sections verified intact.")

if __name__ == "__main__":
    test_bottom_spacing_reduced()
    test_cta_left_alignment()
    test_background_and_grid_integrity()
    test_css_syntax_balance()
    test_js_syntax()
    test_core_sections_and_cache_busters()
    print("\n✅ ALL PHASE 9C.3 VERIFICATION TESTS PASSED SUCCESSFULLY!")
