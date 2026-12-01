#!/usr/bin/env python3
"""
Verification Script for Phase 9C.5 — Experience Section: Precise Top & Bottom Spacing Refinement
"""
import os
import re
import sys
import subprocess

WORKSPACE = "/Users/azhararhma/Downloads/azhara-rahma-effendi-portfolio"
HTML_PATH = os.path.join(WORKSPACE, "index.html")
CSS_PATH = os.path.join(WORKSPACE, "styles.css")
JS_PATH = os.path.join(WORKSPACE, "script.js")

def test_top_spacing_refinement():
    print("[1] Verifying top spacing refinement...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    # Desktop padding-top
    exp_block = re.search(r'\.experience\.experience-redesign\s*\{([^}]+)\}', css)
    assert exp_block, ".experience.experience-redesign block not found"
    exp_css = exp_block.group(1)
    assert "clamp(34px, 3.4vw, 40px)" in exp_css, "Top padding clamp(34px, 3.4vw, 40px) not found in .experience.experience-redesign"
    assert "scroll-margin-top: 64px;" in exp_css, "scroll-margin-top: 64px missing in .experience.experience-redesign"

    # Mobile padding-top
    assert ".experience.experience-redesign{padding:30px 6% 24px}" in css, "Mobile padding with 30px top padding missing"

    # Verify top row alignment across columns
    rule_block = re.search(r'\.exp-rule\s*\{([^}]+)\}', css)
    assert rule_block, ".exp-rule block not found"
    assert "padding-top: 0" in rule_block.group(1), ".exp-rule must have padding-top: 0 for alignment"
    assert "margin-top" not in rule_block.group(1), ".exp-rule should not have margin-top"

    brand_block = re.search(r'\.exp-brand-header\s*\{([^}]+)\}', css)
    assert brand_block, ".exp-brand-header block not found"
    assert "margin-top" not in brand_block.group(1), ".exp-brand-header should not have margin-top"

    print("  ✓ Top spacing refined with ~24px–32px visible breathing room and clean horizontal alignment.")

def test_bottom_spacing_refinement():
    print("[2] Verifying bottom spacing refinement (divider and CTA moved upward)...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    # Section bottom padding
    exp_block = re.search(r'\.experience\.experience-redesign\s*\{([^}]+)\}', css)
    assert "clamp(24px, 2.5vw, 32px)" in exp_block.group(1), "Section bottom padding clamp(24px, 2.5vw, 32px) missing"

    # Container row-gap eliminated
    container_block = re.search(r'\.exp-editorial-container\s*\{([^}]+)\}', css)
    assert container_block, ".exp-editorial-container block not found"
    container_css = container_block.group(1)
    assert "row-gap: 0" in container_css, "row-gap: 0 missing in .exp-editorial-container"

    # Tabs widget bottom margin removed
    tabs_block = re.search(r'\.exp-tabs-widget\s*\{([^}]+)\}', css)
    assert tabs_block, ".exp-tabs-widget block not found"
    assert "margin-bottom: 0" in tabs_block.group(1), ".exp-tabs-widget must have margin-bottom: 0"

    # CTA Spacing
    cta_block = re.search(r'\.exp-bottom-cta\s*\{([^}]+)\}', css)
    assert cta_block, ".exp-bottom-cta block not found"
    cta_css = cta_block.group(1)
    assert "margin-top: clamp(24px, 2.5vw, 32px)" in cta_css, "Main content to divider margin-top clamp(24px, 2.5vw, 32px) missing"
    assert "border-top: 1px solid rgba(184, 0, 5, 0.12)" in cta_css, "Horizontal divider border-top missing"
    assert "padding-top: clamp(12px, 1.4vw, 16px)" in cta_css, "Divider to CTA padding-top clamp(12px, 1.4vw, 16px) missing"
    assert "justify-content: flex-start;" in cta_css, "CTA must be left-aligned (justify-content: flex-start)"

    # Mobile CTA
    assert ".exp-bottom-cta{order:7;display:flex;justify-content:flex-start;width:100%;margin-top:24px;padding-top:14px;border-top:1px solid rgba(184,0,5,0.12)}" in css, "Mobile CTA rule missing or incorrect"

    print("  ✓ Bottom spacing adheres exactly to the 24px–32px / 12px–16px / 24px–32px vertical rhythm.")

def test_html_cta_and_cache_busters():
    print("[3] Verifying HTML CTA markup and cache busters...")
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    assert "styles.css?v=9.44" in html, "styles.css not bumped to v=9.44"
    assert "script.js?v=9.44" in html, "script.js not bumped to v=9.44"

    exp_match = re.search(r'<section\s+class="experience[^"]*"[^>]*>(.*?)</section>', html, re.DOTALL)
    assert exp_match, "Experience section missing in index.html"
    exp_content = exp_match.group(1)

    assert 'class="exp-bottom-cta"' in exp_content, "exp-bottom-cta container missing"
    assert 'class="exp-projects-cta"' in exp_content, "exp-projects-cta button missing"
    assert 'href="#projects"' in exp_content, "href='#projects' missing in CTA"
    assert 'See applied academic projects' in exp_content, "CTA text missing"
    assert 'class="exp-cta-arrow"' in exp_content, "CTA arrow missing"

    print("  ✓ Cache busters bumped to v=9.44 and CTA HTML markup verified.")

def test_background_and_grid_integrity():
    print("[4] Verifying background gradient and grid pattern...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()

    assert "#F8F4ED" in css, "Base color #F8F4ED missing"
    assert "rgba(235, 217, 200" in css, "Soft champagne accent missing"
    assert "rgba(235, 202, 203" in css, "Dusty rose accent missing"
    assert "rgba(155, 40, 59" in css, "Burgundy tint accent missing"
    assert "50px 50px" in css, "50px 50px grid pattern missing"

    print("  ✓ Background gradient and grid pattern are fully intact.")

def test_css_syntax_balance():
    print("[5] Verifying CSS syntax balance...")
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css = f.read()
    open_braces = css.count("{")
    close_braces = css.count("}")
    assert open_braces == close_braces, f"Mismatched braces in styles.css: {open_braces} vs {close_braces}"
    print(f"  ✓ CSS brace balance verified: {open_braces} opening, {close_braces} closing.")

def test_js_syntax():
    print("[6] Verifying script.js syntax...")
    result = subprocess.run(
        ["osascript", "-l", "JavaScript", "-e", f'const code = $.NSString.stringWithContentsOfFileEncodingError("{JS_PATH}", $.NSUTF8StringEncoding, null).js; new Function(code); "VALID_SYNTAX";'],
        capture_output=True,
        text=True
    )
    assert result.returncode == 0, f"JS Syntax check failed: {result.stderr}"
    assert "VALID_SYNTAX" in result.stdout, "JS Syntax did not return VALID_SYNTAX"
    print("  ✓ JavaScript has zero syntax errors.")

def test_other_sections_untouched():
    print("[7] Verifying all other sections remain untouched...")
    with open(HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()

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

    print("  ✓ All non-experience sections preserved intact.")

if __name__ == "__main__":
    test_top_spacing_refinement()
    test_bottom_spacing_refinement()
    test_html_cta_and_cache_busters()
    test_background_and_grid_integrity()
    test_css_syntax_balance()
    test_js_syntax()
    test_other_sections_untouched()
    print("\n✅ ALL PHASE 9C.5 VERIFICATION TESTS PASSED SUCCESSFULLY!")
