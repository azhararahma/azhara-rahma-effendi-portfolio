with open('styles.css', 'r', encoding='utf-8') as f:
    s = f.read()

# Locate line 1 start to line 201 start
cut_start = s.find('.site-header{position:absolute;')
cut_end = s.find('/* Shared structural classes preserved for other sections */')

if cut_start != -1 and cut_end != -1:
    new_top_styles = """/* ==========================================================================
   SMART STICKY NAVIGATION BAR (PHASE 9A)
   ========================================================================== */

.site-header {
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  height: 74px;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 5%;
  color: #ffffff;
  background: rgba(182, 0, 5, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 4px 20px rgba(48, 0, 13, 0.25);
  transition: height 0.3s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.site-header.is-scrolled {
  height: 64px;
  background: rgba(105, 0, 22, 0.97);
  box-shadow: 0 8px 26px rgba(30, 0, 8, 0.38);
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.brand {
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  font-size: 23px;
  letter-spacing: -0.04em;
  color: #ffffff;
  text-decoration: none;
  transition: opacity 0.2s ease;
  display: inline-flex;
  align-items: center;
}

.brand:hover {
  opacity: 0.85;
}

.brand-dot {
  color: #ffb3a7;
}

.site-header nav {
  display: flex;
  gap: 20px;
  align-items: center;
}

.site-header nav a.nav-link,
.site-header nav .nav-more-btn {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #ffffff;
  text-decoration: none;
  padding: 6px 4px;
  position: relative;
  transition: opacity 0.2s ease, color 0.2s ease;
  white-space: nowrap;
}

.site-header nav a.nav-link:hover,
.site-header nav .nav-more-btn:hover {
  opacity: 0.75;
}

.site-header nav a.nav-link.is-active,
.site-header nav .nav-more-btn.is-active {
  color: #ffb3a7;
  font-weight: 700;
  opacity: 1;
}

.site-header nav a.nav-link.is-active::after,
.site-header nav .nav-more-btn.is-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 4px;
  right: 4px;
  height: 2px;
  background: #ffb3a7;
  border-radius: 2px;
  box-shadow: 0 0 8px rgba(255, 179, 167, 0.7);
}

/* MORE Dropdown Menu */
.nav-dropdown-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.nav-more-btn {
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.nav-more-chevron {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  opacity: 0.85;
}

.nav-dropdown-wrap.is-open .nav-more-chevron {
  transform: rotate(180deg);
}

.nav-more-dropdown {
  position: absolute;
  top: calc(100% + 12px);
  right: 0;
  min-width: 235px;
  background: #500010;
  background: linear-gradient(150deg, #620015 0%, #40000c 100%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 12px;
  box-shadow: 0 16px 36px rgba(20, 0, 5, 0.52), 0 2px 6px rgba(0, 0, 0, 0.2);
  padding: 8px;
  z-index: 1010;
  display: flex;
  flex-direction: column;
  gap: 3px;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transform-origin: top right;
  animation: dropdownPopIn 0.22s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.nav-more-dropdown[hidden] {
  display: none !important;
}

@keyframes dropdownPopIn {
  0% { opacity: 0; transform: translateY(-8px) scale(0.96); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

.nav-dropdown-item {
  display: flex;
  align-items: center;
  padding: 9px 14px;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: 12.5px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
  text-decoration: none;
  transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease;
  white-space: nowrap;
}

.nav-dropdown-item:hover,
.nav-dropdown-item:focus-visible {
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  transform: translateX(3px);
  outline: none;
}

.nav-dropdown-item.is-active {
  background: rgba(255, 255, 255, 0.22);
  color: #ffb3a7;
  font-weight: 700;
}

.header-resume {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 999px;
  padding: 8px 14px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
}

.header-resume:hover {
  background: rgba(255, 255, 255, 0.18);
  border-color: #ffffff;
  transform: translateY(-1px);
}

.menu-toggle {
  display: none;
}

.section-red {
  background: var(--red);
  color: #fff;
}

/* ==========================================================================
   HERO / HOME SECTION (PHASE 9A - MODERN DIGITAL RED GRADIENTS & PARTICLES)
   ========================================================================== */

.hero.section-red {
  position: relative;
  width: 100%;
  min-height: calc(100svh - 74px);
  background-color: #B60000;
  background-image:
    radial-gradient(ellipse 90% 60% at 50% 28%, rgba(255, 75, 90, 0.16) 0%, transparent 65%),
    radial-gradient(circle at 12% 82%, #690016 0%, transparent 55%),
    radial-gradient(circle at 88% 85%, #30000D 0%, transparent 55%),
    linear-gradient(168deg, #B60000 0%, #9e0007 50%, #690016 100%);
  color: #ffffff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(24px, 4vh, 38px) 5% clamp(24px, 3vh, 36px);
  box-sizing: border-box;
}

.home-particles-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

@keyframes heroFadeDown {
  0% { opacity: 0; transform: translateY(-14px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes heroFadeUp {
  0% { opacity: 0; transform: translateY(18px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes heroScriptFloat {
  0% { opacity: 0; transform: translateY(-20px) rotate(-4deg) scale(0.96); }
  100% { opacity: 0.98; transform: translateY(0) rotate(-4deg) scale(1); }
}

@keyframes heroPortraitRise {
  0% { opacity: 0; transform: translate(-50%, 32px); }
  100% { opacity: 1; transform: translate(-50%, 0); }
}

.hero-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  z-index: 10;
  animation: heroFadeDown 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both;
}

.hero-meta-item {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.95);
}

.hero-role {
  font-family: 'DM Sans', sans-serif;
  letter-spacing: 0.18em;
  font-weight: 600;
}

.hero-stage {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}

.hero-script-wrap {
  position: absolute;
  width: 100%;
  text-align: center;
  top: 48%;
  transform: translateY(-50%);
  z-index: 1;
  pointer-events: none;
}

.hero-script {
  display: inline-block;
  font-family: 'Italianno', cursive;
  font-size: clamp(240px, 36vw, 620px);
  line-height: 0.74;
  white-space: nowrap;
  color: #ffffff;
  letter-spacing: -0.04em;
  transform: rotate(-4deg);
  text-shadow: 0 12px 45px rgba(90, 0, 3, 0.35);
  user-select: none;
  animation: heroScriptFloat 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
}

.hero-portrait-container {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(54vw, 590px);
  height: min(88vh, 890px);
  z-index: 2;
  pointer-events: auto;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  animation: heroPortraitRise 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.28s both;
}

.hero-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom center;
  display: block;
  filter: drop-shadow(0 25px 50px rgba(0, 0, 0, 0.45));
  user-select: none;
  -webkit-user-drag: none;
}

.hero-bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  width: 100%;
  z-index: 10;
}

.hero-name-block {
  display: flex;
  align-items: center;
  animation: heroFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
}

.hero-name {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(16px, 1.7vw, 22px);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  line-height: 1.2;
  margin: 0;
  color: #ffffff;
}

.hero-action-block {
  display: flex;
  align-items: center;
  gap: 16px;
  animation: heroFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both;
}

.hero-contact-badge {
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.95);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.hero-contact-badge:hover {
  opacity: 0.75;
  transform: translateY(-1px);
}

.hero-scroll-btn {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 999px;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.hero-scroll-btn:hover {
  background-color: #ffffff;
  color: #be0005;
  border-color: #ffffff;
  transform: translateY(-1px);
}

.hero-scroll-arrow {
  font-size: 12px;
  display: inline-block;
  transition: transform 0.2s ease;
}

.hero-scroll-btn:hover .hero-scroll-arrow {
  transform: translateY(2px);
}

/* Section scroll offset for sticky navbar */
section[id],
.hero,
.about,
.education,
.experience,
.projects,
.organizations,
.extras,
.contact {
  scroll-margin-top: 80px;
}

"""
    s = s[:cut_start] + new_top_styles + s[cut_end:]
    print("Top styles replaced successfully.")
else:
    print("Could not find cut points in styles.css!")

# Append responsive and reduced motion overrides to the end of styles.css
bottom_css = """
/* ==========================================================================
   PHASE 9A: SMART RESPONSIVE NAVIGATION & HOME OVERRIDES
   ========================================================================== */

@media (max-width: 1100px) {
  .site-header nav {
    gap: 14px;
  }
  .site-header nav a.nav-link,
  .site-header nav .nav-more-btn {
    font-size: 10.5px;
    letter-spacing: 0.04em;
  }
}

@media (max-width: 900px) {
  .site-header {
    height: 68px !important;
    padding: 0 5% !important;
  }
  .site-header.is-scrolled {
    height: 62px !important;
  }
  .menu-toggle {
    display: flex !important;
    flex-direction: column;
    gap: 5px;
    border: 0;
    background: none;
    padding: 10px;
    cursor: pointer;
  }
  .menu-toggle span {
    width: 24px;
    height: 2px;
    background: #ffffff;
    border-radius: 1px;
    transition: transform 0.22s ease, opacity 0.22s ease;
  }
  .site-header nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #5e0013;
    background: linear-gradient(180deg, #690016 0%, #44000c 100%);
    padding: 22px 6% 26px;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
  }
  .site-header nav.open {
    display: flex !important;
  }
  .site-header nav a.nav-link,
  .site-header nav .nav-more-btn {
    font-size: 14px;
    padding: 6px 0;
    width: 100%;
  }
  .nav-dropdown-wrap {
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
  }
  .nav-more-btn {
    width: 100%;
    justify-content: space-between;
  }
  .nav-more-dropdown {
    position: static;
    width: 100%;
    min-width: 100%;
    box-shadow: none;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(30, 0, 8, 0.5);
    border-radius: 8px;
    padding: 6px;
    margin-top: 6px;
    box-sizing: border-box;
  }
  .nav-dropdown-item {
    font-size: 13.5px;
    padding: 8px 12px;
  }
  .hero.section-red {
    min-height: calc(100svh - 68px);
    padding: 24px 6% 20px;
  }
  .hero-portrait-container {
    width: min(80vw, 460px);
    height: min(72vh, 640px);
  }
  .hero-script {
    font-size: clamp(160px, 32vw, 320px);
  }
  .hero-bottom-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .hero-action-block {
    width: 100%;
    justify-content: space-between;
    border-top: 1px solid rgba(255, 255, 255, 0.18);
    padding-top: 8px;
  }
}

@media (max-width: 480px) {
  .hero.section-red {
    padding: 18px 5% 16px;
  }
  .hero-meta-item {
    font-size: 9.5px;
  }
  .hero-script {
    font-size: clamp(130px, 34vw, 200px);
  }
  .hero-portrait-container {
    width: min(92vw, 380px);
    height: min(64vh, 480px);
    bottom: 50px;
  }
  .hero-name {
    font-size: 14.5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-top-bar,
  .hero-script,
  .hero-portrait-container,
  .hero-name-block,
  .hero-action-block,
  .nav-more-dropdown {
    animation: none !important;
    transition: none !important;
  }
  .hero-portrait-container {
    transform: translateX(-50%) !important;
  }
}
"""

s = s + bottom_css

with open('styles.css', 'w', encoding='utf-8') as f:
    f.write(s)
print("styles.css written successfully.")
