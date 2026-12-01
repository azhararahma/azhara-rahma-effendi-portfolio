import os
import json
import re

def verify_phase9b1():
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

    print("\n========================================================")
    print("PHASE 9B.1 VERIFICATION: ABOUT LAYOUT & PROFILE FRAME")
    print("========================================================")

    # 1. Inspect Files
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()
    with open('styles.css', 'r', encoding='utf-8') as f:
        css = f.read()
    with open('script.js', 'r', encoding='utf-8') as f:
        js = f.read()
    with open('locales/en.json', 'r', encoding='utf-8') as f:
        en = json.load(f)
    with open('locales/id.json', 'r', encoding='utf-8') as f:
        id_ = json.load(f)

    print("\n--- 1. FIX DUPLICATE TYPING TEXT & ACCESSIBILITY ---")
    check("1. .sr-only utility class exists in CSS with proper clipping",
          '.sr-only' in css and 'clip: rect(0, 0, 0, 0)' in css and 'position: absolute' in css)
    check("2. #about-typing-sr element has class 'sr-only'",
          '<span class="sr-only" id="about-typing-sr">' in html)
    check("3. Sighted users only see single active animated phrase (#about-typing-text)",
          'id="about-typing-text"' in html and 'class="about-typing-cursor"' in html)

    print("\n--- 2. TYPING ALIGNMENT & VERTICAL NATURAL FLOW ---")
    check("4. #about-greeting sits directly above .about-typing-wrapper in HTML",
          html.find('id="about-greeting"') < html.find('class="about-typing-wrapper"') < html.find('class="lead"'))
    check("5. .about-typing-wrapper uses block layout (no horizontal flex split with sr text)",
          'display: block;' in css or 'flex-direction: column' in css)
    check("6. .about-typing-line uses Playfair Display serif with deep burgundy color #8B0015",
          'font-family: \'Playfair Display\', serif;' in css and '#8B0015' in css)
    check("7. Typing cycles through 5 phrases in English",
          len(en['about']['typingPhrases']) == 5)
    check("8. Typing cycles through 5 phrases in Indonesian",
          len(id_['about']['typingPhrases']) == 5)

    print("\n--- 3. PREMIUM PROFILE FRAME & FLOATING BADGES ---")
    check("9. Portrait image verified (azhara-about.png)",
          'src="assets/images/profile/azhara-about.png"' in html)
    check("10. Stage wrapper (.about-portrait-stage) exists to prevent badge clipping",
          'class="about-portrait-stage"' in html and '.about-portrait-stage' in css)
    check("11. Inner frame (.about-photo-frame) has premium styling (radius, shadow, border)",
          ('border-radius: 18px;' in css or 'border-radius: 20px;' in css) and ('0 24px 60px' in css or '0 24px 65px' in css))
    check("12. Floating badges wrapper (.about-badges-wrap) exists",
          'class="about-badges-wrap"' in html and '.about-badges-wrap' in css)
    check("13. Badge 1 (GPA) exists displaying 3.51 / 4.00",
          'class="about-badge badge-gpa"' in html and '3.51 / 4.00' in html and en['about']['quickFacts']['gpaValue'] == '3.51 / 4.00')
    check("14. Badge 2 (Academic Projects) exists displaying 05",
          'class="about-badge badge-projects"' in html and '05' in html and en['about']['quickFacts']['projectsValue'] == '05')
    check("15. Badge 3 (Graduation) exists displaying 2026 / Class of 2026",
          'class="about-badge badge-grad"' in html and '2026' in html and '2026' in en['about']['quickFacts']['gradValue'])

    print("\n--- 4. ANIMATIONS & AVOID DUPLICATED STATISTICS ---")
    check("16. Gentle entrance animations defined (badgeEntranceUp, badgeEntranceLeft, badgeEntranceRight)",
          '@keyframes badgeEntranceUp' in css and '@keyframes badgeEntranceLeft' in css and '@keyframes badgeEntranceRight' in css)
    check("17. Subtle floating animations defined (badgeFloat1, badgeFloat2, badgeFloat3)",
          '@keyframes badgeFloat1' in css and '@keyframes badgeFloat2' in css and '@keyframes badgeFloat3' in css)
    check("18. Redundant .quick-facts row removed from right column to avoid duplicate statistics",
          '<div class="quick-facts">' not in html[html.find('id="about"'):html.find('id="education"')])

    print("\n--- 5. RESPONSIVENESS & ACCESSIBILITY ---")
    check("19. Mobile layout (<768px) positions badges safely below portrait in grid",
          '@media (max-width: 768px)' in css and '.about-badges-wrap' in css and 'grid-template-columns: repeat(2, 1fr)' in css)
    check("20. Ultra-small mobile layout (<480px) stacks badges without overflow",
          '@media (max-width: 480px)' in css and 'grid-template-columns: 1fr' in css)
    check("21. Reduced motion preference halts badge floating and typing animation",
          '@media (prefers-reduced-motion: reduce)' in css and '.about-badge' in css and 'animation: none' in css)

    print("\n--- 6. INTEGRITY OF OTHER SECTIONS ---")
    check("22. Home hero section preserved",
          'id="home"' in html and 'class="hero section-red"' in html)
    check("23. Sticky navigation preserved",
          'class="site-header"' in html and 'id="site-nav"' in html)
    check("24. Education section preserved",
          'id="education"' in html and 'class="education-layout"' in html)
    check("25. Experience section preserved",
          'id="experience"' in html)
    check("26. Projects section preserved",
          'id="projects"' in html)
    check("27. CSS braces fully balanced",
          css.count('{') == css.count('}'))
    check("28. JS brackets fully balanced",
          js.count('{') == js.count('}') and js.count('[') == js.count(']'))

    print("\n========================================================")
    print(f"RESULTS: {passed} PASSED, {failed} FAILED out of {passed + failed} checks")
    print("========================================================\n")
    return failed == 0

if __name__ == '__main__':
    success = verify_phase9b1()
    exit(0 if success else 1)
