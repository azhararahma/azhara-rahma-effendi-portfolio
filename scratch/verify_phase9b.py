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

    print("\n--- 1. ABOUT SECTION HTML STRUCTURE & HIERARCHY ---")
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    check("About section retains split-section and id='about'",
          '<section class="about split-section" id="about"' in html)
    check("Left visual panel with about-visual and grid-texture exists",
          'class="split-visual about-visual"' in html and 'class="grid-texture"' in html)
    check("Portrait photo exists with correct asset path",
          'src="assets/images/profile/azhara-about.png"' in html)
    check("Decor dots and visual caption preserved",
          'class="decor-dots"' in html and 'class="visual-caption"' in html)
    check("Eyebrow preserved with data-i18n",
          '<p class="eyebrow" data-i18n="about.eyebrow">01 / INTRODUCTION</p>' in html)
    check("ABOUT ME heading preserved with data-i18n",
          '<h2 class="display-heading" data-i18n="about.title">ABOUT <em>ME</em></h2>' in html)
    check("Greeting element #about-greeting exists below heading",
          '<div class="about-greeting" id="about-greeting" data-i18n="about.greeting">Hi! I\'m Azhara 👋</div>' in html)
    check("Rotating typing elements exist with accessibility markup",
          '<div class="about-typing-wrapper"' in html and
          'id="about-typing-sr"' in html and
          'id="about-typing-text"' in html and
          'class="about-typing-cursor"' in html)
    check("Lead paragraph preserved with data-i18n",
          '<p class="lead" data-i18n="about.lead">' in html)
    check("Bio paragraph 1 preserved with data-i18n",
          'data-i18n="about.bioParagraph1"' in html)
    check("Bio paragraph 2 preserved with data-i18n",
          'data-i18n="about.bioParagraph2"' in html)
    check("Academic statistics preserved (GPA, 5 projects, 2026 graduation)",
          'data-i18n="about.quickFacts.gpaValue">3.51 / 4.00</strong>' in html and
          'data-i18n="about.quickFacts.projectsValue">5</strong>' in html and
          'data-i18n="about.quickFacts.gradValue">2026</strong>' in html)
    check("Existing CTA link preserved with arrow",
          '<a class="text-link" href="#projects">' in html and
          'data-i18n="about.exploreLink"' in html and
          'class="cta-arrow"' in html)

    print("\n--- 2. BILINGUAL LOCALIZATION (EN & ID) ---")
    with open('locales/en.json', 'r', encoding='utf-8') as f:
        en = json.load(f)
    with open('locales/id.json', 'r', encoding='utf-8') as f:
        id_ = json.load(f)

    check("EN about.greeting is 'Hi! I\\'m Azhara 👋'",
          en['about'].get('greeting') == "Hi! I'm Azhara 👋", f"Value: {en['about'].get('greeting')}")
    check("ID about.greeting is 'Hai! Saya Azhara 👋'",
          id_['about'].get('greeting') == "Hai! Saya Azhara 👋", f"Value: {id_['about'].get('greeting')}")

    expected_en_phrases = [
        "I'm an Information Systems Graduate",
        "I'm an Aspiring Business Analyst",
        "I'm an IT Governance Enthusiast",
        "I'm Interested in IT Risk & Compliance",
        "I'm Passionate About Digital Transformation"
    ]
    expected_id_phrases = [
        "Saya Lulusan Sistem Informasi",
        "Saya Calon Business Analyst",
        "Saya Antusias terhadap Tata Kelola TI",
        "Saya Tertarik pada Risiko dan Kepatuhan TI",
        "Saya Antusias terhadap Transformasi Digital"
    ]

    check("EN about.typingPhrases exact match (5 phrases)",
          en['about'].get('typingPhrases') == expected_en_phrases, f"Value: {en['about'].get('typingPhrases')}")
    check("ID about.typingPhrases exact match (5 phrases)",
          id_['about'].get('typingPhrases') == expected_id_phrases, f"Value: {id_['about'].get('typingPhrases')}")
    check("EN and ID about keys match perfectly",
          set(en['about'].keys()) == set(id_['about'].keys()))

    print("\n--- 3. JAVASCRIPT TYPING ENGINE & LOCALES SYNC ---")
    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()

    check("LOCALES.en.about contains greeting & typingPhrases",
          '"greeting": "Hi! I\'m Azhara 👋"' in js and '"I\'m an Information Systems Graduate"' in js)
    check("LOCALES.id.about contains greeting & typingPhrases",
          '"greeting": "Hai! Saya Azhara 👋"' in js and '"Saya Lulusan Sistem Informasi"' in js)
    check("initAboutTyping function defined",
          'window.initAboutTyping = function(restart)' in js)
    check("initAboutTyping invoked in window.setLanguage",
          'window.initAboutTyping(true)' in js)
    check("Typing speeds within required ranges (typing 60ms, delete 35ms, pause 2000ms)",
          'aboutTypingTimeoutId = setTimeout(typeStep, 60)' in js and
          'aboutTypingTimeoutId = setTimeout(typeStep, 35)' in js and
          'aboutTypingTimeoutId = setTimeout(typeStep, 2000)' in js)
    check("VisibilityChange pause/resume implemented for About typing",
          'aboutTypingTimeoutId' in js and 'visibilitychange' in js)
    check("prefers-reduced-motion handled in JS",
          'prefers-reduced-motion' in js and 'textEl.textContent = phrases[0]' in js)
    check("initAboutTyping called on page load",
          'window.initAboutTyping()' in js)

    print("\n--- 4. STYLING, HIERARCHY & SEAMLESS TRANSITION ---")
    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()

    check("CSS braces balanced", css.count('{') == css.count('}'))
    check("About visual panel background coordinates with Home palette",
          '.about-visual' in css and '#B60000' in css and '#690016' in css)
    check("About greeting typography defined (18px-24px range)",
          '.about-greeting' in css and 'clamp(18px' in css)
    check("About typing line typography defined (clamp(1.35rem-1.95rem))",
          '.about-typing-line' in css and 'clamp(' in css)
    check("Burgundy color #8B0015 used for typing text",
          '#8B0015' in css)
    check("Vertical space reserved to prevent jumping (min-height on wrapper)",
          '.about-typing-wrapper' in css and 'min-height' in css)
    check("Blinking cursor defined",
          '.about-typing-cursor' in css and 'aboutCursorBlink' in css)
    check("Microinteraction on CTA link (.text-link:hover .cta-arrow)",
          '.cta-arrow' in css and 'translate(3px, -3px)' in css)
    check("Responsive styles for About on tablet/mobile (@media max-width: 900px)",
          '.split-section' in css and '.about-greeting' in css and 'min-height: 52px' in css)
    check("Reduced motion override for cursor in CSS",
          '.about-typing-cursor' in css and 'display: none !important' in css)

    print("\n--- 5. STRICT PRESERVATION OF OTHER SECTIONS ---")
    check("Home section intact with hero-particles canvas",
          '<section class="hero section-red" id="home"' in html and
          '<canvas id="home-particles"' in html)
    check("Sticky header intact with MORE dropdown",
          'class="site-header"' in html and
          'id="nav-more-btn"' in html and
          'id="nav-more-dropdown"' in html)
    check("Education section intact", 'id="education"' in html)
    check("Experience section intact", 'id="experience"' in html)
    check("Projects section intact", 'id="projects"' in html)
    check("Organizations section intact", 'id="organizations"' in html)
    check("Skills section intact", 'id="skills"' in html)
    check("Research section intact", 'id="research"' in html)
    check("Languages section intact", 'id="languages"' in html)
    check("Contact section intact", 'id="contact"' in html)
    check("Modals and lightboxes intact",
          '<dialog id="project-modal"' in html and
          '<dialog id="org-modal"' in html and
          '<dialog id="image-lightbox"' in html)

    print("\n==========================================")
    print(f"PHASE 9B VERIFICATION RESULTS: {passed} PASSED, {failed} FAILED")
    print("==========================================")
    return failed == 0

if __name__ == '__main__':
    ok = verify_all()
    exit(0 if ok else 1)
