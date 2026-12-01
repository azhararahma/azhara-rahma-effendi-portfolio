with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Update cache busters
html = html.replace('styles.css?v=8.27', 'styles.css?v=9.10')
html = html.replace('script.js?v=8.22', 'script.js?v=9.10')

# 2. Update navigation menu
old_nav = '''    <nav id="site-nav" aria-label="Main navigation" data-i18n-aria="nav.mainNavAria">
      <a href="#about" data-i18n="nav.about">About</a><a href="#education" data-i18n="nav.education">Education</a><a href="#experience" data-i18n="nav.experience">Experience</a><a href="#projects" data-i18n="nav.projects">Projects</a><a href="#organizations" data-i18n="nav.organizations">Organizations</a><a href="#skills" data-i18n="nav.skills">Skills</a><a href="#research" data-i18n="nav.research">Research</a><a href="#languages" data-i18n="nav.languages">Languages</a><a href="#contact" data-i18n="nav.contact">Contact</a>
    </nav>'''

new_nav = '''    <nav id="site-nav" aria-label="Main navigation" data-i18n-aria="nav.mainNavAria">
      <a href="#about" class="nav-link" data-i18n="nav.about">About</a><a href="#education" class="nav-link" data-i18n="nav.education">Education</a><a href="#experience" class="nav-link" data-i18n="nav.experience">Experience</a><a href="#projects" class="nav-link" data-i18n="nav.projects">Projects</a><a href="#organizations" class="nav-link" data-i18n="nav.organizations">Organizations</a>
      <div class="nav-dropdown-wrap" id="nav-more-wrap">
        <button type="button" class="nav-more-btn" id="nav-more-btn" aria-expanded="false" aria-haspopup="true" aria-controls="nav-more-dropdown">
          <span data-i18n="nav.more">More</span>
          <svg class="nav-more-chevron" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="nav-more-dropdown" id="nav-more-dropdown" role="menu" aria-label="More navigation links" hidden>
          <a href="#skills" class="nav-dropdown-item" role="menuitem" data-i18n="nav.skills">Skills &amp; Toolkit</a>
          <a href="#research" class="nav-dropdown-item" role="menuitem" data-i18n="nav.research">Research &amp; Publication</a>
          <a href="#languages" class="nav-dropdown-item" role="menuitem" data-i18n="nav.languages">Languages &amp; Communication</a>
          <a href="#contact" class="nav-dropdown-item" role="menuitem" data-i18n="nav.contact">Contact</a>
        </div>
      </div>
    </nav>'''

if old_nav in html:
    html = html.replace(old_nav, new_nav, 1)
    print("Navigation replaced successfully.")
else:
    print("Could not find old_nav exact match!")

# 3. Add canvas inside #home
old_hero_open = '<section class="hero section-red" id="home" aria-label="Portfolio home">'
new_hero_open = '''<section class="hero section-red" id="home" aria-label="Portfolio home">
      <!-- Subtle Connected Particle Background (Phase 9A) -->
      <canvas id="home-particles" class="home-particles-canvas" aria-hidden="true"></canvas>'''

if old_hero_open in html:
    html = html.replace(old_hero_open, new_hero_open, 1)
    print("Canvas added to Hero successfully.")
else:
    print("Could not find old_hero_open exact match!")

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("index.html written successfully.")
