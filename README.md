# Podium Vacances — Site vitrine

Site statique en HTML/CSS/JS pur (aucun framework, aucune installation Node nécessaire).

## Structure du projet

```
podium-site/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/          ← à remplir avec tes vraies affiches/photos
└── README.md
```

## Ce dont tu as besoin

1. **VS Code** — déjà en place ✅
2. **Extension "Live Server"** (dans l'onglet Extensions de VS Code, cherche "Live Server" par Ritwick Dey) — pour prévisualiser le site en direct avec rechargement automatique
3. **Un compte Netlify** (gratuit) — [netlify.com](https://netlify.com), tu peux te connecter avec GitHub, Google ou email
4. **Git** (optionnel mais recommandé) — si tu veux déployer via GitHub plutôt que par glisser-déposer

Pas besoin de Node.js, npm, ni de terminal particulier pour cette version simple.

## Étapes pour travailler en local

1. Ouvre le dossier `podium-site` dans VS Code (`Fichier > Ouvrir le dossier`)
2. Clique droit sur `index.html` → **"Open with Live Server"**
3. Le site s'ouvre dans ton navigateur et se recharge automatiquement à chaque sauvegarde

## Ce qu'il reste à faire

- Remplacer les blocs `.portrait-placeholder`, `.case-image`, `.habillage-item` par tes vraies images (dans `index.html`, remplace les `<div>` par des balises `<img src="images/...">`)
- Ajouter tes vraies coordonnées dans la section Contact (`#contact`)
- Vérifier les 5 cartes de l'étude de cas Podium Vacances avec tes vraies affiches en fond (`case-image ph-1` à `ph-5` dans le CSS, tu peux remplacer le `background: var(--gradient-official)` par `background-image: url(...)`)
- Ajouter un vrai favicon si besoin

## Déployer sur Netlify (le plus simple)

**Méthode 1 — Glisser-déposer (sans Git, la plus rapide) :**
1. Va sur [app.netlify.com](https://app.netlify.com) et connecte-toi
2. Sur la page d'accueil, il y a une zone "Drag and drop your site output folder here"
3. Glisse tout le dossier `podium-site` dedans
4. Netlify génère une URL en quelques secondes (ex: `podium-vacances.netlify.app`)
5. Tu peux personnaliser le sous-domaine dans **Site settings > Change site name**

**Méthode 2 — Via GitHub (recommandé si tu veux continuer à modifier le site après) :**
1. Crée un dépôt GitHub et pousse le dossier `podium-site` dedans
2. Sur Netlify : **Add new site > Import an existing project > GitHub**
3. Sélectionne le dépôt
4. Laisse les champs de build vides (site statique, pas de commande de build nécessaire)
5. Clique sur **Deploy** — à chaque fois que tu push sur GitHub, le site se met à jour automatiquement

## Notes techniques

- Les polices (Cinzel, Cormorant Garamond, Great Vibes, Poppins) sont chargées via Google Fonts dans le `<head>` — aucune installation nécessaire
- Toutes les couleurs et le dégradé officiel sont définis comme variables CSS en haut de `style.css` (`:root { ... }`) — pour changer une couleur partout, il suffit de modifier une seule ligne
- Les animations respectent `prefers-reduced-motion` pour l'accessibilité
- Le site est déjà responsive (mobile, tablette, desktop)
