# Portfolio — Marie-Angélique Pied

Portfolio personnel de **Marie-Angélique Pied**, développeuse full stack web & mobile, basée en Martinique et disponible à distance.
Site statique, léger et responsive, présentant mon parcours, mes compétences et mes projets.

🔗 **En ligne : [marieangeliquepied.dev](https://marieangeliquepied.dev)**

## Aperçu

- 🎨 **Thème clair / sombre** avec préférence système et mémorisation du choix
- 🌍 **Bilingue FR / EN** (détection de la langue du navigateur, choix mémorisé)
- 📱 **Responsive** (mobile, tablette, desktop), menu burger sur petits écrans
- 🌸 Palette rose raffiné, typographies *Manrope* et *Inter*
- 🗂️ Dossiers empilés animés (Projets, Compétences, Parcours, Procédure), popup détaillée par projet
- 📇 **Carte de visite numérique** (`/carte.html`) avec QR code, contact `.vcf`, CV, LinkedIn et GitHub
- 📄 CV téléchargeable
- 📊 **Mesure d'audience avec [Umami](https://umami.is)** : sans cookie, anonyme, sans bandeau de consentement
- 🔒 Respect de la vie privée : polices hébergées sur le site (aucun appel à Google), aucun cookie de suivi, [mentions légales](mentions-legales.html) et [politique de confidentialité](politique-de-confidentialite.html)
- ♿ Attention portée à l'accessibilité (contrastes, focus, clavier, `prefers-reduced-motion`)

## Stack

Site **100 % statique**, sans dépendance ni build :

- HTML5
- CSS3 (variables CSS, Flexbox, Grid)
- JavaScript (vanilla)
- Polices **Inter** et **Manrope** hébergées dans `assets/fonts/` (licence SIL OFL)
- Statistiques de visite : **Umami Cloud** (script ajouté dans le `<head>` de chaque page)
- Déployé via **GitHub Pages** sur domaine personnalisé (`marieangeliquepied.dev`)

## Structure

```
portfolio/
├── index.html            # Portfolio (page unique)
├── carte.html            # Carte de visite numérique (QR code)
├── mentions-legales.html # Mentions légales
├── politique-de-confidentialite.html
├── css/
│   ├── reset.css         # Reset de base
│   ├── fonts.css         # Polices hébergées (Inter, Manrope)
│   ├── legal.css         # Pages légales
│   ├── refonte.css       # Design du portfolio (jetons, thème sombre, sections)
│   └── carte.css         # Design de la carte de visite
├── js/
│   ├── theme.js          # Bascule clair / sombre
│   ├── refonte.js        # Traductions FR/EN, navbar burger
│   ├── refonte-work.js   # Accordéon, filtres, popup projet, animations
│   └── carte.js          # Traductions FR/EN de la carte
└── assets/               # CV, images, polices, favicon, QR code, fichier contact (.vcf)
    ├── img/projects/     # Captures des projets (WebP)
    └── fonts/            # Polices hébergées + licences
```

## Lancer en local

Aucune installation nécessaire. Ouvrir `index.html` dans un navigateur,
ou utiliser un petit serveur local (recommandé pour les futures fonctionnalités) :

```bash
# avec l'extension VS Code « Live Server », ou :
python3 -m http.server 5500
# puis ouvrir http://localhost:5500
```

## Projets présentés

- **Ti Moun** — SaaS de mise en relation entre parents et structures de garde agréées *(Next.js, TypeScript, Tailwind CSS, Supabase, Vercel)*
- **Les Éclaireurs** — site vitrine, espace adhérents et back-office d'une association *(Laravel, PHP, MySQL)*
- **Noread** — application de suivi de lecture, PWA *(React, Supabase)*
- **Trivy** — assistant IA de préparation de valise, né d'un hackathon *(Laravel, PHP, MySQL, Render)*

## Confidentialité et mesure d'audience

- Le site n'utilise **aucun cookie de suivi**. Le thème et la langue sont mémorisés localement dans le navigateur (`localStorage`).
- Les statistiques passent par **Umami** (anonymes, sans cookie). L'identifiant du site est dans la balise `<script data-website-id="…">` du `<head>` de `index.html`, `carte.html` et des deux pages légales.
- Si un outil avec cookies ou un formulaire de contact est ajouté un jour, penser à mettre à jour la [politique de confidentialité](politique-de-confidentialite.html) (et à demander le consentement si nécessaire).
