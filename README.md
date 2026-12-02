# BINOVA SYSTEMS — portail vitrine

## Déploiement GitHub Pages

1. Créer un dépôt GitHub vide.
2. Importer le contenu de ce dossier à la racine du dépôt, en conservant `index.html` à la racine.
3. Aller dans **Settings → Pages** et choisir **GitHub Actions** comme source.
4. Envoyer les fichiers sur la branche `main`.
5. Le workflow `.github/workflows/deploy-pages.yml` publiera automatiquement le portail.

Le portail est statique : aucune clé secrète, base de données ou serveur n'est nécessaire.

Site statique, bilingue (FR / EN), sans backend, sans base de données, sans clé API.
Il se déploie tel quel sur GitHub Pages, Vercel, Netlify ou n'importe quel hébergement statique.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Contenu du portail (6 sections, icônes SVG inline) |
| `styles.css` | Identité visuelle et responsive |
| `script.js` | Bascule FR/EN, menu mobile, section active, formulaire e-mail |
| `assets/` | Logo, portrait, icônes produits (AVIF + WebP) et polices (`assets/fonts/`) |
| `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png` | Icônes du site, tirées du symbole du logo |

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```
python3 -m http.server 8000
```

## Déployer

- **GitHub Pages** : publier le contenu du dossier à la racine du dépôt (ou dans `/docs`).
- **Vercel / Netlify** : importer le dossier ; aucune commande de build, dossier de sortie = racine.

## Modifier le contenu

- **Textes français** : directement dans `index.html`.
- **Textes anglais** : objet `EN` en haut de `script.js` (une clé par texte, repérée par `data-i18n` dans le HTML).
- **Messages WhatsApp préremplis** : objet `WA` dans `script.js`.
- **Coordonnées** : `index.html` (liens `mailto:`, `tel:`, `wa.me`) et constantes `EMAIL` / `WA_NUMBER` dans `script.js`.
  L'adresse e-mail est conservée exactement comme fournie : `conctactbinova@gmail.com`.

## Formulaire de contact

Aucun service d'envoi n'est connecté. Le bouton ouvre l'application e-mail du visiteur avec un message prérempli
(`mailto:`). Le site n'enregistre rien. Pour recevoir des demandes sans client e-mail, il faudra brancher un service
tiers (Formspree, Netlify Forms, etc.), à décider par BINOVA.

## Règles de contenu

Les réalisations présentées sont ELIMU, EXTRACTOR, MVE et la Poissonnerie de l'Est. Aucune capture d'écran, statistique,
référence client ou fonctionnalité non confirmée n'est affichée. EXTRACTOR et MVE sont présentés comme des solutions privées.
