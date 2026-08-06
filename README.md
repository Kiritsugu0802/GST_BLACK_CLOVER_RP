# GST - Black Clover RP — Site du serveur

Site statique (HTML/CSS/JS pur, aucune installation ni build nécessaire).

## Structure du projet

```
black-clover-rp/
├── index.html                 → Accueil
├── informations-rp.html       → Hiérarchie & Grades + Magie (21 magies)
├── lore.html                   → Chroniques, carte interactive, contexte
├── reglement.html              → Règlement
├── editeur.html                 → Outil d'édition de contenu (voir plus bas)
├── css/style.css                 → Tous les styles
├── js/
│   ├── data.js                    → ⭐ TOUT le contenu modifiable
│   ├── main.js                     → Navigation, i18n, sommaire, musique, rendu
│   └── map.js                       → Zones cliquables de la carte
└── assets/
    ├── images/
    │   ├── carte-royaumes.png        → Carte du monde
    │   └── logos/                     → Vos logos PNG (royaumes + compagnies)
    │       └── companies/
    └── audio/                          → Votre musique (voir plus bas)
```

## Personnaliser le contenu

Deux façons de faire, au choix :

### A) Directement dans le code (recommandé à terme)
Ouvrez **`js/data.js`**, découpé en 9 sections numérotées et commentées.
Chaque texte existe en deux langues `{ fr: "...", en: "..." }` : modifiez
ce qui suit `fr:` / `en:` sans toucher aux virgules, `{ }` ni `[ ]`.

### B) Depuis une page web, sans toucher au code
Ouvrez **`editeur.html`** dans votre navigateur (double-clic sur le
fichier, ou via Live Server). Remplissez les champs, puis cliquez sur
**« Télécharger data.js »** : un fichier est généré et téléchargé.
Remplacez ensuite `js/data.js` par ce fichier téléchargé.

> ⚠️ Rien ne s'enregistre automatiquement en ligne (le site n'a pas de
> base de données) : il faut télécharger puis remplacer le fichier à
> chaque session d'édition, comme décrit ci-dessus.
>
> `editeur.html` n'est relié à aucun menu du site — personne ne peut le
> trouver par hasard. **Pour le retirer définitivement avant d'ouvrir le
> site à tous**, supprimez simplement ce fichier unique, rien d'autre à
> faire.

**Interrupteur rapide :** pour couper l'accès temporairement sans
supprimer le fichier, passez `editorEnabled` à `false` tout en haut de
`SITE_CONFIG` dans `js/data.js` — la page affiche alors un message et
bloque l'édition. Repassez-le à `true` pour réactiver. Pratique pour
un arrêt/reprise rapide ; pour un retrait définitif, préférez quand
même supprimer `editeur.html`.

## Logos (royaumes, compagnies, serveur)

Déposez vos PNG (fond transparent conseillé) exactement à ces
emplacements ; tant qu'un fichier est absent, le site affiche un repli
automatique (symbole ♣♥♠♦ ou initiales) sans erreur visible :

```
assets/images/logo.png                          → logo du serveur (bandeau + accueil)
assets/images/logos/trefle.png                  → Royaume de Clover
assets/images/logos/coeur.png                   → Royaume de Heart
assets/images/logos/pique.png                   → Royaume de Spade
assets/images/logos/diamant.png                 → Royaume de Diamond
assets/images/logos/companies/clover-1.png ... clover-4.png   → compagnies de Clover
assets/images/logos/companies/spade-1.png  ... spade-4.png    → compagnies de Spade
```

## Musique d'ambiance

Déposez votre fichier dans `assets/audio/musique.mp3` (ou modifiez
`SITE_CONFIG.musicFile` dans `js/data.js` pour un autre nom/format —
mp3, ogg, wav fonctionnent). Le lecteur (bas droite) démarre **en
pause** par défaut — normal et volontaire, les navigateurs bloquent de
toute façon la lecture automatique avec son.

## Langue

Le site est actuellement **entièrement en français** (le sélecteur FR/EN a été
retiré). La structure bilingue reste présente dans `js/data.js` en coulisses :
pour réactiver l'anglais un jour, il suffit de modifier `getLang()` dans
`js/main.js` pour qu'elle relise à nouveau le paramètre d'URL au lieu de
toujours renvoyer `"fr"`.

## Étoiles des compagnies

Chaque compagnie (`KINGDOM_ROLES[].companies[].stars`, section 4 de
`js/data.js`) a une note de 0 à 5 étoiles, modifiable dans `data.js` ou depuis
`editeur.html`. C'est une valeur fixe pour le moment : le terrain est prêt
pour la brancher plus tard sur une vraie base de données (voir le commentaire
dans `js/data.js` juste au-dessus de `KINGDOM_ROLES`, et la fonction
`renderKingdomRoles()` dans `js/main.js` pour le point d'intégration).

## Sommaire de page

Sur le bord gauche (écrans larges uniquement), un repère vertical liste
les sections de la page en cours et indique où vous en êtes pendant le
défilement ; cliquer dessus saute directement à la section.

## Hiérarchie & Grades

Une fiche par royaume dans `KINGDOM_ROLES` (js/data.js, section 4) :
- `rpReferent` : rôle hors-RP optionnel, affiché différemment des rôles
  RP. Actuellement à `null` partout (retiré) ; remettez un objet
  `{title, players}` pour le réafficher sur un royaume.
- `roles` : liste de rôles, deux formats possibles — un rôle simple
  `{title, players}` (une ligne, ou un sous-titre + une ligne par
  membre si plusieurs joueurs), ou un arbre généalogique
  `{type:"tree", title, root, children}` utilisé pour les familles
  royales de Clover (Kira) et Spade (Grinberryall) : `root` est
  affiché en haut (le Roi), `children` en dessous, chacun avec son
  propre intitulé (ex. "Prince de Spade").
- `companies` (Clover et Spade uniquement) : capitaine + vice-capitaine
  + nombre d'étoiles par compagnie, avec logo.

## Magie

`MAGIC_RARITIES` définit les 7 catégories ; `MAGIES` (section 6) liste
les 21 magies, chacune avec une description générale et 4 sorts
(auto-attaque, DPS, utilitaire, ultime). Cliquer sur une carte magie
ouvre le détail. Les magies de rareté `"secret"` s'affichent avec `?`
tant que vous ne remplacez pas ce texte par le vrai contenu.

## Carte interactive

`KINGDOMS[].mapHotspot` (js/data.js, section 3) positionne la zone
cliquable de chaque royaume en `%` de la largeur/hauteur de l'image —
aucune lecture de pixels, donc ça fonctionne partout (fichier local,
aperçu, site en ligne). Si vous changez d'image de carte, remplacez
`assets/images/carte-royaumes.png` puis réajustez `x` / `y` / `radius`
pour chaque royaume.

**Deux fichiers carte, deux usages différents :**
- `carte-royaumes.png` → la carte complète, utilisée sur la page Lore (interactive)
- `carte-royaumes-hero.png` → une version recadrée de la même carte (sans
  bordure ni boussole), utilisée uniquement comme décor en fond de la page
  d'accueil. Si vous changez de carte, pensez à recadrer aussi cette
  seconde image autour de vos royaumes (n'importe quel outil de retouche
  simple fait l'affaire) pour que le fond de l'accueil reste cohérent.

## Prévisualiser le site sur votre ordinateur (VS Code)

1. Ouvrez le dossier `black-clover-rp` dans VS Code
2. Installez l'extension **Live Server** (Ritwick Dey)
3. Clic droit sur `index.html` → **"Open with Live Server"**

## Mettre le site en ligne

### Option A — GitHub Pages (recommandée, gratuite et durable)

1. Installez [Git](https://git-scm.com/) si besoin, créez un compte sur [github.com](https://github.com)
2. VS Code → onglet **Contrôle de code source** → **Initialiser le dépôt** → **Publier sur GitHub** (dépôt public)
3. Sur github.com, dans le dépôt : **Settings → Pages** → Source = branche **main**, dossier **/ (root)** → **Save**
4. Après 1-2 min, l'URL apparaît : `https://VOTRE-PSEUDO.github.io/black-clover-rp/`

**Mise à jour ensuite :** modifiez les fichiers dans VS Code → Contrôle de code source → message de commit → ✓ (Valider) → "Synchroniser les modifications".

### Option B — Netlify Drop (instantané, pour tester)

[app.netlify.com/drop](https://app.netlify.com/drop) → glissez le dossier `black-clover-rp` → URL générée immédiatement.

## Notes techniques

- Site entièrement responsive (mobile, tablette, ordinateur).
- Aucune donnée envoyée à un serveur : tout est statique, y compris la langue (dans l'URL, pas de cookie).
- Couleurs des royaumes dans `KINGDOMS[].color` (js/data.js), utilisées automatiquement partout (carte, fiches, badges).
