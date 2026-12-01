import json

# 1. Update locales title with <em> tags for styled emphasis
with open('locales/en.json', 'r', encoding='utf-8') as f:
    en = json.load(f)
with open('locales/id.json', 'r', encoding='utf-8') as f:
    id_ = json.load(f)

en['about']['title'] = "ABOUT <em>ME</em>"
id_['about']['title'] = "TENTANG <em>SAYA</em>"

with open('locales/en.json', 'w', encoding='utf-8') as f:
    json.dump(en, f, indent=2, ensure_ascii=False)
    f.write('\n')

with open('locales/id.json', 'w', encoding='utf-8') as f:
    json.dump(id_, f, indent=2, ensure_ascii=False)
    f.write('\n')

# 2. Update index.html
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Update cache busters
html = html.replace('styles.css?v=9.10', 'styles.css?v=9.20')
html = html.replace('script.js?v=9.10', 'script.js?v=9.20')

old_about = '''    <section class="about split-section" id="about">
      <div class="split-visual about-visual">
        <div class="grid-texture"></div>
        <div class="about-photo-frame">
          <img 
            src="assets/images/profile/azhara-about.png" 
            alt="Azhara Rahma Effendi holding academic achievement award at Telkom University" 
            class="about-photo-img"
            loading="lazy"
            decoding="async"
            width="3375"
            height="4219"
          >
        </div>
        <div class="decor-dots">● ● ●</div>
        <span class="visual-caption">A MULTIDISCIPLINARY PERSPECTIVE</span>
      </div>
      <div class="split-copy"><p class="eyebrow">01 / INTRODUCTION</p><h2 class="display-heading">ABOUT <em>ME</em></h2><p class="lead">Connecting <span>business thinking</span>, technology, and thoughtful design.</p><p>I’m Azhara Rahma Effendi, an Information Systems graduate from Telkom University with interests spanning IT governance, IT risk and compliance, business analysis, business intelligence, system development, and UI/UX.</p><p>During my internship at PT Pertamina Hulu Rokan, I worked on Power BI dashboards and E-Tax user documentation. Through academic and organizational projects, I’ve explored governance assessments, process improvement, cloud-based data visualization, software engineering, and user-centered design.</p><div class="quick-facts"><div><strong>3.51 / 4.00</strong><span>GPA</span></div><div><strong>5</strong><span>ACADEMIC PROJECTS</span></div><div><strong>2026</strong><span>GRADUATED</span></div></div><a class="text-link" href="#projects">Explore selected work <span>↗</span></a></div>
    </section>'''

new_about = '''    <section class="about split-section" id="about" aria-label="About Azhara Rahma Effendi">
      <div class="split-visual about-visual">
        <div class="grid-texture" aria-hidden="true"></div>
        <div class="about-photo-frame">
          <img 
            src="assets/images/profile/azhara-about.png" 
            alt="Azhara Rahma Effendi holding academic achievement award at Telkom University" 
            class="about-photo-img"
            loading="lazy"
            decoding="async"
            width="3375"
            height="4219"
          >
        </div>
        <div class="decor-dots" aria-hidden="true">● ● ●</div>
        <span class="visual-caption">A MULTIDISCIPLINARY PERSPECTIVE</span>
      </div>
      <div class="split-copy">
        <p class="eyebrow" data-i18n="about.eyebrow">01 / INTRODUCTION</p>
        <h2 class="display-heading" data-i18n="about.title">ABOUT <em>ME</em></h2>

        <!-- Introduction Greeting (Phase 9B) -->
        <div class="about-greeting" id="about-greeting" data-i18n="about.greeting">Hi! I'm Azhara 👋</div>

        <!-- Rotating Typing Animation (Phase 9B) -->
        <div class="about-typing-wrapper" aria-label="Professional focus areas">
          <span class="sr-only" id="about-typing-sr">I'm an Information Systems Graduate · I'm an Aspiring Business Analyst · I'm an IT Governance Enthusiast · I'm Interested in IT Risk &amp; Compliance · I'm Passionate About Digital Transformation</span>
          <div class="about-typing-line" aria-hidden="true">
            <span class="about-typing-text" id="about-typing-text">I'm an Information Systems Graduate</span><span class="about-typing-cursor" aria-hidden="true">|</span>
          </div>
        </div>

        <p class="lead" data-i18n="about.lead">Connecting <span>business thinking</span>, technology, and thoughtful design.</p>
        <p data-i18n="about.bioParagraph1">I’m Azhara Rahma Effendi, an Information Systems graduate from Telkom University with interests spanning IT governance, IT risk and compliance, business analysis, business intelligence, system development, and UI/UX.</p>
        <p data-i18n="about.bioParagraph2">During my internship at PT Pertamina Hulu Rokan, I worked on Power BI dashboards and E-Tax user documentation. Through academic and organizational projects, I’ve explored governance assessments, process improvement, cloud-based data visualization, software engineering, and user-centered design.</p>
        <div class="quick-facts">
          <div>
            <strong data-i18n="about.quickFacts.gpaValue">3.51 / 4.00</strong>
            <span data-i18n="about.quickFacts.gpaLabel">GPA</span>
          </div>
          <div>
            <strong data-i18n="about.quickFacts.projectsValue">5</strong>
            <span data-i18n="about.quickFacts.projectsLabel">ACADEMIC PROJECTS</span>
          </div>
          <div>
            <strong data-i18n="about.quickFacts.gradValue">2026</strong>
            <span data-i18n="about.quickFacts.gradLabel">GRADUATION</span>
          </div>
        </div>
        <a class="text-link" href="#projects">
          <span data-i18n="about.exploreLink">Explore selected work</span>
          <span class="cta-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>'''

if old_about in html:
    html = html.replace(old_about, new_about, 1)
    print("About section replaced in index.html successfully.")
else:
    print("Could not find old_about match!")

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("index.html updated successfully.")
