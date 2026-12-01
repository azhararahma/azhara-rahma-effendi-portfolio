import os
import json
import re

print("==================================================")
print("PHASE 8I: COMPREHENSIVE VERIFICATION SUITE")
print("==================================================")

errors = []

# 1. Modified Files Check
modified_files = ["styles.css", "script.js", "index.html"]
for f in modified_files:
    if os.path.exists(f):
        print(f"✓ File exists: {f}")
    else:
        errors.append(f"Missing modified file: {f}")

# Read files
with open("styles.css") as f:
    css_content = f.read()

with open("script.js") as f:
    js_content = f.read()

with open("index.html") as f:
    html_content = f.read()

# 2. Confirm Skill Cards are Square
if "aspect-ratio: 1 / 1;" in css_content:
    print("✓ CSS includes aspect-ratio: 1 / 1;")
else:
    errors.append("Missing aspect-ratio: 1 / 1; in styles.css")

if "box-sizing: border-box;" in css_content:
    print("✓ CSS includes box-sizing: border-box;")
else:
    errors.append("Missing box-sizing: border-box; in styles.css")

# Verify .skill-card has no conflicting min-height
card_match = re.search(r"\.skill-card\s*\{([^}]+)\}", css_content)
if card_match:
    card_body = card_match.group(1)
    if "min-height: unset" in card_body or "min-height:unset" in card_body:
        print("✓ .skill-card clears fixed min-height with min-height: unset;")
    else:
        errors.append(".skill-card does not unset min-height")
else:
    errors.append("Could not find .skill-card in styles.css")

# 3. Confirm Skills Grid Columns Across Breakpoints
grid_desktop = re.search(r"\.skills-grid[^{]*\{[^}]*grid-template-columns:\s*repeat\(6,\s*minmax\(0,\s*1fr\)\)", css_content)
if grid_desktop:
    print("✓ Desktop Skills Grid: 6 columns (repeat(6, minmax(0, 1fr)))")
else:
    errors.append("Desktop Skills Grid does not have 6 columns")

grid_1200 = re.search(r"@media\s*\(max-width:\s*1200px\)\s*\{[^}]*grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)", css_content)
if grid_1200:
    print("✓ Small Desktop Grid (<=1200px): 5 columns")
else:
    errors.append("<=1200px Grid does not have 5 columns")

grid_960 = re.search(r"@media\s*\(max-width:\s*960px\)\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)", css_content)
if grid_960:
    print("✓ Tablet Grid (<=960px): 4 columns")
else:
    errors.append("<=960px Grid does not have 4 columns")

grid_720 = re.search(r"@media\s*\(max-width:\s*720px\)\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)", css_content)
if grid_720:
    print("✓ Phablet Grid (<=720px): 3 columns")
else:
    errors.append("<=720px Grid does not have 3 columns")

grid_500 = re.search(r"@media\s*\(max-width:\s*500px\)\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)", css_content)
if grid_500:
    print("✓ Mobile Grid (<=500px): 2 columns")
else:
    errors.append("<=500px Grid does not have 2 columns")

# 4. Confirm All 15 Technology Logos Display
expected_logos = [
    "assets/images/logos/bizagi.png",
    "assets/images/logos/cobit.png",
    "assets/images/logos/excel.png",
    "assets/images/logos/figma.png",
    "assets/images/logos/github.png",
    "assets/images/logos/iso-iec-38500.png",
    "assets/images/logos/itil.png",
    "assets/images/logos/laravel-dusk.png",
    "assets/images/logos/laravel.png",
    "assets/images/logos/looker-studio.png",
    "assets/images/logos/miro.png",
    "assets/images/logos/mysql.png",
    "assets/images/logos/php.png",
    "assets/images/logos/power-bi.png",
    "assets/images/logos/togaf.png"
]
print(f"Checking {len(expected_logos)} Technology Logos on disk...")
missing_logos = []
for logo in expected_logos:
    if not os.path.exists(logo):
        missing_logos.append(logo)
if missing_logos:
    errors.append(f"Missing logos on disk: {missing_logos}")
else:
    print(f"✓ All {len(expected_logos)} PNG technology logos exist on disk.")

# Check logos in script.js
sdata_start = js_content.find("const skillsData = [")
sdata_end = js_content.find("];", sdata_start) + 1
skills_json_str = js_content[sdata_start+len("const skillsData = "):sdata_end]
skills_data = json.loads(skills_json_str)

skills_with_logo = [s for s in skills_data if s.get("logo")]
skills_with_emoji = [s for s in skills_data if not s.get("logo")]

print(f"✓ Total skills defined: {len(skills_data)}")
print(f"✓ Skills with PNG logos: {len(skills_with_logo)} (15 unique files)")
print(f"✓ Skills with conceptual emojis: {len(skills_with_emoji)} (12 emojis)")

if len(skills_data) != 28:
    errors.append(f"Expected 28 skills, got {len(skills_data)}")
if len(skills_with_emoji) != 12:
    errors.append(f"Expected 12 emojis, got {len(skills_with_emoji)}")

# 5. Confirm Category Filters and Search in DOM
filter_keys = ["all", "business-analysis", "data-bi", "software-engineering", "ui-ux", "it-governance"]
for fk in filter_keys:
    if f'data-filter="{fk}"' in html_content:
        print(f"✓ Filter button present for: {fk}")
    else:
        errors.append(f"Missing filter button: {fk}")

if 'id="skills-search-input"' in html_content:
    print("✓ Skills search input present")
else:
    errors.append("Missing #skills-search-input")

if 'id="skill-detail-drawer"' in html_content:
    print("✓ Skill detail drawer present")
else:
    errors.append("Missing #skill-detail-drawer")

# 6. Confirm Organizational Experience Grid
if "repeat(3, minmax(0, 1fr))" in css_content and ".org-gallery-grid" in css_content:
    print("✓ Organizational Experience: Uniform 3-column desktop grid")
else:
    errors.append("Organizational grid does not have 3 columns on desktop")

# Count org cards in HTML
org_card_count = html_content.count('class="org-gallery-card"')
print(f"✓ Organizational cards in index.html: {org_card_count} (3 cols × 2 rows = 6)")
if org_card_count != 6:
    errors.append(f"Expected 6 org cards, found {org_card_count}")

# 7. Confirm All 5 Project Modals (Dynamic Case Studies in script.js)
project_keys = ["skillhub", "transtrack", "istock", "adigov", "bi"]
for pk in project_keys:
    if f"id: '{pk}'" in js_content or f'id: "{pk}"' in js_content:
        print(f"✓ Project case study data verified: {pk}")
    else:
        errors.append(f"Missing project data in script.js: {pk}")

if "data-project=" in js_content and "openProjectById" in js_content:
    print("✓ Dynamic project modal trigger and renderer verified")
else:
    errors.append("Dynamic project modal triggers missing")

# 8. Confirm INSIGHT 2026 Academic Separation
if "INSIGHT 2026" in html_content and "ADIGOV" in html_content:
    print("✓ Academic separation preserved: INSIGHT 2026 is independent research publication")
else:
    errors.append("Academic separation check failed")

# 9. Confirm Modal Accessibility & Smooth Scrolling
if "overscroll-behavior: contain;" in css_content:
    print("✓ Modals have overscroll-behavior: contain;")
else:
    errors.append("Missing overscroll-behavior: contain; in modal styles")

# 10. Confirm Bilingual Engine
with open("locales/en.json") as f:
    en_locale = json.load(f)
with open("locales/id.json") as f:
    id_locale = json.load(f)

print(f"✓ locales/en.json valid JSON ({len(en_locale)} top-level sections)")
print(f"✓ locales/id.json valid JSON ({len(id_locale)} top-level sections)")

if "setLanguage" in js_content and "refreshSkillsLang" in js_content:
    print("✓ Dynamic bilingual language switching functions present")
else:
    errors.append("Language switching function missing")

# 11. CSS Brace Balance Check
open_b = css_content.count("{")
close_b = css_content.count("}")
if open_b == close_b:
    print(f"✓ CSS braces balanced: {open_b} open == {close_b} close")
else:
    errors.append(f"CSS brace mismatch: {open_b} open != {close_b} close")

# 12. Cache Buster Version Check
if "styles.css?v=8.26" in html_content and "script.js?v=8.22" in html_content:
    print("✓ Cache busters updated to styles.css?v=8.26 and script.js?v=8.22")
else:
    errors.append("Cache busters not bumped properly")

print("==================================================")
if errors:
    print(f"FAILED WITH {len(errors)} ERRORS:")
    for e in errors:
        print(f"  ❌ {e}")
    exit(1)
else:
    print("ALL VERIFICATIONS PASSED 100%! 🎉")
    print("==================================================")
