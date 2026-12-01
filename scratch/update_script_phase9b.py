with open('script.js', 'r', encoding='utf-8') as f:
    s = f.read()

# 1. Update LOCALES.en.about
en_about_target = '''  "about": {
    "eyebrow": "01 / INTRODUCTION",
    "title": "ABOUT ME.",
    "lead": "Connecting business thinking, technology, and thoughtful design.",'''

en_about_replacement = '''  "about": {
    "eyebrow": "01 / INTRODUCTION",
    "title": "ABOUT <em>ME</em>",
    "greeting": "Hi! I'm Azhara 👋",
    "typingPhrases": [
      "I'm an Information Systems Graduate",
      "I'm an Aspiring Business Analyst",
      "I'm an IT Governance Enthusiast",
      "I'm Interested in IT Risk & Compliance",
      "I'm Passionate About Digital Transformation"
    ],
    "lead": "Connecting <span>business thinking</span>, technology, and thoughtful design.",'''

if en_about_target in s:
    s = s.replace(en_about_target, en_about_replacement, 1)
    print("LOCALES.en.about updated successfully.")
else:
    print("Could not find en_about_target!")

# 2. Update LOCALES.id.about
id_about_target = '''  "about": {
    "eyebrow": "01 / PENGENALAN",
    "title": "TENTANG SAYA.",
    "lead": "Menghubungkan pemikiran bisnis, teknologi, dan desain yang cermat.",'''

id_about_replacement = '''  "about": {
    "eyebrow": "01 / PENGENALAN",
    "title": "TENTANG <em>SAYA</em>",
    "greeting": "Hai! Saya Azhara 👋",
    "typingPhrases": [
      "Saya Lulusan Sistem Informasi",
      "Saya Calon Business Analyst",
      "Saya Antusias terhadap Tata Kelola TI",
      "Saya Tertarik pada Risiko dan Kepatuhan TI",
      "Saya Antusias terhadap Transformasi Digital"
    ],
    "lead": "Menghubungkan <span>pemikiran bisnis</span>, teknologi, dan desain yang cermat.",'''

if id_about_target in s:
    s = s.replace(id_about_target, id_about_replacement, 1)
    print("LOCALES.id.about updated successfully.")
else:
    print("Could not find id_about_target!")

# 3. Add window.initAboutTyping(true) to window.setLanguage
set_lang_target = '''    // 6. Re-render Open Project Modal (if currently open, preserves active tab)
    if (typeof window.refreshOpenProjectModal === 'function') {
      window.refreshOpenProjectModal();
    }
  };'''

set_lang_replacement = '''    // 6. Re-render Open Project Modal (if currently open, preserves active tab)
    if (typeof window.refreshOpenProjectModal === 'function') {
      window.refreshOpenProjectModal();
    }

    // 7. Restart About Typing Animation (Phase 9B)
    if (typeof window.initAboutTyping === 'function') {
      window.initAboutTyping(true);
    }
  };'''

if set_lang_target in s:
    s = s.replace(set_lang_target, set_lang_replacement, 1)
    print("window.setLanguage updated with initAboutTyping.")
else:
    print("Could not find set_lang_target!")

# 4. Append window.initAboutTyping implementation
about_typing_code = """

// ==========================================================================
// PHASE 9B: ABOUT ME ROTATING TYPING ANIMATION
// ==========================================================================
let aboutTypingTimeoutId = null;
let currentAboutPhraseIndex = 0;
let currentAboutCharIndex = 0;
let isAboutDeleting = false;

window.initAboutTyping = function(restart) {
  if (aboutTypingTimeoutId) {
    clearTimeout(aboutTypingTimeoutId);
    aboutTypingTimeoutId = null;
  }

  const textEl = document.getElementById('about-typing-text');
  const srEl = document.getElementById('about-typing-sr');
  if (!textEl) return;

  const currentDict = (typeof LOCALES !== 'undefined' && LOCALES[currentLang]) ? LOCALES[currentLang] : null;
  const phrases = (currentDict && currentDict.about && Array.isArray(currentDict.about.typingPhrases) && currentDict.about.typingPhrases.length > 0)
    ? currentDict.about.typingPhrases
    : [
        "I'm an Information Systems Graduate",
        "I'm an Aspiring Business Analyst",
        "I'm an IT Governance Enthusiast",
        "I'm Interested in IT Risk & Compliance",
        "I'm Passionate About Digital Transformation"
      ];

  if (restart) {
    currentAboutPhraseIndex = 0;
    currentAboutCharIndex = 0;
    isAboutDeleting = false;
  }

  if (srEl) {
    srEl.textContent = phrases.join(' · ');
  }

  // Respect prefers-reduced-motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    textEl.textContent = phrases[0] || '';
    return;
  }

  function typeStep() {
    const targetPhrase = phrases[currentAboutPhraseIndex % phrases.length];

    if (isAboutDeleting) {
      currentAboutCharIndex--;
      textEl.textContent = targetPhrase.substring(0, currentAboutCharIndex);

      if (currentAboutCharIndex <= 0) {
        isAboutDeleting = false;
        currentAboutPhraseIndex = (currentAboutPhraseIndex + 1) % phrases.length;
        aboutTypingTimeoutId = setTimeout(typeStep, 450); // Pause before typing next phrase
        return;
      }
      aboutTypingTimeoutId = setTimeout(typeStep, 35); // Delete speed: 30–40ms
    } else {
      currentAboutCharIndex++;
      textEl.textContent = targetPhrase.substring(0, currentAboutCharIndex);

      if (currentAboutCharIndex >= targetPhrase.length) {
        isAboutDeleting = true;
        aboutTypingTimeoutId = setTimeout(typeStep, 2000); // Pause on complete phrase: 1800–2200ms
        return;
      }
      aboutTypingTimeoutId = setTimeout(typeStep, 60); // Typing speed: 55–70ms
    }
  }

  typeStep();
};

// Pause typing when tab is hidden, resume when active
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    if (aboutTypingTimeoutId) {
      clearTimeout(aboutTypingTimeoutId);
      aboutTypingTimeoutId = null;
    }
  } else {
    if (!aboutTypingTimeoutId && typeof window.initAboutTyping === 'function') {
      window.initAboutTyping(false);
    }
  }
});

// Initialize on DOM load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    window.initAboutTyping();
  });
} else {
  window.initAboutTyping();
}
"""

s = s + about_typing_code

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(s)
print("script.js updated successfully.")
