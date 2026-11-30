/* ============================================================
   REFONTE — bilingue FR / EN (autonome, traductions intégrées)
   ============================================================
   On étendra l'objet `dict` au fur et à mesure des sections.
   ============================================================ */

(function () {
    const STORAGE_KEY = "lang";
    const SUPPORTED = ["fr", "en"];
    const DEFAULT = "fr";

    const dict = {
        fr: {
            "nav.projects": "Projets",
            "nav.skills": "Compétences",
            "nav.parcours": "Parcours",
            "nav.procedure": "Procédure",
            "nav.services": "Services",
            "nav.contact": "Contact",
            "hero.hi": "Hi 👋",
            "hero.role": "Développeuse Full Stack Web & Mobile",
            "hero.desc": "Je conçois des applications web et mobile complètes, de la réflexion jusqu'à la mise en production, avec soin, clarté et des projets qui ont du sens.",
            "hero.cta_projects": "Mes projets",
            "hero.cta_contact": "Me contacter",
            "badge.role": "Développeuse Full Stack",
            "badge.tag": "Portfolio",
            "avail.status": "Disponible",
            "avail.text": "J'accepte de nouveaux projets.",
            "avail.cv": "Télécharger mon CV"
        },
        en: {
            "nav.projects": "Projects",
            "nav.skills": "Skills",
            "nav.parcours": "Background",
            "nav.procedure": "Process",
            "nav.services": "Services",
            "nav.contact": "Contact",
            "hero.hi": "Hi 👋",
            "hero.role": "Full Stack Web & Mobile Developer",
            "hero.desc": "I build complete web and mobile applications, from first idea to production — with care, clarity, and projects that mean something.",
            "hero.cta_projects": "My projects",
            "hero.cta_contact": "Contact me",
            "badge.role": "Full Stack Developer",
            "badge.tag": "Portfolio",
            "avail.status": "Available",
            "avail.text": "I'm taking on new projects.",
            "avail.cv": "Download my CV"
        }
    };

    const btn = document.getElementById("lang-toggle");
    const label = btn ? btn.querySelector("[data-lang-label]") : null;
    let current = null;

    function pickInitial() {
        let saved = null;
        try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
        if (saved && SUPPORTED.includes(saved)) return saved;
        const nav = (navigator.language || DEFAULT).slice(0, 2).toLowerCase();
        return SUPPORTED.includes(nav) ? nav : DEFAULT;
    }

    function apply(lang) {
        const table = dict[lang] || dict[DEFAULT];
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const v = table[el.getAttribute("data-i18n")];
            if (typeof v === "string") el.innerHTML = v;
        });
        document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
            const v = table[el.getAttribute("data-i18n-aria")];
            if (typeof v === "string") el.setAttribute("aria-label", v);
        });
    }

    function setLang(lang, persist) {
        current = lang;
        document.documentElement.setAttribute("lang", lang);
        if (persist) {
            try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
        }
        if (label) label.textContent = lang === "fr" ? "EN" : "FR";
        if (btn) {
            btn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
        }
        apply(lang);
    }

    setLang(pickInitial(), false);

    if (btn) {
        btn.addEventListener("click", function () {
            setLang(current === "fr" ? "en" : "fr", true);
        });
    }
})();
