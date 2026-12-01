/* ============================================================
   REFONTE — Dossiers empilés (accordéon), filtres & popup projet
   ============================================================
   1. Accordéon : un seul dossier ouvert à la fois, animé via
      grid-template-rows (0fr → 1fr) ; panneaux fermés mis en `inert`.
   2. Filtres projets : Tous / SaaS / Site web / App mobile.
   3. Popup projet : modale accessible (role=dialog, piège de focus,
      Échap, clic sur le fond), contenu cloné depuis la carte.
   Respecte prefers-reduced-motion.
   ============================================================ */

(function () {
    "use strict";

    const reduceMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- 1. Accordéon (dossiers empilés) ---------- */
    (function () {
        const stacks = Array.from(document.querySelectorAll(".stack[data-stack]"));
        if (!stacks.length) return;

        function panelOf(stack) { return stack.querySelector(".stack__panel"); }
        function tabOf(stack) { return stack.querySelector(".stack__tab"); }

        function setOpen(stack, open) {
            const tab = tabOf(stack);
            const panel = panelOf(stack);
            stack.classList.toggle("is-open", open);
            tab.setAttribute("aria-expanded", open ? "true" : "false");
            if (open) {
                panel.removeAttribute("inert");
                panel.hidden = false;
            } else {
                panel.setAttribute("inert", "");
            }
        }

        function openStack(stack) {
            stacks.forEach(function (s) { setOpen(s, s === stack); });
        }

        stacks.forEach(function (stack) {
            const open = stack.classList.contains("is-open");
            setOpen(stack, open);
            tabOf(stack).addEventListener("click", function () {
                const willOpen = !stack.classList.contains("is-open");
                if (willOpen) {
                    openStack(stack);
                } else {
                    setOpen(stack, false);
                }
            });
        });

        // Ouvrir le dossier correspondant lors d'un clic sur un lien ancre (#projets, #competences, etc.)
        function openByHash(hash) {
            if (!hash || hash.length < 2) return;
            const target = document.getElementById(hash.slice(1));
            if (target && target.matches(".stack[data-stack]")) {
                openStack(target);
            }
        }

        document.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener("click", function () {
                openByHash(link.getAttribute("href"));
            });
        });

        window.addEventListener("hashchange", function () {
            openByHash(window.location.hash);
        });

        if (window.location.hash) openByHash(window.location.hash);
    })();

    /* ---------- 2. Filtres projets ---------- */
    (function () {
        const filters = Array.from(document.querySelectorAll(".pfilter"));
        const folders = Array.from(document.querySelectorAll(".pfolder"));
        if (!filters.length || !folders.length) return;

        function apply(type) {
            folders.forEach(function (f) {
                const show = type === "all" || f.getAttribute("data-type") === type;
                f.hidden = !show;
            });
        }

        filters.forEach(function (btn) {
            btn.addEventListener("click", function () {
                filters.forEach(function (b) {
                    b.classList.toggle("is-active", b === btn);
                    b.setAttribute("aria-pressed", b === btn ? "true" : "false");
                });
                apply(btn.getAttribute("data-filter"));
            });
            btn.setAttribute(
                "aria-pressed",
                btn.classList.contains("is-active") ? "true" : "false"
            );
        });
    })();

    /* ---------- 3. Popup projet ---------- */
    (function () {
        const modal = document.getElementById("pj-modal");
        if (!modal) return;

        const dialog = modal.querySelector(".modal__dialog");
        const titleEl = modal.querySelector(".modal__title");
        const statusEl = modal.querySelector(".pj-status");
        const typeEl = modal.querySelector(".pj-type");
        const bodyEl = modal.querySelector(".modal__body");

        let lastFocused = null;
        const FOCUSABLE =
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

        function t(key) {
            return window.refonteI18n ? window.refonteI18n.t(key) : key;
        }

        function open(card) {
            lastFocused = document.activeElement;

            const slug = card.querySelector("[data-project]").getAttribute("data-project");
            titleEl.textContent = card.querySelector(".pfolder__name").textContent;

            const statusTxt = t("pj." + slug + ".status");
            statusEl.textContent = statusTxt;
            statusEl.hidden = !statusTxt;

            const typeSrc = card.querySelector(".pfolder__type");
            typeEl.textContent = typeSrc ? typeSrc.textContent : "";
            typeEl.hidden = !typeSrc;

            bodyEl.innerHTML = "";
            const details = card.querySelector(".project-details");
            if (details) {
                const clone = details.cloneNode(true);
                clone.removeAttribute("hidden");
                clone.classList.remove("project-details");
                clone.classList.add("pd");
                bodyEl.appendChild(clone);
            }

            modal.hidden = false;
            document.body.classList.add("modal-open");
            requestAnimationFrame(function () { modal.classList.add("is-open"); });

            (modal.querySelector(".modal__close") || dialog).focus();
            document.addEventListener("keydown", onKeydown);
        }

        function close() {
            if (modal.hidden) return;
            modal.classList.remove("is-open");
            document.removeEventListener("keydown", onKeydown);
            document.body.classList.remove("modal-open");
            setTimeout(function () {
                modal.hidden = true;
                bodyEl.innerHTML = "";
            }, reduceMotion ? 0 : 220);
            if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
        }

        function onKeydown(e) {
            if (e.key === "Escape") { e.preventDefault(); close(); return; }
            if (e.key === "Tab") {
                const items = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
                    function (el) { return el.offsetParent !== null || el === document.activeElement; }
                );
                if (!items.length) { e.preventDefault(); dialog.focus(); return; }
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault(); last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault(); first.focus();
                }
            }
        }

        document.querySelectorAll(".pfolder__open").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const card = btn.closest(".pfolder");
                if (card) open(card);
            });
        });

        modal.querySelectorAll("[data-close-pj]").forEach(function (el) {
            el.addEventListener("click", close);
        });
    })();
    /* ---------- 4. Services + projets : animation des dossiers sur écran tactile ---------- */
    (function () {
        const cards = Array.from(document.querySelectorAll(".srvcard, .pfolder"));
        if (!cards.length) return;
        // Sur ordinateur, le survol suffit ; ici on ne traite que le tactile.
        const touch = window.matchMedia && window.matchMedia("(hover: none)").matches;
        if (!touch || reduceMotion || !("IntersectionObserver" in window)) return;

        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                e.target.classList.toggle("is-peek", e.isIntersecting);
            });
        }, { threshold: 0.7 });

        cards.forEach(function (c) { io.observe(c); });
    })();
})();
