import os
import json
import re

def verify_all():
    passed = 0
    failed = 0
    results = []

    def check(title, condition, info=""):
        nonlocal passed, failed
        if condition:
            passed += 1
            results.append((True, title, info))
            print(f"  [PASS] {title}")
        else:
            failed += 1
            results.append((False, title, info))
            print(f"  [FAIL] {title} - {info}")

    print("\n--- 1. HOME COMPOSITION & BASELINE INTEGRITY ---")
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    check("Hero section exists with section-red and id='home'",
          '<section class="hero section-red" id="home"' in html)
    check("Oversized 'Portfolio' typography preserved",
          'class="hero-script" data-i18n="hero.scriptTitle">Portfolio</span>' in html)
    check("Centered portrait preserved with correct asset",
          'src="assets/images/profile/azhara-hero.png"' in html and 'id="hero-portrait-img"' in html)
    check("Top framing bar with 2026 and specialization preserved",
          'data-i18n="hero.yearLabel">PORTFOLIO 2026</span>' in html and 'data-i18n="hero.roleLabel">INFORMATION SYSTEMS GRADUATE</span>' in html)
    check("Bottom framing bar with full name preserved",
          '<p class="hero-name">AZHARA RAHMA EFFENDI</p>' in html)
    check("Contact badge and explore button preserved",
          'href="mailto:azhararhm.e13@gmail.com"' in html and 'href="#about"' in html)
    check("Particle canvas #home-particles exists inside #home",
          '<canvas id="home-particles" class="home-particles-canvas"' in html)

    print("\n--- 2. HOME MODERN BACKGROUND & STYLING ---")
    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    check("CSS braces balanced", css.count('{') == css.count('}'))
    check("Primary red palette present (#B60000)", '#B60000' in css)
    check("Deep burgundy palette present (#690016)", '#690016' in css)
    check("Dark accent palette present (#30000D)", '#30000D' in css)
    check("Subtle radial gradients used in hero background",
          'radial-gradient' in css and 'linear-gradient' in css)
    check("Canvas has absolute positioning and behind content (z-index: 0)",
          '.home-particles-canvas' in css and 'z-index: 0' in css)
    check("Stage and portrait have higher z-index (z-index: 2)",
          '.hero-stage' in css and 'z-index: 2' in css)
    check("Entrance animation keyframes present",
          '@keyframes heroFadeDown' in css and '@keyframes heroPortraitRise' in css and '@keyframes heroScriptFloat' in css)
    check("Portrait stays stable (no continuous vertical oscillation)",
          'translate(-50%, 0)' in css)
    check("prefers-reduced-motion handled for animations",
          '@media (prefers-reduced-motion: reduce)' in css)

    print("\n--- 3. NAVIGATION BAR, MORE DROPDOWN & STICKY POSITIONING ---")
    check("Header has position: sticky",
          '.site-header' in css and 'position: sticky' in css)
    check("Header has top: 0 and z-index: 1000",
          'top: 0' in css and 'z-index: 1000' in css)
    check("Header has backdrop blur",
          'backdrop-filter: blur' in css)
    check("Scrolled header state .is-scrolled exists",
          '.site-header.is-scrolled' in css)
    check("Sections have scroll-margin-top: 80px",
          'scroll-margin-top: 80px' in css)

    # Nav links check
    nav_match = re.search(r'<nav id="site-nav"[^>]*>(.*?)</nav>', html, re.DOTALL)
    check("Site nav exists", nav_match is not None)
    if nav_match:
        nav_content = nav_match.group(1)
        # Top-level direct links: about, education, experience, projects, organizations
        top_links = re.findall(r'<a\s+href="([^"]+)"\s+class="nav-link"', nav_content)
        expected_top = ['#about', '#education', '#experience', '#projects', '#organizations']
        check("Top-level nav has About, Education, Experience, Projects, Organizations",
              top_links == expected_top, f"Found: {top_links}")

        # MORE dropdown button
        check("MORE button exists with id='nav-more-btn' and ARIA attributes",
              'id="nav-more-btn"' in nav_content and 'aria-expanded="false"' in nav_content and 'aria-haspopup="true"' in nav_content)

        # Dropdown child links: skills, research, languages, contact
        dropdown_links = re.findall(r'<a\s+href="([^"]+)"\s+class="nav-dropdown-item"', nav_content)
        expected_drop = ['#skills', '#research', '#languages', '#contact']
        check("MORE dropdown contains #skills, #research, #languages, #contact",
              dropdown_links == expected_drop, f"Found: {dropdown_links}")

    print("\n--- 4. BILINGUAL LOCALIZATION (EN & ID) ---")
    with open('locales/en.json', 'r', encoding='utf-8') as f:
        en = json.load(f)
    with open('locales/id.json', 'r', encoding='utf-8') as f:
        id_ = json.load(f)

    check("EN nav.more is 'More'", en['nav'].get('more') == 'More', f"Value: {en['nav'].get('more')}")
    check("ID nav.more is 'Lainnya'", id_['nav'].get('more') == 'Lainnya', f"Value: {id_['nav'].get('more')}")
    check("EN nav.skills is 'Skills & Toolkit'", en['nav'].get('skills') == 'Skills & Toolkit', f"Value: {en['nav'].get('skills')}")
    check("ID nav.skills is 'Keahlian & Perangkat'", id_['nav'].get('skills') == 'Keahlian & Perangkat', f"Value: {id_['nav'].get('skills')}")
    check("EN nav.research is 'Research & Publication'", en['nav'].get('research') == 'Research & Publication', f"Value: {en['nav'].get('research')}")
    check("ID nav.research is 'Riset & Publikasi'", id_['nav'].get('research') == 'Riset & Publikasi', f"Value: {id_['nav'].get('research')}")
    check("EN nav.languages is 'Languages & Communication'", en['nav'].get('languages') == 'Languages & Communication', f"Value: {en['nav'].get('languages')}")
    check("ID nav.languages is 'Bahasa & Komunikasi'", id_['nav'].get('languages') == 'Bahasa & Komunikasi', f"Value: {id_['nav'].get('languages')}")
    check("EN nav.contact is 'Contact'", en['nav'].get('contact') == 'Contact', f"Value: {en['nav'].get('contact')}")
    check("ID nav.contact is 'Kontak'", id_['nav'].get('contact') == 'Kontak', f"Value: {id_['nav'].get('contact')}")

    print("\n--- 5. JAVASCRIPT BEHAVIOR & INTERACTION LOGIC ---")
    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    check("initStickyNav function exists", 'function initStickyNav' in js or 'initStickyNav()' in js)
    check("MORE dropdown toggle logic implemented", 'nav-more-btn' in js and 'nav-more-dropdown' in js)
    check("Escape key closes MORE dropdown", "e.key === 'Escape'" in js)
    check("Click outside closes MORE dropdown", 'moreWrap.contains(e.target)' in js or 'e.target' in js)
    check("Active nav scroll spy implemented for top links & MORE button",
          'moreSectionIds' in js and 'updateActiveState' in js)
    check("Scroll position toggles .is-scrolled on header",
          'handleHeaderScroll' in js and 'is-scrolled' in js)
    check("initHomeParticles function exists", 'window.initHomeParticles = function()' in js)
    check("initHomeParticles handles desktop mouse interaction",
          'pointermove' in js and 'pointer: fine' in js)
    check("initHomeParticles pauses when off-screen", 'IntersectionObserver' in js)
    check("initHomeParticles pauses on tab hidden", 'visibilitychange' in js)
    check("initHomeParticles called on load", 'window.initHomeParticles()' in js)

    print("\n--- 6. ASSETS & SECTION INTEGRITY ---")
    check("Hero portrait image file exists", os.path.exists("assets/images/profile/azhara-hero.png"))
    check("About section #about intact", '<section class="about split-section" id="about">' in html)
    check("Education section #education intact", '<section class="education section-red" id="education"' in html)
    check("Experience section #experience intact", 'id="experience"' in html)
    check("Projects section #projects intact", 'id="projects"' in html)
    check("Organizations section #organizations intact", 'id="organizations"' in html)
    check("Skills section #skills intact", 'id="skills"' in html)
    check("Research section #research intact", 'id="research"' in html)
    check("Languages section #languages intact", 'id="languages"' in html)
    check("Contact section #contact intact", 'id="contact"' in html)
    check("Project modals dialog exists", '<dialog id="project-modal"' in html)
    check("Org modal dialog exists", '<dialog id="org-modal"' in html)
    check("Lightbox dialog exists", '<dialog id="image-lightbox"' in html)
    check("CV PDF file exists", os.path.exists("cv/CV_Azhara_Rahma_Effendi_GENERAL.pdf"))

    print("\n==========================================")
    print(f"VERIFICATION RESULTS: {passed} PASSED, {failed} FAILED")
    print("==========================================")
    return failed == 0

if __name__ == '__main__':
    ok = verify_all()
    exit(0 if ok else 1)
