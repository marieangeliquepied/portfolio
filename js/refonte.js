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
            "loc": "Basée en Martinique, disponible à distance",
            "footer.legal": "Mentions légales",
            "footer.privacy": "Politique de confidentialité",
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

            "stack.projets": "Projets",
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
            "proj.stack": "Stack et outils",
            "proj.next": "Prochaines étapes",
            "proj.link": "Voir le site / l'app",
            "proj.todo": "À compléter.",

            "pj.timoun.status": "En développement",
            "pj.timoun.desc": "Plateforme de mise en relation entre parents et professionnels de la garde d'enfants : recherche, profils, réservation et messagerie, avec authentification sécurisée.",
            "pj.noread.status": "En ligne",
            "pj.noread.desc": "Application de suivi de lecture installable (PWA) : bibliothèque personnelle, progression et statistiques, synchronisées en temps réel.",
            "pj.trivy.status": "En développement",
            "pj.trivy.desc": "Assistant de voyage qui aide à préparer sa valise : listes intelligentes selon la destination, la durée du séjour et la météo.",
            "pj.eclaireurs.status": "En développement",
            "pj.eclaireurs.desc": "Site web de l'association Les Éclaireurs, développé pendant mon stage.",
            "pj.timoun.why": "Aujourd'hui, trouver un mode de garde passe surtout par de nombreux groupes Facebook où les informations ne sont pas toujours à jour, et par quelques sites existants qui manquent eux aussi de données fiables. J'ai créé Ti Moun, un SaaS, pour faciliter les échanges entre des profils de parents sérieux et des structures agréées.",
            "pj.eclaireurs.why": "L'association avait besoin d'une visibilité en ligne : un site vitrine, un espace pour les adhérents avec différentes fonctionnalités, et un back-office pour gérer le site et l'espace adhérent. Comme il n'y a pas de profil technique au sein de l'association, cette gestion devait être simple à prendre en main.",
            "pj.noread.why": "C'est d'abord un besoin personnel : j'avais besoin d'une application pour suivre mes lectures, alors je l'ai créée pour moi. Je l'ai ensuite présentée sur les réseaux sociaux, où des personnes se sont montrées intéressées.",
            "pj.trivy.why": "Trivy est né d'un projet de hackathon réalisé pendant ma formation DWWM. Préparer sa valise est une corvée que beaucoup de personnes partagent : grâce à l'IA, l'application crée des listes intelligentes selon la destination, la durée du séjour et la météo, pour retirer cette charge mentale.",
            "proj.step.1": "Idée ou problème",
            "proj.step.2": "Cadrage",
            "proj.step.3": "Conception",
            "proj.step.4": "Maquettes",
            "proj.step.5": "Développement",
            "proj.step.6": "Tests",
            "proj.step.7": "Mise en production (MVP)",
            "proj.step.8": "Amélioration continue",
            "pj.timoun.next.1": "Continuer le développement",
            "pj.timoun.next.2": "Refonte UI/UX",
            "pj.eclaireurs.next.1": "Mise en ligne",
            "pj.eclaireurs.next.2": "Refonte UI/UX",
            "pj.eclaireurs.next.3": "Configurer le serveur d'hébergement",
            "pj.noread.next.1": "Publier l'application sur les stores iOS et Android (aujourd'hui en PWA)",
            "pj.noread.next.2": "Refonte UI/UX",
            "pj.trivy.next.1": "Continuer le développement",
            "pj.trivy.next.2": "Publier l'application sur les stores iOS et Android",

            "skills.front.title": "Frontend",
            "skills.front.desc": "Interfaces responsive, accessibles et design d'expérience utilisateur.",
            "skills.back.title": "Backend",
            "skills.back.desc": "API, logique serveur, bases de données relationnelles et analyse de données.",
            "skills.tools.title": "Outils, Design & IA",
            "skills.tools.desc": "Versionnement, déploiement cloud, environnement de développement, design et IA.",
            "skills.more.heading": "Autres compétences",
            "skills.data.title": "Data",
            "skills.data.t3": "Excel avancé",
            "skills.mgmt.title": "Gestion & administratif",
            "skills.mgmt.t1": "Coordination d'activité",
            "skills.mgmt.t2": "Planning",
            "skills.mgmt.t3": "Suivi administratif et pédagogique",
            "skills.mgmt.t4": "Optimisation de process",
            "skills.lang.title": "Langues",
            "skills.lang.t1": "Français (langue maternelle)",
            "skills.lang.t2": "Anglais (intermédiaire)",
            "skills.lang.t3": "Créole martiniquais (natif)",
            "skills.soft.title": "Savoir-être",
            "skills.soft.t1": "Autonomie",
            "skills.soft.t2": "Rigueur",
            "skills.soft.t3": "Adaptabilité",
            "skills.soft.t4": "Proactivité",
            "skills.soft.t5": "Esprit analytique",
            "skills.soft.t6": "Apprentissage rapide",

            "parcours.exp.heading": "Expériences & Stages",
            "parcours.exp.eclaireurs.title": "Stage — Développeuse web",
            "parcours.exp.eclaireurs.date": "Août – Oct. 2026",
            "parcours.exp.eclaireurs.org": "Association Les Éclaireurs · Martinique",
            "parcours.exp.eclaireurs.desc": "Conception et développement du site web de l'association : base de données, back-office et interface publique (Laravel, PHP, MySQL).",
            "parcours.exp.data.title": "Analyste de données",
            "parcours.exp.data.desc": "Nettoyage et organisation de bases de données (SQL, Python), création de dashboards interactifs, études de marché et sondages.",
            "parcours.exp.coord.title": "Coordinatrice d'activité",
            "parcours.exp.coord.org": "Centre de formation · Martinique",
            "parcours.exp.coord.desc": "Gestion des plannings et dossiers pédagogiques, tableaux de bord Excel, reporting mensuel et digitalisation des inscriptions.",
            "parcours.exp.ecom.title": "Auto-entrepreneure — E-commerce",
            "parcours.exp.ecom.desc": "Gestion complète d'une boutique en ligne, logistique, service client et gestion des données produits.",
            "parcours.exp.admin.title": "Assistante Administrative & Formation",
            "parcours.exp.admin.org": "Prisme Ingénierie · Martinique",
            "parcours.exp.admin.desc": "Gestion des dossiers de formation, préparation aux audits Qualiopi, accueil et support administratif.",

            "parcours.edu.heading": "Formations",
            "parcours.edu.ibm.title": "Certificat Professionnel UI/UX Designer",
            "parcours.edu.ibm.badge": "En cours",
            "parcours.edu.ibm.org": "IBM · En ligne · Débuté en novembre 2026",
            "parcours.edu.dwwm.title": "Développeuse Web & Web Mobile",
            "parcours.edu.dwwm.badge": "Jury passé · Résultats en attente",
            "parcours.edu.dwwm.org": "Titre professionnel RNCP (niveau 5) · IMFPA · Terminée en novembre 2026",
            "parcours.edu.google.title": "Certificat Google Data Analytics",
            "parcours.edu.google.org": "Coursera · Distanciel",
            "parcours.edu.bachelor.title": "Bachelor Gestionnaire RH",
            "parcours.edu.bachelor.org": "ESTC Marseille · Distanciel",
            "parcours.edu.bts.title": "BTS Assistant Manager",
            "parcours.edu.bts.org": "Lycée technique Joseph Gaillard · Martinique",
            "parcours.exp.more": "+ d'autres expériences professionnelles",
            "parcours.edu.more": "+ d'autres diplômes / formations",
            "parcours.exp.less": "Masquer les autres expériences",
            "parcours.edu.less": "Masquer les autres formations",
            "parcours.exp.standard.title": "Standardiste",
            "parcours.exp.standard.org": "IG Gestion Patrimoine · Laval, Canada",
            "parcours.exp.standard.desc": "Accueil physique et téléphonique des clients, orientation vers les conseillers en gestion de patrimoine, réception et gestion du courrier.",
            "parcours.exp.sae.title": "Agent administrative",
            "parcours.exp.sae.org": "SAE Le Bois Joli · Martinique",
            "parcours.exp.sae.desc": "Rédaction des rapports d'accompagnement, suivi des entrées et sorties des jeunes, accueil téléphonique, gestion des mails, communication interne et externe.",
            "parcours.exp.idees.title": "Adjointe de direction",
            "parcours.exp.idees.org": "Idées Plus · Martinique",
            "parcours.exp.idees.desc": "Informatisation de données comptables, saisie des éléments de paie, facturation, gestion des plannings des employées, accueil et caisse.",
            "parcours.exp.securinfor.title": "Chargée de projet",
            "parcours.exp.securinfor.org": "Securinfor (infogérance de parc bureautique) · Rungis, France",
            "parcours.exp.securinfor.desc": "Gestion du planning d'une équipe de 10 techniciens et suivi de projet, gestion des stocks de matériel informatique, rapports au superviseur.",
            "parcours.exp.europa.title": "Stage — Stagiaire à l'accueil",
            "parcours.exp.europa.org": "Europa School of English · Bournemouth, Angleterre",
            "parcours.exp.europa.desc": "Accueil d'étudiants étrangers venus perfectionner leur anglais, en contexte anglophone.",
            "parcours.exp.elec.title": "Stage — Stagiaire en comptabilité",
            "parcours.exp.elec.org": "Électronique Plus · Trinité, Martinique",
            "parcours.exp.elec.desc": "Comptabilité, rapprochements bancaires, tri des factures, devis.",
            "parcours.edu.bac.title": "Baccalauréat Gestion et Finance d'entreprise",

            "proc.s1.title": "RDV client",
            "proc.s1.desc": "Échange sur le besoin, les objectifs et le contexte du projet.",
            "proc.s2.title": "Audit & cadrage",
            "proc.s2.desc": "Phase d'audit, cadrage du périmètre et rédaction du cahier des charges.",
            "proc.s3.title": "Conception",
            "proc.s3.desc": "Choix techniques, architecture et modélisation des données.",
            "proc.s4.title": "Maquettes & prototype",
            "proc.s4.desc": "Wireframes, design d'interface et prototype interactif.",
            "proc.s5.title": "Développement & tests",
            "proc.s5.desc": "Développement (code), intégration et tests fonctionnels.",
            "proc.s6.title": "Mise en production (MVP)",
            "proc.s6.desc": "Déploiement, vérifications finales et mise en ligne d'une première version (MVP).",
            "proc.s7.title": "Amélioration continue",
            "proc.s7.desc": "Suivi après le lancement, retours des utilisateurs, nouvelles fonctionnalités, performance et scalabilité du produit.",

            "services.title": "Mes services",
            "services.soon": "Visuel à venir",
            "services.mobile.title": "Application mobile (iOS & Android)",
            "services.mobile.short": "Application mobile",
            "services.mobile.desc": "Applications cross-platform fluides et soignées, adaptées à vos utilisateurs.",
            "services.web.title": "Application Web",
            "services.web.desc": "Sites vitrines et applications web sur mesure, rapides et responsives.",
            "services.saas.title": "SaaS",
            "services.saas.desc": "Plateformes complètes avec authentification, base de données et tableaux de bord.",
            "services.uiux.title": "Refonte UI/UX design",
            "services.uiux.desc": "Modernisation d'interfaces, maquettes Figma et amélioration de l'expérience.",

            "footer.links": "Liens rapides",
            "footer.services": "Services",
            "footer.cta.title": "Travaillons ensemble !",
            "footer.cta.text": "Un projet, une opportunité ou une refonte en tête ? Écrivez-moi, je réponds avec plaisir.",
            "footer.cta.btn": "Me contacter"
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
            "loc": "Based in Martinique, available remotely",
            "footer.legal": "Legal notice",
            "footer.privacy": "Privacy policy",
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
            "proj.stack": "Stack & tools",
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
            "pj.eclaireurs.desc": "Website for the Les Éclaireurs association, built during my internship.",
            "pj.timoun.why": "Today, finding childcare mostly means browsing many Facebook groups where information isn't always up to date, plus a few existing websites that also lack reliable data. I built Ti Moun, a SaaS, to make exchanges easier between serious parents and approved childcare providers.",
            "pj.eclaireurs.why": "The association needed an online presence: a showcase website, a members' area with several features, and a back-office to manage both the site and the members' area. Since nobody in the association is technical, managing it had to be simple.",
            "pj.noread.why": "It started as a personal need: I wanted an app to track my reading, so I built one for myself. I then shared it on social media, where people showed interest.",
            "pj.trivy.why": "Trivy was born from a hackathon project during my DWWM training. Packing a suitcase is a chore many people share: thanks to AI, the app creates smart lists based on destination, trip length and weather, taking that mental load off.",
            "proj.step.1": "Idea or problem",
            "proj.step.2": "Scoping",
            "proj.step.3": "Design",
            "proj.step.4": "Mockups",
            "proj.step.5": "Development",
            "proj.step.6": "Testing",
            "proj.step.7": "Launch (MVP)",
            "proj.step.8": "Continuous improvement",
            "pj.timoun.next.1": "Keep developing the platform",
            "pj.timoun.next.2": "UI/UX redesign",
            "pj.eclaireurs.next.1": "Go online",
            "pj.eclaireurs.next.2": "UI/UX redesign",
            "pj.eclaireurs.next.3": "Set up the hosting server",
            "pj.noread.next.1": "Publish the app on the iOS and Android stores (currently a PWA)",
            "pj.noread.next.2": "UI/UX redesign",
            "pj.trivy.next.1": "Keep developing the app",
            "pj.trivy.next.2": "Publish the app on the iOS and Android stores",

            "skills.front.title": "Frontend",
            "skills.front.desc": "Responsive, accessible interfaces and user-centered UI/UX design.",
            "skills.back.title": "Backend",
            "skills.back.desc": "APIs, server logic, relational databases and data analysis.",
            "skills.tools.title": "Tools, Design & AI",
            "skills.tools.desc": "Version control, cloud deployment, development environment, design and AI.",
            "skills.more.heading": "Other skills",
            "skills.data.title": "Data",
            "skills.data.t3": "Advanced Excel",
            "skills.mgmt.title": "Management & administration",
            "skills.mgmt.t1": "Activity coordination",
            "skills.mgmt.t2": "Scheduling",
            "skills.mgmt.t3": "Administrative and training follow-up",
            "skills.mgmt.t4": "Process optimisation",
            "skills.lang.title": "Languages",
            "skills.lang.t1": "French (native)",
            "skills.lang.t2": "English (intermediate)",
            "skills.lang.t3": "Martinican Creole (native)",
            "skills.soft.title": "Soft skills",
            "skills.soft.t1": "Autonomy",
            "skills.soft.t2": "Rigor",
            "skills.soft.t3": "Adaptability",
            "skills.soft.t4": "Proactivity",
            "skills.soft.t5": "Analytical mind",
            "skills.soft.t6": "Fast learner",

            "parcours.exp.heading": "Experience & Internships",
            "parcours.exp.eclaireurs.title": "Internship — Web Developer",
            "parcours.exp.eclaireurs.date": "Aug – Oct 2026",
            "parcours.exp.eclaireurs.org": "Les Éclaireurs Association · Martinique",
            "parcours.exp.eclaireurs.desc": "Designed and built the association's website: database, back-office and public interface (Laravel, PHP, MySQL).",
            "parcours.exp.data.title": "Data Analyst",
            "parcours.exp.data.desc": "Database cleaning and structuring (SQL, Python), interactive dashboards, market research and surveys.",
            "parcours.exp.coord.title": "Activity Coordinator",
            "parcours.exp.coord.org": "Training Center · Martinique",
            "parcours.exp.coord.desc": "Schedule and curriculum management, Excel dashboards, monthly reporting and registration digitization.",
            "parcours.exp.ecom.title": "Self-employed — E-commerce",
            "parcours.exp.ecom.desc": "End-to-end management of an online store, logistics, customer service and product data.",
            "parcours.exp.admin.title": "Administrative & Training Assistant",
            "parcours.exp.admin.org": "Prisme Ingénierie · Martinique",
            "parcours.exp.admin.desc": "Training file management, Qualiopi audit preparation, reception and administrative support.",

            "parcours.edu.heading": "Education",
            "parcours.edu.ibm.title": "IBM UI/UX Designer Professional Certificate",
            "parcours.edu.ibm.badge": "In progress",
            "parcours.edu.ibm.org": "IBM · Online · Started November 2026",
            "parcours.edu.dwwm.title": "Web & Mobile Web Developer",
            "parcours.edu.dwwm.badge": "Jury completed · Awaiting results",
            "parcours.edu.dwwm.org": "RNCP Professional Title (Level 5) · IMFPA · Completed November 2026",
            "parcours.edu.google.title": "Google Data Analytics Certificate",
            "parcours.edu.google.org": "Coursera · Remote",
            "parcours.edu.bachelor.title": "Bachelor in HR Management",
            "parcours.edu.bachelor.org": "ESTC Marseille · Remote",
            "parcours.edu.bts.title": "BTS Assistant Manager",
            "parcours.edu.bts.org": "Lycée technique Joseph Gaillard · Martinique",
            "parcours.exp.more": "+ other professional experiences",
            "parcours.edu.more": "+ other degrees & training",
            "parcours.exp.less": "Hide other experiences",
            "parcours.edu.less": "Hide other training",
            "parcours.exp.standard.title": "Receptionist",
            "parcours.exp.standard.org": "IG Gestion Patrimoine · Laval, Canada",
            "parcours.exp.standard.desc": "Front-desk and phone reception of clients, directing them to wealth management advisors, handling incoming mail.",
            "parcours.exp.sae.title": "Administrative officer",
            "parcours.exp.sae.org": "SAE Le Bois Joli · Martinique",
            "parcours.exp.sae.desc": "Writing support reports, tracking young people's arrivals and departures, phone reception, email management, internal and external communication.",
            "parcours.exp.idees.title": "Deputy manager",
            "parcours.exp.idees.org": "Idées Plus · Martinique",
            "parcours.exp.idees.desc": "Computerising accounting data, payroll entry, invoicing, staff scheduling, reception and cash desk.",
            "parcours.exp.securinfor.title": "Project coordinator",
            "parcours.exp.securinfor.org": "Securinfor (managed IT services for office equipment) · Rungis, France",
            "parcours.exp.securinfor.desc": "Scheduling a team of 10 technicians and project follow-up, IT equipment stock management, reporting to the supervisor.",
            "parcours.exp.europa.title": "Internship — Reception intern",
            "parcours.exp.europa.org": "Europa School of English · Bournemouth, England",
            "parcours.exp.europa.desc": "Welcoming international students improving their English, in an English-speaking setting.",
            "parcours.exp.elec.title": "Internship — Accounting intern",
            "parcours.exp.elec.org": "Électronique Plus · Trinité, Martinique",
            "parcours.exp.elec.desc": "Accounting, bank reconciliations, invoice sorting, quotes.",
            "parcours.edu.bac.title": "Baccalauréat — Business Management & Finance",

            "proc.s1.title": "Client meeting",
            "proc.s1.desc": "Discussing your needs, goals and project context.",
            "proc.s2.title": "Audit & scoping",
            "proc.s2.desc": "Audit phase, scope definition and functional specifications.",
            "proc.s3.title": "Architecture",
            "proc.s3.desc": "Technical choices, architecture and data modeling.",
            "proc.s4.title": "Wireframes & prototype",
            "proc.s4.desc": "Wireframes, UI design and interactive prototype.",
            "proc.s5.title": "Development & testing",
            "proc.s5.desc": "Coding, integration and functional testing.",
            "proc.s6.title": "Launch (MVP)",
            "proc.s6.desc": "Deployment, final checks and going live with a first version (MVP).",
            "proc.s7.title": "Continuous improvement",
            "proc.s7.desc": "Post-launch monitoring, user feedback, new features, performance and scalability of the product.",

            "services.title": "My services",
            "services.soon": "Visual coming soon",
            "services.mobile.title": "Mobile App (iOS & Android)",
            "services.mobile.short": "Mobile App",
            "services.mobile.desc": "Smooth, polished cross-platform apps tailored to your users.",
            "services.web.title": "Web Application",
            "services.web.desc": "Custom websites and web apps, fast and responsive.",
            "services.saas.title": "SaaS",
            "services.saas.desc": "Complete platforms with authentication, databases and dashboards.",
            "services.uiux.title": "UI/UX Redesign",
            "services.uiux.desc": "Interface modernization, Figma mockups and UX improvements.",

            "footer.links": "Quick links",
            "footer.services": "Services",
            "footer.cta.title": "Let's work together!",
            "footer.cta.text": "Have a project, opportunity or redesign in mind? Reach out, I'd love to chat.",
            "footer.cta.btn": "Contact me"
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
    const rightGroup = document.querySelector(".rnav__group--right");
    const langBtn = document.getElementById("lang-toggle");
    const themeBtn = document.getElementById("theme-toggle");
    if (!nav || !toggle || !menu) return;

    // Sur mobile (<= 820px), déplacer langue et thème dans le menu burger sous les onglets
    const mq = window.matchMedia("(max-width: 820px)");
    let mobileActions = null;

    function syncActionsLocation() {
        if (!rightGroup || !langBtn || !themeBtn) return;
        if (mq.matches) {
            if (!mobileActions) {
                mobileActions = document.createElement("li");
                mobileActions.className = "rnav__mobile-actions";
                menu.appendChild(mobileActions);
            }
            mobileActions.appendChild(langBtn);
            mobileActions.appendChild(themeBtn);
        } else {
            rightGroup.insertBefore(langBtn, toggle);
            rightGroup.insertBefore(themeBtn, toggle);
            if (mobileActions && mobileActions.parentNode) {
                mobileActions.parentNode.removeChild(mobileActions);
                mobileActions = null;
            }
        }
    }

    syncActionsLocation();
    if (mq.addEventListener) {
        mq.addEventListener("change", syncActionsLocation);
    } else if (mq.addListener) {
        mq.addListener(syncActionsLocation);
    }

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
