/* ============================================================
   CARTE DE VISITE — bilingue FR / EN (autonome)
   Même clé de stockage « lang » que le portfolio.
   ============================================================ */

(function () {
    "use strict";

    const KEY = "lang";
    const SUPPORTED = ["fr", "en"];

    const dict = {
        fr: {
            "role": "Développeuse Full Stack Web & Mobile",
            "avail": "Disponible pour de nouveaux projets",
            "loc": "Basée en Martinique, disponible à distance",
            "footer.legal": "Mentions légales",
            "footer.privacy": "Politique de confidentialité",
            "save": "Enregistrer mon contact",
            "save.sub": "Ajouter à mes contacts",
            "email": "M'écrire un email",
            "cv": "Télécharger mon CV",
            "cv.sub": "Format PDF",
            "portfolio": "Voir mon portfolio",
            "linkedin.sub": "Me retrouver sur LinkedIn",
            "github.sub": "Mes projets en code",
            "qr.title": "Partagez ma carte",
            "qr.text": "Scannez ce QR code avec l'appareil photo de votre téléphone pour retrouver mes coordonnées, mon CV et mon portfolio."
        },
        en: {
            "role": "Full Stack Web & Mobile Developer",
            "avail": "Available for new projects",
            "loc": "Based in Martinique, available remotely",
            "footer.legal": "Legal notice",
            "footer.privacy": "Privacy policy",
            "save": "Save my contact",
            "save.sub": "Add to your contacts",
            "email": "Email me",
            "cv": "Download my CV",
            "cv.sub": "PDF format",
            "portfolio": "View my portfolio",
            "linkedin.sub": "Find me on LinkedIn",
            "github.sub": "My projects in code",
            "qr.title": "Share my card",
            "qr.text": "Scan this QR code with your phone's camera to get my contact details, my CV and my portfolio."
        }
    };

    const btn = document.getElementById("lang-toggle");
    const label = btn ? btn.querySelector("[data-lang-label]") : null;
    let current = "fr";

    function initial() {
        let saved = null;
        try { saved = localStorage.getItem(KEY); } catch (e) {}
        if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
        const nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
        return SUPPORTED.indexOf(nav) !== -1 ? nav : "fr";
    }

    function setLang(lang, persist) {
        current = lang;
        document.documentElement.setAttribute("lang", lang);
        if (persist) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            const v = dict[lang][el.getAttribute("data-i18n")];
            if (typeof v === "string") el.textContent = v;
        });
        if (label) label.textContent = lang === "fr" ? "EN" : "FR";
        if (btn) btn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    }

    setLang(initial(), false);

    if (btn) {
        btn.addEventListener("click", function () {
            setLang(current === "fr" ? "en" : "fr", true);
        });
    }
})();
