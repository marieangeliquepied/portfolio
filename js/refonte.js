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
            "hero.hi": "Bonjour, je suis 👋",
            "hero.role": "Développeuse Full Stack Web & Mobile",
            "hero.desc": "Je conçois des applications web et mobile complètes, de la réflexion jusqu'à la mise en production, avec soin, clarté et des projets qui ont du sens.",
            "hero.cta_projects": "Mes projets",
            "hero.cta_contact": "Me contacter",
            "badge.role": "Développeuse Full Stack",
            "badge.tag": "Portfolio",
            "avail.status": "Disponible",
            "avail.text": "J'accepte de nouveaux projets.",
            "avail.cv": "Télécharger mon CV",
            "what.title": "Ce que je fais",
            "what.web.title": "Développement web",
            "what.web.desc": "Je construis des sites web responsive et performants avec des stacks modernes.",
            "what.mobile.title": "Développement mobile",
            "what.mobile.desc": "Des applications mobile cross-platform, à l'interface soignée et aux performances fluides.",
            "what.backend.title": "Développement back-end",
            "what.backend.desc": "Des API RESTful, des bases de données et des serveurs évolutifs.",
            "what.uiux.title": "UI / UX Design",
            "what.uiux.desc": "Un design intuitif et soigné, avec des interfaces que les utilisateurs adorent."
        },
        en: {
            "nav.projects": "Projects",
            "nav.skills": "Skills",
            "nav.parcours": "Background",
            "nav.procedure": "Process",
            "nav.services": "Services",
            "nav.contact": "Contact",
            "hero.hi": "Hi, I'm 👋",
            "hero.role": "Full Stack Web & Mobile Developer",
            "hero.desc": "I build complete web and mobile applications, from first idea to production — with care, clarity, and projects that mean something.",
            "hero.cta_projects": "My projects",
            "hero.cta_contact": "Contact me",
            "badge.role": "Full Stack Developer",
            "badge.tag": "Portfolio",
            "avail.status": "Available",
            "avail.text": "I'm taking on new projects.",
            "avail.cv": "Download my CV",
            "what.title": "What I do",
            "what.web.title": "Web Development",
            "what.web.desc": "I build responsive, high-performance websites with modern stacks.",
            "what.mobile.title": "Mobile Development",
            "what.mobile.desc": "Cross-platform mobile apps with a clean UI and smooth performance.",
            "what.backend.title": "Back-end Development",
            "what.backend.desc": "RESTful APIs, databases and scalable servers.",
            "what.uiux.title": "UI / UX Design",
            "what.uiux.desc": "Intuitive, beautiful design with interfaces users love."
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

/* ============================================================
   NAVBAR — menu burger (mobile / tablette)
   ============================================================ */

(function () {
    const nav = document.querySelector(".rnav");
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    if (!nav || !toggle || !menu) return;

    function setOpen(open) {
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
        setOpen(!nav.classList.contains("is-open"));
    });

    // Fermer au clic sur un lien du menu
    menu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { setOpen(false); });
    });

    // Fermer au clic en dehors de la navbar
    document.addEventListener("click", function (e) {
        if (nav.classList.contains("is-open") && !nav.contains(e.target)) setOpen(false);
    });

    // Fermer avec Échap
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("is-open")) {
            setOpen(false);
            toggle.focus();
        }
    });
})();
