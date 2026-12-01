# Portfolio — Marie-Angélique Pied

Portfolio personnel de **Marie-Angélique Pied**, développeuse full stack.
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
- 🔒 Respect de la vie privée : polices hébergées sur le site (aucun appel à Google), aucun cookie de suivi, mentions légales et politique de confidentialité
- ♿ Attention portée à l'accessibilité (contrastes, focus, clavier, `prefers-reduced-motion`)

## Stack

Site **100 % statique**, sans dépendance ni build :

- HTML5
- CSS3 (variables CSS, Flexbox, Grid)
- JavaScript (vanilla)
- Déployé via **GitHub Pages** sur domaine personnalisé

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

- **Les Éclaireurs** — site web de l'association *(Laravel)*
- **Ti Moun** — plateforme de mise en relation pour la garde d'enfants *(Next.js, Supabase)*
- **Noread** — application de suivi de lecture, PWA *(React, Supabase)*
- **Trivy** — assistant de préparation de valise *(Laravel)*
