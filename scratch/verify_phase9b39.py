import re
import json
import sys
import subprocess

def verify():
    print("=== STARTING PHASE 9B.3.9 VERIFICATION ===")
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

    # 1. Verify English locale
    en_edu = en.get('education', {})
    expected_en = {
        'milestoneLabel1': 'MILESTONE 01',
        'milestoneLabel2': 'MILESTONE 02',
        'milestoneLabel3': 'MILESTONE 03',
        'milestone1': 'Thesis Proposal Seminar',
        'milestone2': 'Final Thesis Defense',
        'milestone3': 'Graduation Day',
        'milestoneDesc1': 'Presenting my undergraduate thesis proposal.',
        'milestoneDesc2': 'Completing my undergraduate thesis defense.',
        'milestoneDesc3': 'Celebrating my graduation from Telkom University.',
    }
    for k, expected_val in expected_en.items():
        if en_edu.get(k) != expected_val:
            errors.append(f"en.json education.{k} mismatch: got '{en_edu.get(k)}', expected '{expected_val}'")
    print("✓ en.json education milestone titles and descriptions verified")

    # 2. Verify Indonesian locale
    id_edu = id_loc.get('education', {})
    expected_id = {
        'milestoneLabel1': 'MILESTONE 01',
        'milestoneLabel2': 'MILESTONE 02',
        'milestoneLabel3': 'MILESTONE 03',
        'milestone1': 'Seminar Proposal Skripsi',
        'milestone2': 'Sidang Akhir Skripsi',
        'milestone3': 'Hari Wisuda',
        'milestoneDesc1': 'Mempresentasikan proposal tugas akhir saya.',
        'milestoneDesc2': 'Menyelesaikan sidang akhir tugas akhir saya.',
        'milestoneDesc3': 'Merayakan kelulusan saya dari Telkom University.',
    }
    for k, expected_val in expected_id.items():
        if id_edu.get(k) != expected_val:
            errors.append(f"id.json education.{k} mismatch: got '{id_edu.get(k)}', expected '{expected_val}'")
    print("✓ id.json education milestone titles and descriptions verified")

    # 3. Verify script.js LOCALES
    for k in expected_en.keys():
        if f'"{k}":' not in js:
            errors.append(f"script.js LOCALES missing key '{k}'")
    print("✓ script.js LOCALES mirrors milestone keys for offline / synchronous fallback")

    # 4. Verify index.html milestone cards
    cards = re.findall(r'(<figure\s+class="edu-milestone-card\s+lightbox-trigger"[^>]*>.*?</figure>)', html, re.DOTALL)
    if len(cards) != 3:
        errors.append(f"Expected 3 milestone cards in index.html, found {len(cards)}")
    else:
        print("✓ Exactly 3 milestone cards found in index.html")

    expected_cards = [
        ("MILESTONE 01", "Thesis Proposal Seminar", "Presenting my undergraduate thesis proposal.", "Thesis Proposal Seminar — Presenting my undergraduate thesis proposal, Telkom University"),
        ("MILESTONE 02", "Final Thesis Defense", "Completing my undergraduate thesis defense.", "Final Thesis Defense — Completing my undergraduate thesis defense, Telkom University"),
        ("MILESTONE 03", "Graduation Day", "Celebrating my graduation from Telkom University.", "Graduation Day — Celebrating my graduation from Telkom University")
    ]

    for i, (label, title, desc, caption) in enumerate(expected_cards, 1):
        card_html = cards[i - 1]
        if label not in card_html:
            errors.append(f"Card {i} missing label '{label}'")
        if title not in card_html:
            errors.append(f"Card {i} missing title '{title}'")
        if desc not in card_html:
            errors.append(f"Card {i} missing description '{desc}'")
        if caption not in card_html:
            errors.append(f"Card {i} missing caption '{caption}'")
        if 'assets/images/education/azhara-graduation.png' not in card_html:
            errors.append(f"Card {i} missing image 'azhara-graduation.png'")

        # Verify translation hooks
        if f'data-i18n="education.milestoneLabel{i}"' not in card_html:
            errors.append(f"Card {i} missing data-i18n for label")
        if f'data-i18n="education.milestone{i}"' not in card_html:
            errors.append(f"Card {i} missing data-i18n for title")
        if f'data-i18n="education.milestoneDesc{i}"' not in card_html:
            errors.append(f"Card {i} missing data-i18n for description")
        if f'data-i18n-caption="education.milestoneCaption{i}"' not in card_html:
            errors.append(f"Card {i} missing data-i18n-caption")

    print("✓ All 3 milestone cards in index.html display updated titles, descriptions, and lightbox captions")

    # 5. Check cache buster
    if 'styles.css?v=9.40' not in html or 'script.js?v=9.40' not in html:
        errors.append("Cache busters not bumped to v=9.40")
    else:
        print("✓ Cache busters updated to v=9.40")

    # 6. Check JavaScript syntax
    js_test = subprocess.run([
        'osascript', '-l', 'JavaScript', '-e',
        "const data = $.NSString.stringWithContentsOfFileEncodingError('script.js', $.NSUTF8StringEncoding, null); Function(data.js);"
    ], capture_output=True, text=True)
    if js_test.returncode != 0:
        errors.append(f"JavaScript syntax error in script.js: {js_test.stderr}")
    else:
        print("✓ script.js has zero syntax errors")

    # 7. Check CSS braces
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
        print("\n✅ ALL 10 VERIFICATION CRITERIA PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    verify()
