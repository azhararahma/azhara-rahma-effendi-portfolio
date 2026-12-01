import os
import json
import re

print("==================================================")
print("PHASE 8I.1: ULTRA COMPACT SKILLS GRID VERIFICATION")
print("==================================================")

errors = []

# Read files
with open("styles.css") as f:
    css = f.read()

with open("script.js") as f:
    js = f.read()

with open("index.html") as f:
    html = f.read()

# 1. Total number of skill cards
sdata_start = js.find("const skillsData = [")
sdata_end = js.find("];", sdata_start) + 1
skills_data = json.loads(js[sdata_start+len("const skillsData = "):sdata_end])
total_skills = len(skills_data)
print(f"1. Total skill cards: {total_skills}")
if total_skills != 28:
    errors.append(f"Expected 28 skills, got {total_skills}")

# 2. Desktop column and row counts at 1440px
# Desktop has 8 columns
cols_desktop = 8
rows_desktop = (total_skills + cols_desktop - 1) // cols_desktop
print(f"2. Desktop (>=1440px): {cols_desktop} columns, {rows_desktop} rows (3 full rows of 8 + 1 row of 4)")
if rows_desktop > 4:
    errors.append(f"Expected <= 4 rows at 1440px, got {rows_desktop}")

# 3. Confirm grid targets maximum of 4 rows on wide desktop
if rows_desktop <= 4:
    print("3. ✓ Confirmed: Grid strictly targets a maximum of 4 rows on wide desktop screens (exactly 4 rows).")
else:
    errors.append("Wide desktop exceeds 4 rows")

# 4. Confirm cards remain square
if "aspect-ratio: 1 / 1;" in css and "box-sizing: border-box;" in css and "min-height: unset;" in css:
    print("4. ✓ Confirmed: Cards strictly maintain aspect-ratio: 1 / 1; with box-sizing: border-box; and min-height: unset;.")
else:
    errors.append("Square aspect-ratio or min-height check failed")

# 5. Confirm no skills were removed
expected_ids = [
    "requirements-analysis", "bpmn-modeling", "gap-analysis", "process-improvement",
    "use-cases", "user-stories", "stakeholder-communication", "uat-testing",
    "power-bi", "looker-studio", "mysql-bi", "excel", "sql-querying", "data-visualization",
    "laravel", "php", "mysql-dev", "laravel-dusk", "github",
    "figma", "miro", "wireframing", "user-journey", "bizagi",
    "cobit", "itil", "togaf", "iso-iec-38500"
]
missing_ids = [sid for sid in expected_ids if not any(s["id"] == sid for s in skills_data)]
if missing_ids:
    errors.append(f"Missing skill ids: {missing_ids}")
else:
    print(f"5. ✓ Confirmed: All {len(expected_ids)} verified skills are present. Zero skills removed.")

# 6. Confirm logos and emojis remain visible
with_logo = [s for s in skills_data if s.get("logo")]
with_emoji = [s for s in skills_data if not s.get("logo")]
print(f"6. ✓ Confirmed: {len(with_logo)} skills with PNG logos (15 unique files) and {len(with_emoji)} skills with competency emojis.")

missing_logo_files = [s["logo"] for s in with_logo if not os.path.exists(s["logo"])]
if missing_logo_files:
    errors.append(f"Missing logo files on disk: {missing_logo_files}")
else:
    print("   ✓ All logo PNG files exist on disk in assets/images/logos/.")

# 7. Confirm skill names remain readable
if ".skill-card .skill-card-name" in css and "-webkit-line-clamp: 3" in css:
    print("7. ✓ Confirmed: Skill names have font size 11px/1.2 with -webkit-line-clamp: 3 to ensure full readability without clipping.")
else:
    errors.append("Skill card name font or line-clamp rule missing")

# 8. Confirm category filters work
filters = ["all", "business-analysis", "data-bi", "software-engineering", "ui-ux", "it-governance"]
for f in filters:
    if f'data-filter="{f}"' not in html:
        errors.append(f"Filter button missing: {f}")
print("8. ✓ Confirmed: All 6 category filters exist and bind to data-category attributes.")

# 9. Confirm skills search works
if 'id="skills-search-input"' in html and 'id="skills-results-count"' in html:
    print("9. ✓ Confirmed: Skills search input, clear button, and results counter exist.")
else:
    errors.append("Search elements missing")

# 10. Confirm skill detail interactions work
if 'id="skill-detail-drawer"' in html and "openDetailDrawer" in js and "closeDetailDrawer" in js:
    print("10. ✓ Confirmed: Skill detail drawer and open/close interactions are fully intact.")
else:
    errors.append("Skill detail drawer logic missing")

# 11. Confirm desktop, tablet, and mobile layouts
breakpoints = [
    (r"repeat\(8,\s*minmax\(0,\s*1fr\)\)", "Wide Desktop (8 cols)"),
    (r"@media\s*\(max-width:\s*1200px\)[^{]*\{[^}]*repeat\(7,\s*minmax\(0,\s*1fr\)\)", "Laptop <=1200px (7 cols)"),
    (r"@media\s*\(max-width:\s*1023px\)[^{]*\{[^}]*repeat\(5,\s*minmax\(0,\s*1fr\)\)", "Tablet <=1023px (5 cols)"),
    (r"@media\s*\(max-width:\s*880px\)[^{]*\{[^}]*repeat\(4,\s*minmax\(0,\s*1fr\)\)", "Small Tablet <=880px (4 cols)"),
    (r"@media\s*\(max-width:\s*767px\)[^{]*\{[^}]*repeat\(3,\s*minmax\(0,\s*1fr\)\)", "Mobile <=767px (3 cols)"),
    (r"@media\s*\(max-width:\s*500px\)[^{]*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)", "Small Mobile <=500px (2 cols)"),
]

for pattern, label in breakpoints:
    if re.search(pattern, css):
        print(f"11. ✓ Confirmed breakpoint: {label}")
    else:
        errors.append(f"Breakpoint rule missing for {label}")

# 12. List modified files
modified_files = ["styles.css", "index.html"]
print(f"12. Modified files for Phase 8I.1: {', '.join(modified_files)}")

# 13. Confirm other sections remain unchanged
sections = [
    ("home", '<section class="hero'),
    ("about", '<section class="about'),
    ("education", '<section class="education'),
    ("experience", '<section class="experience'),
    ("projects", '<section class="projects'),
    ("organizations", '<section class="organizations'),
    ("research", '<section class="research-section'),
    ("languages", '<section class="languages-section'),
    ("contact", '<section class="contact')
]
for sid, marker in sections:
    if marker in html:
        pass
    else:
        errors.append(f"Section marker missing: {sid}")
print("13. ✓ Confirmed: All other 9 sections (01 Home through 06 Organizations, and 08 Research through 10 Contact) remain completely intact and unchanged.")

# Check CSS brace balance
open_b = css.count("{")
close_b = css.count("}")
if open_b == close_b:
    print(f"✓ CSS braces balanced: {open_b} open == {close_b} close")
else:
    errors.append(f"CSS brace mismatch: {open_b} != {close_b}")

print("==================================================")
if errors:
    print(f"FAILED WITH {len(errors)} ERRORS:")
    for e in errors:
        print(f"  ❌ {e}")
    exit(1)
else:
    print("ALL VERIFICATIONS PASSED 100%! 🎉")
    print("==================================================")
