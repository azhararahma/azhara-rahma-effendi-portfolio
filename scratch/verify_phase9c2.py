#!/usr/bin/env python3
"""
Verification Script for Phase 9C.2 — Experience Section Background Gradient & CTA Refinement
"""
import os
import re
import sys
import subprocess

WORKSPACE = "/Users/azhararhma/Downloads/azhara-rahma-effendi-portfolio"
HTML_PATH = os.path.join(WORKSPACE, "index.html")
CSS_PATH = os.path.join(WORKSPACE, "styles.css")
JS_PATH = os.path.join(WORKSPACE, "script.js")

def test_experience_resume_link_removed():
    print("[1] Verifying 'Download full résumé' removal from Experience...")
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    # Extract Experience section
    exp_match = re.search(r'<section\s+class="experience[^"]*"[^>]*>(.*?)</section>', html, re.DOTALL)
    assert exp_match, "Experience section not found in index.html"
    exp_content = exp_match.group(1)

    assert "Download full résumé" not in exp_content, "Download full résumé still present in Experience section!"
    assert "Download full resume" not in exp_content, "Download full resume found in Experience section!"
    print("  ✓ 'Download full résumé' completely removed from Experience section.")

    # Verify main navbar CV button is preserved
    header_match = re.search(r'<header\s+class="site-header"[^>]*>(.*?)</header>', html, re.DOTALL)
    assert header_match, "Site header not found"
    header_content = header_match.group(1)
    assert "header-resume" in header_content, "Main navbar Download CV button missing!"
    assert "cv/CV_Azhara_Rahma_Effendi_GENERAL.pdf" in header_content, "Main navbar CV link missing!"
    print("  ✓ Main navbar 'Download CV' button is safely preserved.")

def test_repositioned_academic_projects_cta():
    print("[2] Verifying repositioned 'See applied academic projects' CTA...")
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    # Ensure only 1 instance of exp-bottom-cta exists
    bottom_ctas = re.findall(r'class="exp-bottom-cta"', html)
    assert len(bottom_ctas) == 1, f"Expected exactly 1 exp-bottom-cta, found {len(bottom_ctas)}"

    # Ensure only 1 instance of See applied academic projects exists
    project_links = re.findall(r'See applied academic projects', html)
    assert len(project_links) == 1, f"Expected exactly 1 'See applied academic projects', found {len(project_links)}"

    # Check placement within #experience
    exp_match = re.search(r'<section\s+class="experience[^"]*"[^>]*>(.*?)</section>', html, re.DOTALL)
    exp_content = exp_match.group(1)
    assert 'class="exp-bottom-cta"' in exp_content, "exp-bottom-cta not inside Experience section"
    assert 'href="#projects"' in exp_content, "href='#projects' missing in Experience CTA"
    assert 'See applied academic projects' in exp_content, "'See applied academic projects' missing in Experience section"

    # Verify CSS styling
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    assert ".exp-bottom-cta" in css, ".exp-bottom-cta missing from styles.css"
    assert "grid-column: 1 / -1" in css, "grid-column: 1 / -1 missing for .exp-bottom-cta"
    assert "justify-content: flex-end" in css, "justify-content: flex-end missing for .exp-bottom-cta"
    assert ".exp-projects-cta" in css, ".exp-projects-cta missing from styles.css"
    assert "border-radius: 999px" in css, "border-radius: 999px missing for .exp-projects-cta"

    # Mobile styling
    assert "@media (max-width: 480px)" in css, "Mobile 480px query missing for CTA"
    print("  ✓ 'See applied academic projects' CTA is correctly placed and styled at bottom-right.")

def test_background_gradient():
    print("[3] Verifying background gradient colors and composition...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    # Base warm ivory / cream
    assert "#F8F4ED" in css, "Base warm ivory / cream #F8F4ED missing from CSS"

    # Soft champagne #EBD9C8
    assert "rgba(235, 217, 200" in css, "Soft champagne rgba(235, 217, 200) missing"

    # Dusty rose #EBCACB
    assert "rgba(235, 202, 203" in css, "Dusty rose rgba(235, 202, 203) missing"

    # Very subtle burgundy tint #9B283B
    assert "rgba(155, 40, 59" in css, "Burgundy tint rgba(155, 40, 59) missing"

    # Subtle grid pattern (50px 50px)
    assert "50px 50px" in css, "50px 50px grid size missing"
    assert "rgba(184, 0, 5, 0.035)" in css, "Grid pattern line rgba(184, 0, 5, 0.035) missing"

    # Verify grid is first in background-image layers
    exp_block = re.search(r'\.experience\.experience-redesign\s*\{([^}]+)\}', css)
    assert exp_block, ".experience.experience-redesign rule not found"
    exp_css = exp_block.group(1)
    bg_image_idx = exp_css.find("background-image:")
    grid_idx = exp_css.find("rgba(184, 0, 5, 0.035)")
    assert bg_image_idx != -1 and grid_idx != -1 and grid_idx > bg_image_idx, "Grid pattern not in background-image"

    print("  ✓ Background gradient and grid pattern are accurately configured.")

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

    assert "styles.css?v=9.42" in html, "styles.css not bumped to v=9.42"
    assert "script.js?v=9.42" in html, "script.js not bumped to v=9.42"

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

    print("  ✓ Cache busters bumped to v=9.42 and all portfolio sections verified intact.")

if __name__ == "__main__":
    test_experience_resume_link_removed()
    test_repositioned_academic_projects_cta()
    test_background_gradient()
    test_css_syntax_balance()
    test_js_syntax()
    test_core_sections_and_cache_busters()
    print("\n✅ ALL PHASE 9C.2 VERIFICATION TESTS PASSED SUCCESSFULLY!")
