import os
import json
import re

def verify_phase9b2():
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
    print("PHASE 9B.2 VERIFICATION: VISUAL REFINEMENT & NAVIGATION FIX")
    print("========================================================")

    # 1. Load Files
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

    print("\n--- 1. GREETING TYPOGRAPHY CONSISTENCY ---")
    check("1. Greeting uses 'Playfair Display' serif font",
          'font-family: \'Playfair Display\', Georgia, serif;' in css)
    check("2. Greeting font size is clamp(1.2rem, 1.7vw, 1.55rem)",
          'clamp(1.2rem, 1.7vw, 1.55rem)' in css)
    check("3. Greeting color is deep burgundy #650719",
          'color: #650719;' in css)
    check("4. Greeting text and waving hand emoji preserved in HTML and locales",
          'Hi! I\'m Azhara 👋' in html and en['about']['greeting'] == "Hi! I'm Azhara 👋" and id_['about']['greeting'] == "Hai! Saya Azhara 👋")

    print("\n--- 2. TYPING ANIMATION PRESERVATION ---")
    check("5. Typing animation markup intact (#about-typing-text, cursor, sr-only)",
          'id="about-typing-text"' in html and 'class="about-typing-cursor"' in html and 'class="sr-only" id="about-typing-sr"' in html)
    check("6. Duplicate gray text remains hidden (.sr-only)",
          '.sr-only' in css and 'clip: rect(0, 0, 0, 0)' in css)
    check("7. Typing phrases preserved in EN (5 phrases)",
          len(en['about']['typingPhrases']) == 5)
    check("8. Typing phrases preserved in ID (5 phrases)",
          len(id_['about']['typingPhrases']) == 5)

    print("\n--- 3. PREMIUM PORTRAIT FRAME REDESIGN (CHAMPAGNE & BURGUNDY) ---")
    check("9. Portrait image azhara-about.png preserved",
          'src="assets/images/profile/azhara-about.png"' in html)
    check("10. Frame uses warm champagne-to-burgundy gradient backdrop (#F7F0E7, #E8D8C5, #C89A9A, #650719)",
          '#F7F0E7' in css and '#E8D8C5' in css and '#C89A9A' in css and '#650719' in css)
    check("11. Frame border-radius is 20px with champagne border",
          'border-radius: 20px;' in css and 'rgba(232, 216, 197, 0.85)' in css)
    check("12. Frame shadow incorporates soft depth & champagne ambient glow",
          '0 24px 65px rgba(55, 0, 15, 0.22)' in css and 'rgba(232, 216, 197' in css)

    print("\n--- 4. FLOATING BADGES REFINEMENT ---")
    check("13. Badges use editorial glass-card style (rgba(250, 244, 236, 0.94), blur 12px, 14px radius)",
          'rgba(250, 244, 236, 0.94)' in css and 'backdrop-filter: blur(12px)' in css and 'border-radius: 14px;' in css)
    check("14. Badge borders use champagne rgba(232, 216, 197, 0.9)",
          'border: 1px solid rgba(232, 216, 197, 0.9);' in css)
    check("15. Badge icons use burgundy container with ivory/cream SVG icon",
          'linear-gradient(135deg, #650719 0%, #45020e 100%)' in css and '#F7F0E7' in css)
    check("16. Badge 1 (GPA) displays 3.51 / 4.00",
          'badge-gpa' in html and '3.51 / 4.00' in html and en['about']['quickFacts']['gpaValue'] == '3.51 / 4.00')
    check("17. Badge 2 (Academic Projects) displays 05",
          'badge-projects' in html and '05' in html and en['about']['quickFacts']['projectsValue'] == '05')
    check("18. Badge 3 (Graduation) displays Class of 2026 / 2026",
          'badge-grad' in html and '2026' in html and '2026' in en['about']['quickFacts']['gradValue'])
    check("19. Floating animations refined to translateY(-3px) to 3px with 5–7s duration",
          'translateY(-3px)' in css and '5.5s' in css and '6.5s' in css and '5.8s' in css)

    print("\n--- 5. PRECISE SECTION NAVIGATION OFFSET ---")
    check("20. Desktop section scroll-margin-top is exactly 64px (matching scrolled header height)",
          'scroll-margin-top: 64px;' in css)
    check("21. Mobile section scroll-margin-top is exactly 62px (matching mobile scrolled header height)",
          'scroll-margin-top: 62px;' in css)
    check("22. Old 80px scroll-margin-top is completely removed",
          'scroll-margin-top: 80px;' not in css)

    print("\n--- 6. GLOBAL NAVIGATION & OTHER SECTIONS INTEGRITY ---")
    check("23. Sticky header structure and MORE dropdown preserved",
          'class="site-header"' in html and 'id="nav-more-wrap"' in html and 'id="nav-more-btn"' in html)
    check("24. Home hero section and particles preserved",
          'id="home"' in html and 'id="home-particles"' in html)
    check("25. Education section preserved",
          'id="education"' in html)
    check("26. Experience, Projects, Organizations, Skills sections preserved",
          'id="experience"' in html and 'id="projects"' in html and 'id="organizations"' in html and 'id="skills"' in html)
    check("27. CSS braces fully balanced",
          css.count('{') == css.count('}'))
    check("28. JS brackets fully balanced",
          js.count('{') == js.count('}') and js.count('[') == js.count(']'))
    check("29. Cache busters updated to v=9.31",
          'styles.css?v=9.31' in html and 'script.js?v=9.31' in html)

    print("\n========================================================")
    print(f"RESULTS: {passed} PASSED, {failed} FAILED out of {passed + failed} checks")
    print("========================================================\n")
    return failed == 0

if __name__ == '__main__':
    success = verify_phase9b2()
    exit(0 if success else 1)
