/* ============================================================
   PROJECTS — popup détaillée des projets (cartes-dossiers)
   ============================================================
   - Ouvre une modale accessible au clic/clavier sur une carte.
   - Contenu injecté depuis le bloc .project-details de la carte
     (déjà traduit par language.js).
   - Galerie : charge assets/img/projects/<projet>-1, -2, … si présents,
     sinon affiche « Captures à venir ».
   ============================================================ */

(function () {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    const dialog = modal.querySelector(".modal__dialog");
    const titleEl = modal.querySelector(".modal__title");
    const statusEl = modal.querySelector(".modal__status");
    const bodyEl = modal.querySelector(".modal__body");
    const soonLabel = document.getElementById("gallery-soon-label");

    let lastFocused = null;

    const FOCUSABLE =
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    // --- Galerie : essaie plusieurs extensions pour chaque index ---
    function loadGallery(slug, mount) {
        const exts = ["png", "jpg", "jpeg", "webp"];
        const maxImages = 6;

        function tryIndex(i, done) {
            let e = 0;
            (function nextExt() {
                if (e >= exts.length) {
                    done(null);
                    return;
                }
                const src = "assets/img/projects/" + slug + "-" + i + "." + exts[e];
                const probe = new Image();
                probe.onload = function () {
                    done(src);
                };
                probe.onerror = function () {
                    e++;
                    nextExt();
                };
                probe.src = src;
            })();
        }

        function step(i) {
            if (i > maxImages) {
                finish();
                return;
            }
            tryIndex(i, function (src) {
                if (!src) {
                    finish();
                    return;
                }
                const img = document.createElement("img");
                img.className = "project-gallery__img";
                img.src = src;
                img.alt = "";
                img.loading = "lazy";
                mount.appendChild(img);
                step(i + 1);
            });
        }

        function finish() {
            if (!mount.querySelector("img")) {
                const p = document.createElement("p");
                p.className = "project-gallery__empty";
                p.textContent = soonLabel ? soonLabel.textContent : "Captures à venir";
                mount.appendChild(p);
            }
        }

        step(1);
    }

    function openModal(slug) {
        const card = document.querySelector('.project-folder[data-project="' + slug + '"]');
        if (!card) return;

        lastFocused = document.activeElement;

        titleEl.textContent = card.querySelector(".project-folder__title").textContent;
        const status = card.querySelector(".project-card__status");
        statusEl.textContent = status ? status.textContent : "";

        // Corps : galerie puis détails clonés
        bodyEl.innerHTML = "";
        const gallery = document.createElement("div");
        gallery.className = "project-gallery";
        bodyEl.appendChild(gallery);
        loadGallery(slug, gallery);

        const details = card.querySelector(".project-details");
        if (details) {
            const clone = details.cloneNode(true);
            clone.removeAttribute("hidden");
            clone.classList.remove("project-details");
            bodyEl.appendChild(clone);
        }

        modal.hidden = false;
        document.body.classList.add("modal-open");
        requestAnimationFrame(function () {
            modal.classList.add("is-open");
        });

        // Focus sur le bouton de fermeture
        const closeBtn = modal.querySelector(".modal__close");
        (closeBtn || dialog).focus();

        document.addEventListener("keydown", onKeydown);
    }

    function closeModal() {
        if (modal.hidden) return;
        modal.classList.remove("is-open");
        document.removeEventListener("keydown", onKeydown);
        document.body.classList.remove("modal-open");

        const reduce =
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Laisse le fondu se jouer (sauf mouvement réduit), puis masque
        setTimeout(function () {
            modal.hidden = true;
            bodyEl.innerHTML = "";
        }, reduce ? 0 : 220);

        if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
        }
    }

    function onKeydown(e) {
        if (e.key === "Escape") {
            e.preventDefault();
            closeModal();
            return;
        }
        if (e.key === "Tab") {
            const items = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
                (el) => el.offsetParent !== null || el === document.activeElement
            );
            if (!items.length) {
                e.preventDefault();
                dialog.focus();
                return;
            }
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    }

    // Déclencheurs d'ouverture
    document.querySelectorAll("[data-open-project]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openModal(btn.getAttribute("data-open-project"));
        });
    });

    // Fermeture : bouton, fond
    modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
        el.addEventListener("click", closeModal);
    });
})();
