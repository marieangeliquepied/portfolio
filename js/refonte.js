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
            "what.uiux.desc": "Un design intuitif et soigné, avec des interfaces que les utilisateurs adorent.",

            "stack.projets": "Projets réalisés",
            "stack.skills": "Compétences",
            "stack.parcours": "Parcours",
            "stack.procedure": "Procédure de travail",
            "stack.soon": "Section à venir.",

            "filter.all": "Tous",
            "filter.saas": "SaaS",
            "filter.site": "Site web",
            "filter.app": "App mobile",
            "filter.label": "Filtrer par type",

            "type.saas": "SaaS",
            "type.site": "Site web",
            "type.app": "App mobile",

            "proj.open": "Voir le détail",
            "proj.visit": "Ouvrir le site",
            "proj.close": "Fermer",
            "proj.shots": "Captures à venir",
            "proj.mobile": "Mobile",
            "proj.tablet": "Tablette",
            "proj.desktop": "Ordinateur",
            "proj.description": "Description",
            "proj.why": "Pourquoi ? Quel besoin ?",
            "proj.process": "Processus de développement",
            "proj.stack": "Stack utilisée",
            "proj.next": "Prochaines étapes",
            "proj.link": "Voir le site / l'app",
            "proj.todo": "À compléter.",

            "pj.timoun.status": "En développement",
            "pj.timoun.desc": "Plateforme de mise en relation entre parents et professionnels de la garde d'enfants : recherche, profils, réservation et messagerie, avec authentification sécurisée.",
            "pj.noread.status": "Déployé",
            "pj.noread.desc": "Application de suivi de lecture installable (PWA) : bibliothèque personnelle, progression et statistiques, synchronisées en temps réel.",
            "pj.trivy.status": "En développement",
            "pj.trivy.desc": "Assistant de voyage qui aide à préparer sa valise : listes intelligentes selon la destination, la durée du séjour et la météo.",
            "pj.eclaireurs.status": "En développement",
            "pj.eclaireurs.desc": "Site web de l'association Les Éclaireurs, développé pendant mon stage. Pas encore déployé : démo à venir."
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
            "what.uiux.desc": "Intuitive, beautiful design with interfaces users love.",

            "stack.projets": "Projects",
            "stack.skills": "Skills",
            "stack.parcours": "Background",
            "stack.procedure": "How I work",
            "stack.soon": "Section coming soon.",

            "filter.all": "All",
            "filter.saas": "SaaS",
            "filter.site": "Website",
            "filter.app": "Mobile app",
            "filter.label": "Filter by type",

            "type.saas": "SaaS",
            "type.site": "Website",
            "type.app": "Mobile app",

            "proj.open": "View details",
            "proj.visit": "Open site",
            "proj.close": "Close",
            "proj.shots": "Screenshots coming soon",
            "proj.mobile": "Mobile",
            "proj.tablet": "Tablet",
            "proj.desktop": "Desktop",
            "proj.description": "Description",
            "proj.why": "Why? What need?",
            "proj.process": "Development process",
            "proj.stack": "Tech stack",
            "proj.next": "Next steps",
            "proj.link": "Visit site / app",
            "proj.todo": "Coming soon.",

            "pj.timoun.status": "In development",
            "pj.timoun.desc": "Platform connecting parents with childcare professionals: search, profiles, booking and messaging, with secure authentication.",
            "pj.noread.status": "Live",
            "pj.noread.desc": "Installable reading-tracker app (PWA): personal library, progress and statistics, synced in real time.",
            "pj.trivy.status": "In development",
            "pj.trivy.desc": "Travel assistant that helps you pack your suitcase: smart lists based on destination, trip length and weather.",
            "pj.eclaireurs.status": "In development",
            "pj.eclaireurs.desc": "Website for the Les Éclaireurs association, built during my internship. Not deployed yet: demo coming soon."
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

    // Exposé pour les autres scripts (popup projet) : traduction + langue courante
    window.refonteI18n = {
        t: function (key) {
            const table = dict[current] || dict[DEFAULT];
            return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : key;
        },
        lang: function () { return current; }
    };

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
