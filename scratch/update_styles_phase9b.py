with open('styles.css', 'r', encoding='utf-8') as f:
    s = f.read()

# Replace the old split-section and about styles
old_about_styles = """.split-section{min-height:740px;display:grid;grid-template-columns:44% 56%}.split-visual{position:relative;overflow:hidden;min-height:720px}.about-visual{background:linear-gradient(155deg,#fc7d72,#d81114 60%,#a50007)}.grid-texture{position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.37) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.37) 1px,transparent 1px);background-size:58px 58px}
.about-photo-frame {
  position: absolute;
  top: 16%;
  left: 14%;
  width: 72%;
  height: 60%;
  background: #161619;
  border: 4px solid #ffffff;
  border-radius: 4px;
  box-shadow: 18px 20px 0 rgba(74, 0, 3, 0.35), 0 16px 36px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.about-photo-frame:hover {
  transform: translateY(-4px);
  box-shadow: 20px 24px 0 rgba(74, 0, 3, 0.45), 0 20px 45px rgba(0, 0, 0, 0.3);
}
.about-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 10%;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}
.decor-dots{position:absolute;bottom:90px;left:12%;color:white;font-size:20px;letter-spacing:7px}.visual-caption{position:absolute;bottom:36px;left:12%;font:10px 'DM Mono',monospace;letter-spacing:.13em;color:#fff}.split-copy{padding:clamp(70px,10vw,155px) clamp(30px,6vw,110px);display:flex;flex-direction:column;align-items:start;justify-content:center}.display-heading{font-family:'Playfair Display',serif;font-size:clamp(55px,6vw,110px);font-weight:400;line-height:1.03;letter-spacing:-.07em;margin:30px 0 43px}.display-heading em{font-weight:400;color:var(--red)}.split-copy>p:not(.eyebrow):not(.lead):not(.small-cap):not(.experience-company){font-size:15px;line-height:1.9;color:#605954;max-width:580px}.lead{font-family:'Playfair Display',serif;font-size:clamp(22px,2.3vw,34px);line-height:1.38;max-width:570px}.lead span{color:var(--red)}.quick-facts{display:flex;gap:35px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:27px 0;margin:25px 0 30px;width:100%;justify-content:space-between}.quick-facts div{display:flex;flex-direction:column;gap:8px}.quick-facts strong{font-size:22px}.quick-facts span{font:9px 'DM Mono',monospace;letter-spacing:.06em}.text-link{font-size:13px;font-weight:700;border-bottom:1px solid var(--red);padding-bottom:8px}.text-link span{margin-left:20px}"""

new_about_styles = """/* ==========================================================================
   ABOUT ME SECTION (PHASE 9B - ENHANCED VISUAL & INTERACTIVE TYPING)
   ========================================================================== */

.split-section {
  min-height: 740px;
  display: grid;
  grid-template-columns: 44% 56%;
}

.split-visual {
  position: relative;
  overflow: hidden;
  min-height: 720px;
}

.about-visual {
  background:
    radial-gradient(ellipse 90% 60% at 30% 25%, rgba(255, 90, 105, 0.22) 0%, transparent 65%),
    radial-gradient(circle at 80% 85%, rgba(48, 0, 13, 0.45) 0%, transparent 60%),
    linear-gradient(160deg, #B60000 0%, #9e0007 45%, #690016 100%);
  position: relative;
  overflow: hidden;
}

.grid-texture {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px);
  background-size: 52px 52px;
}

.about-photo-frame {
  position: absolute;
  top: 15%;
  left: 14%;
  width: 72%;
  height: 62%;
  background: #161619;
  border: 3px solid rgba(255, 255, 255, 0.95);
  border-radius: 6px;
  box-shadow: 16px 18px 0 rgba(48, 0, 13, 0.45), 0 20px 40px rgba(0, 0, 0, 0.35);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
}

.about-photo-frame:hover {
  transform: translateY(-4px);
  box-shadow: 20px 24px 0 rgba(48, 0, 13, 0.55), 0 24px 50px rgba(0, 0, 0, 0.4);
}

.about-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 10%;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

.decor-dots {
  position: absolute;
  bottom: 85px;
  left: 12%;
  color: #ffffff;
  font-size: 18px;
  letter-spacing: 7px;
  user-select: none;
}

.visual-caption {
  position: absolute;
  bottom: 34px;
  left: 12%;
  font: 10px 'DM Mono', monospace;
  letter-spacing: 0.14em;
  color: rgba(255, 255, 255, 0.95);
  text-transform: uppercase;
}

.split-copy {
  padding: clamp(48px, 6vw, 95px) clamp(28px, 5.5vw, 85px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  background: var(--cream, #f3eee8);
}

.display-heading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(46px, 5vw, 86px);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.05em;
  margin: 12px 0 10px;
}

.display-heading em {
  font-weight: 400;
  color: #8B0015;
}

/* Introduction Greeting (Phase 9B) */
.about-greeting {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(18px, 1.8vw, 22px);
  font-weight: 600;
  color: #30000D;
  letter-spacing: -0.01em;
  margin: 0 0 6px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* Rotating Typing Headline (Phase 9B) */
.about-typing-wrapper {
  min-height: clamp(46px, 4.2vw, 64px);
  display: flex;
  align-items: center;
  margin: 0 0 16px;
  width: 100%;
}

.about-typing-line {
  display: inline-flex;
  align-items: baseline;
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.35rem, 2.2vw, 1.95rem);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: #8B0015;
}

.about-typing-text {
  background: linear-gradient(90deg, #8B0015 0%, #b80005 55%, #c81e35 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
}

.about-typing-cursor {
  display: inline-block;
  width: 2px;
  height: 0.9em;
  background-color: #8B0015;
  margin-left: 4px;
  vertical-align: baseline;
  animation: aboutCursorBlink 0.9s infinite;
  border-radius: 1px;
}

@keyframes aboutCursorBlink {
  0%, 45% { opacity: 1; }
  50%, 95% { opacity: 0; }
  100% { opacity: 1; }
}

.lead {
  font-family: 'Playfair Display', serif;
  font-size: clamp(20px, 2vw, 28px);
  line-height: 1.35;
  max-width: 580px;
  margin: 0 0 16px;
  color: #242020;
}

.lead span {
  color: #8B0015;
}

.split-copy > p:not(.eyebrow):not(.lead):not(.small-cap):not(.experience-company) {
  font-size: 14.5px;
  line-height: 1.8;
  color: #554e49;
  max-width: 580px;
  margin: 0 0 12px;
}

.quick-facts {
  display: flex;
  gap: 30px;
  border-top: 1px solid var(--line, rgba(0, 0, 0, 0.12));
  border-bottom: 1px solid var(--line, rgba(0, 0, 0, 0.12));
  padding: 18px 0;
  margin: 16px 0 22px;
  width: 100%;
  max-width: 580px;
  justify-content: space-between;
}

.quick-facts div {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quick-facts strong {
  font-size: 21px;
  font-weight: 700;
  color: #242020;
}

.quick-facts span {
  font: 9px 'DM Mono', monospace;
  letter-spacing: 0.08em;
  color: #77706c;
  text-transform: uppercase;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink, #191818);
  text-decoration: none;
  border-bottom: 2px solid #8B0015;
  padding-bottom: 6px;
  transition: color 0.22s ease, border-color 0.22s ease, transform 0.22s ease;
}

.text-link:hover {
  color: #8B0015;
  border-bottom-color: #b80005;
  transform: translateX(2px);
}

.text-link .cta-arrow {
  display: inline-block;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.text-link:hover .cta-arrow {
  transform: translate(3px, -3px);
}"""

if old_about_styles in s:
    s = s.replace(old_about_styles, new_about_styles, 1)
    print("About styles replaced successfully.")
else:
    print("Could not find old_about_styles exact match!")

# Also append responsive adjustments and reduced motion overrides to the bottom of styles.css
bottom_about_css = """
/* ==========================================================================
   PHASE 9B: ABOUT ME RESPONSIVE REFINEMENTS
   ========================================================================== */

@media (max-width: 900px) {
  .split-section {
    display: flex !important;
    flex-direction: column !important;
    min-height: auto !important;
  }
  .split-visual {
    min-height: 480px !important;
    width: 100% !important;
  }
  .split-copy {
    padding: 45px 6% 60px !important;
  }
  .about-greeting {
    font-size: clamp(17px, 3.5vw, 20px) !important;
  }
  .about-typing-wrapper {
    min-height: 52px !important;
  }
  .about-typing-line {
    font-size: clamp(1.15rem, 4.5vw, 1.55rem) !important;
  }
  .quick-facts {
    gap: 16px !important;
  }
  .quick-facts strong {
    font-size: 18px !important;
  }
}

@media (max-width: 480px) {
  .about-typing-wrapper {
    min-height: 60px !important;
  }
  .about-greeting {
    font-size: 17px !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-typing-cursor {
    display: none !important;
  }
  .about-photo-frame {
    transition: none !important;
  }
}
"""

s = s + bottom_about_css

with open('styles.css', 'w', encoding='utf-8') as f:
    f.write(s)
print("styles.css updated successfully.")
