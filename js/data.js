/* ==========================================================================
   DONNEES DU SITE -- Black Clover RP
   --------------------------------------------------------------------------
   C'est le SEUL fichier que vous aurez besoin de modifier au quotidien.

   COMMENT LIRE CE FICHIER :
   - Tout texte visible sur le site est ecrit ici, jamais dans le HTML.
   - Chaque texte existe en deux langues : { fr: "...", en: "..." }
     Modifiez la partie apres "fr:" pour le francais, apres "en:" pour
     l'anglais. Ne touchez pas aux virgules, aux { } ni aux [ ].
   - Le site choisit la langue automatiquement (bouton FR/EN en haut du
     site) ; si vous laissez "en" vide, le francais s'affiche par defaut.

   SOMMAIRE (Ctrl+F pour sauter a une section) :
     1. SITE_CONFIG       -> nom du serveur, logo, Discord, IP, reseaux, boutique, musique
     2. UI_STRINGS         -> tous les textes fixes de l'interface
     3. KINGDOMS             -> les 4 royaumes (nom, couleur, logo, position sur la carte)
     4. KINGDOM_ROLES           -> hierarchie / dirigeants / compagnies par royaume
     5. MAGIC_RARITIES             -> les 7 categories de rarete des magies
     6. MAGIES                       -> les 21 magies (description + 4 sorts chacune)
     7. LORE_INTRO                     -> texte d'ouverture du lore
     8. LORE_EVENTS                      -> chroniques (evenements apres ouverture)
     9. RULES                              -> le reglement
   ========================================================================== */


/* ============================================================
   1. REGLAGES GENERAUX DU SERVEUR
   ============================================================ */
const SITE_CONFIG = {
  serverName: "GST - Black Clover RP",

  // Active/desactive editeur.html en un instant (true = accessible,
  // false = page bloquee avec un message). Pratique pour couper l'acces
  // temporairement sans supprimer le fichier. Pour un retrait DEFINITIF
  // avant l'ouverture au public, supprimez plutot editeur.html (voir README).
  editorEnabled: true,

  // Logo du serveur (jaune/noir). Deposez votre fichier ici :
  // assets/images/logo.png (fond transparent conseille).
  // Tant qu'il est absent, seul le nom du serveur s'affiche -- pas d'erreur visible.
  logo: "assets/images/logo.png",

  tagline: {
    fr: "Rejoignez un royaume, éveillez votre magie, écrivez votre légende.",
    en: "Join a kingdom, awaken your magic, write your legend.",
  },

  discordInvite: "https://discord.gg/votre-invitation",
  serverIP: "play.votre-serveur.fr",
  serverNote: { fr: "Compatible avec la dernière version", en: "Compatible with the latest version" },

  // Boutique hebergee ailleurs -> simple lien externe, nouvel onglet
  shopUrl: "https://votre-boutique.exemple.com",

  // Reseaux sociaux (laissez "#" si vous n'avez pas encore le lien)
  youtubeUrl: "#",
  tiktokUrl: "#",
  twitterUrl: "#",

  // Musique d'ambiance -- deposez votre fichier ici : assets/audio/musique.mp3
  musicFile: "assets/audio/musique.mp3",
  musicVolumeDefault: 45,
};


/* ============================================================
   2. TEXTES FIXES DE L'INTERFACE
   ============================================================ */
const UI_STRINGS = {
  nav_home: { fr: "Accueil", en: "Home" },
  nav_rp: { fr: "Informations RP", en: "RP Information" },
  nav_lore: { fr: "Lore", en: "Lore" },
  nav_rules: { fr: "Règlement", en: "Rules" },
  nav_shop: { fr: "Boutique", en: "Shop" },
  nav_discord: { fr: "Discord", en: "Discord" },

  hero_kicker: { fr: "Serveur RP", en: "RP Server" },
  hero_btn_join: { fr: "Rejoindre l'aventure", en: "Join the adventure" },
  hero_btn_lore: { fr: "Découvrir le lore", en: "Discover the lore" },

  connect_kicker: { fr: "Connexion", en: "Connect" },
  connect_title: { fr: "Rejoignez le serveur", en: "Join the server" },
  connect_desc: { fr: "Deux étapes suffisent pour commencer votre histoire parmi nous.", en: "Two steps are all it takes to begin your story among us." },
  discord_card_title: { fr: "Notre communauté", en: "Our community" },
  discord_card_desc: { fr: "Discussions RP et hors-RP, annonces, entraide entre joueurs : tout se passe sur le Discord.", en: "RP and out-of-character chat, announcements, player support: it all happens on Discord." },
  discord_card_btn: { fr: "Rejoindre le Discord", en: "Join the Discord" },
  ip_card_title: { fr: "Adresse de connexion", en: "Connection address" },
  ip_card_desc: { fr: "Copiez l'adresse ci-dessous dans votre client de jeu pour rejoindre les terres directement.", en: "Copy the address below into your game client to join the realm directly." },
  copy_btn: { fr: "Copier", en: "Copy" },
  copy_btn_copied: { fr: "Copié !", en: "Copied!" },
  copy_btn_error: { fr: "Erreur", en: "Error" },
  social_card_title: { fr: "Suivez-nous", en: "Follow us" },
  social_card_desc: { fr: "Retrouvez les coulisses et les spoils du serveur en vidéo.", en: "Behind-the-scenes and server spoilers on video." },
  step1_title: { fr: "Rejoindre le Discord", en: "Join the Discord" },
  step1_desc: { fr: "Présentez-vous et découvrez les annonces du serveur.", en: "Introduce yourself and check the server announcements." },
  step2_title: { fr: "Lire le règlement", en: "Read the rules" },
  step2_desc: { fr: "Quelques règles simples pour un RP agréable pour tous.", en: "A few simple rules for enjoyable RP for everyone." },
  step3_title: { fr: "Choisir son royaume", en: "Choose your kingdom" },
  step3_desc: { fr: "Créez votre personnage et rejoignez l'un des quatre territoires.", en: "Create your character and join one of the four territories." },

  kingdoms_kicker: { fr: "Le monde", en: "The world" },
  kingdoms_title: { fr: "Quatre royaumes, un seul monde", en: "Four kingdoms, one world" },
  kingdoms_desc: { fr: "Chaque territoire porte sa propre magie, sa propre histoire. Explorez la carte complète et interactive sur la page Lore.", en: "Each territory carries its own magic, its own history. Explore the full interactive map on the Lore page." },

  rp_hero_kicker: { fr: "Informations RP", en: "RP Information" },
  rp_hero_title: { fr: "Le monde, sa magie, sa structure", en: "The world, its magic, its structure" },
  rp_hero_desc: { fr: "Tout ce qu'il faut savoir avant d'incarner votre personnage.", en: "Everything you need to know before playing your character." },

  hierarchy_kicker: { fr: "Dirigeants", en: "Leaders" },
  hierarchy_title: { fr: "Hiérarchie & Grades", en: "Hierarchy & Ranks" },
  hierarchy_desc: { fr: "Les dirigeants et figures majeures de chaque royaume.", en: "The rulers and key figures of each kingdom." },
  hierarchy_companies_title: { fr: "Compagnies", en: "Companies" },
  hierarchy_captain: { fr: "Capitaine", en: "Captain" },
  hierarchy_vice_captain: { fr: "Vice-Capitaine", en: "Vice-Captain" },

  magie_kicker: { fr: "Système", en: "System" },
  magie_title: { fr: "Magie", en: "Magic" },
  magie_desc: { fr: "Les 21 types de magie recensés sur le serveur, classés par rareté. Cliquez sur une magie pour voir le détail de ses sorts.", en: "The 21 types of magic recorded on the server, sorted by rarity. Click a magic to see its spell details." },
  magic_ability_auto: { fr: "Auto-attaque", en: "Auto attack" },
  magic_ability_dps: { fr: "Sort de DPS", en: "DPS spell" },
  magic_ability_utility: { fr: "Sort utilitaire", en: "Utility spell" },
  magic_ability_ultimate: { fr: "Ultime", en: "Ultimate" },

  lore_hero_kicker: { fr: "Lore", en: "Lore" },
  lore_hero_title: { fr: "La genèse des quatre royaumes", en: "The genesis of the four kingdoms" },
  lore_hero_desc: { fr: "L'histoire qui précède votre arrivée — et celle qui s'écrit déjà depuis l'ouverture du serveur.", en: "The story that precedes your arrival — and the one already being written since the server opened." },

  chronicles_kicker: { fr: "Suite de l'histoire", en: "The story continues" },
  chronicles_title: { fr: "Chroniques", en: "Chronicles" },
  chronicles_desc: { fr: "Les derniers événements marquants. Cliquez sur un événement pour lire son détail.", en: "The latest key events. Click an event to read its details." },
  chronicles_read: { fr: "Lire le détail", en: "Read details" },
  chronicles_view_all: { fr: "Voir toute la chronique", en: "View full chronicle" },
  chronicles_collapse: { fr: "Réduire", en: "Collapse" },

  map_kicker: { fr: "Carte du monde", en: "World map" },
  map_title: { fr: "Explorez les territoires", en: "Explore the territories" },
  map_desc: { fr: "Survolez ou touchez un royaume pour le repérer, cliquez pour en savoir plus.", en: "Hover or tap a kingdom to spot it, click to learn more." },
  map_hint_default: { fr: "Survolez ou touchez un royaume pour en savoir plus", en: "Hover or tap a kingdom to learn more" },

  lore_context_kicker: { fr: "Contexte", en: "Context" },
  lore_context_title: { fr: "Aux origines du monde", en: "The origins of the world" },

  rules_hero_kicker: { fr: "Règlement", en: "Rules" },
  rules_hero_title: { fr: "Les lois qui unissent les royaumes", en: "The laws that unite the kingdoms" },
  rules_hero_desc: { fr: "Un cadre simple pour que chacun profite d'un roleplay agréable, cohérent et respectueux.", en: "A simple framework so everyone enjoys pleasant, consistent, respectful roleplay." },

  music_toggle_label: { fr: "Musique", en: "Music" },
  music_volume_label: { fr: "Volume", en: "Volume" },
  footer_tagline: { fr: "Serveur RP communautaire.", en: "Community RP server." },
  toc_label: { fr: "Sommaire", en: "Contents" },
};


/* ============================================================
   3. LES ROYAUMES
   ------------------------------------------------------------
   "mapHotspot" positionne la zone cliquable sur la carte, en %
   de sa largeur/hauteur. "logo" : PNG a deposer vous-meme dans
   assets/images/logos/ -- tant qu'absent, le symbole s'affiche
   a la place automatiquement.
   ============================================================ */
const KINGDOMS = [
  {
    id: "clover",
    name: { fr: "Royaume de Clover", en: "Clover Kingdom" },
    symbol: "♣",
    color: "#4ADE80",
    logo: "assets/images/logos/trefle.png",
    description: {
      fr: "Terre de verdure et de persévérance, le royaume de Clover voit grandir des générations de jeunes mages déterminés à prouver leur valeur, une bataille à la fois.",
      en: "A land of greenery and perseverance, the Clover Kingdom raises generations of young mages determined to prove their worth, one battle at a time.",
    },
    mapHotspot: { x: 44.8, y: 65.7, radius: 7 },
  },
  {
    id: "heart",
    name: { fr: "Royaume de Heart", en: "Heart Kingdom" },
    symbol: "♥",
    color: "#F2617E",
    logo: "assets/images/logos/coeur.png",
    description: {
      fr: "Royaume de sérénité et de magie ancestrale, les terres de Heart sont gouvernées dans le respect des traditions et de l'harmonie entre les éléments naturels.",
      en: "A realm of serenity and ancestral magic, the Heart Kingdom is governed with respect for tradition and harmony between the natural elements.",
    },
    mapHotspot: { x: 16.5, y: 54.9, radius: 8 },
  },
  {
    id: "spade",
    name: { fr: "Royaume de Spade", en: "Spade Kingdom" },
    symbol: "♠",
    color: "#A78BFA",
    logo: "assets/images/logos/pique.png",
    description: {
      fr: "Domaine austère et discipliné, le royaume de Spade impose à ses sujets une quête constante de puissance, où seuls les plus déterminés gravissent les échelons du pouvoir.",
      en: "A stern and disciplined domain, the Spade Kingdom demands a constant pursuit of power from its subjects, where only the most determined climb the ranks.",
    },
    mapHotspot: { x: 43.6, y: 24.4, radius: 7 },
  },
  {
    id: "diamond",
    name: { fr: "Royaume de Diamond", en: "Diamond Kingdom" },
    symbol: "♦",
    color: "#4FC3E8",
    logo: "assets/images/logos/diamant.png",
    description: {
      fr: "Riche de ses ressources et de son commerce prospère, le royaume de Diamond brille par son ingéniosité et l'éclat de ses cités bâties à flanc de falaise.",
      en: "Rich in resources and thriving trade, the Diamond Kingdom shines through its ingenuity and the brilliance of its cliffside cities.",
    },
    mapHotspot: { x: 67.7, y: 54.9, radius: 8 },
  },
];


/* ============================================================
   4. HIERARCHIE & ROLES PAR ROYAUME
   ------------------------------------------------------------
   Affiche sous forme de fiches sur la page Informations RP.

   Pour chaque royaume :
   - "rpReferent" (optionnel) : role hors-RP, affiche differemment
     des roles RP. Mettez "null" pour ne pas en afficher (cas actuel
     de tous les royaumes).
   - "roles" : liste d'elements, deux formats possibles :
       1) { title, players } -> role simple. "players" est une LISTE :
          un seul element pour un role unique (ex: Empereur-Mage),
          plusieurs pour un groupe sans lien de parente precise
          (ex: Famille Silva). Ajoutez/retirez des lignes dans players
          pour changer le nombre de membres affiches.
       2) { type:"tree", title, root, children } -> arbre genealogique
          (utilise pour les familles royales de Clover et Spade).
          "root" = { role, name } est affiche en haut (ex: le Roi).
          "children" est une LISTE de { role, name } affiches en
          dessous, chacun avec son propre role (ex: "Prince de Spade"
          pour un lien precis, ou juste "Membre" sinon).
   - "companies" (optionnel, Clover et Spade uniquement) : les
     compagnies avec capitaine/vice-capitaine. "logo" : PNG a
     deposer vous-meme dans assets/images/logos/companies/.
     "stars" : nombre d'etoiles de la compagnie (un score qui augmente
     au fil du temps, sans limite haute -- pas une note sur 5), affiche
     visuellement sur sa fiche. Pour le moment c'est une valeur fixe
     que vous modifiez ici (ou depuis editeur.html) ; le terrain est
     prepare pour la brancher plus tard sur une vraie base de donnees
     (remplacer la valeur statique par un appel a votre API/SQL dans
     la fonction renderKingdomRoles(), js/main.js).
   ============================================================ */
const KINGDOM_ROLES = [
  {
    kingdom: "clover",
    rpReferent: null,
    roles: [
      { title: { fr: "Empereur-Mage", en: "Wizard King" }, players: [{ fr: "À définir", en: "To be defined" }] },
      {
        type: "tree",
        title: { fr: "Famille Kira", en: "Kira Family" },
        root: { role: { fr: "Roi", en: "King" }, name: { fr: "À définir", en: "To be defined" } },
        children: [
          { role: { fr: "Membre", en: "Member" }, name: { fr: "À définir", en: "To be defined" } },
          { role: { fr: "Membre", en: "Member" }, name: { fr: "À définir", en: "To be defined" } },
          { role: { fr: "Membre", en: "Member" }, name: { fr: "À définir", en: "To be defined" } },
          { role: { fr: "Membre", en: "Member" }, name: { fr: "À définir", en: "To be defined" } },
        ],
      },
      {
        title: { fr: "Famille Silva", en: "Silva Family" },
        players: [
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
        ],
      },
      {
        title: { fr: "Famille Vermillion", en: "Vermillion Family" },
        players: [
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
        ],
      },
    ],
    companies: [
      { name: { fr: "Compagnie I", en: "Company I" }, logo: "assets/images/logos/companies/clover-1.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
      { name: { fr: "Compagnie II", en: "Company II" }, logo: "assets/images/logos/companies/clover-2.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
      { name: { fr: "Compagnie III", en: "Company III" }, logo: "assets/images/logos/companies/clover-3.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
      { name: { fr: "Compagnie IV", en: "Company IV" }, logo: "assets/images/logos/companies/clover-4.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
    ],
  },
  {
    kingdom: "spade",
    rpReferent: null,
    roles: [
      {
        type: "tree",
        title: { fr: "Famille Grinberryall", en: "Grinberryall Family" },
        root: { role: { fr: "Roi de Spade", en: "King of Spade" }, name: { fr: "À définir", en: "To be defined" } },
        children: [
          { role: { fr: "Prince de Spade", en: "Prince of Spade" }, name: { fr: "À définir", en: "To be defined" } },
          { role: { fr: "Membre", en: "Member" }, name: { fr: "À définir", en: "To be defined" } },
          { role: { fr: "Membre", en: "Member" }, name: { fr: "À définir", en: "To be defined" } },
          { role: { fr: "Membre", en: "Member" }, name: { fr: "À définir", en: "To be defined" } },
        ],
      },
      {
        title: { fr: "Famille Tito", en: "Tito Family" },
        players: [
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
        ],
      },
    ],
    companies: [
      { name: { fr: "Compagnie I", en: "Company I" }, logo: "assets/images/logos/companies/spade-1.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
      { name: { fr: "Compagnie II", en: "Company II" }, logo: "assets/images/logos/companies/spade-2.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
      { name: { fr: "Compagnie III", en: "Company III" }, logo: "assets/images/logos/companies/spade-3.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
      { name: { fr: "Compagnie IV", en: "Company IV" }, logo: "assets/images/logos/companies/spade-4.png", stars: 0, captain: { fr: "À définir", en: "To be defined" }, viceCaptain: { fr: "À définir", en: "To be defined" } },
    ],
  },
  {
    kingdom: "heart",
    rpReferent: null,
    roles: [
      { title: { fr: "Reine de Heart", en: "Queen of Heart" }, players: [{ fr: "À définir", en: "To be defined" }] },
      {
        title: { fr: "Gardiens des Esprits", en: "Spirit Guardians" },
        players: [
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
        ],
      },
    ],
    companies: null,
  },
  {
    kingdom: "diamond",
    rpReferent: null,
    roles: [
      { title: { fr: "Dirigeant", en: "Ruler" }, players: [{ fr: "À définir", en: "To be defined" }] },
      {
        title: { fr: "Généraux Étincelants", en: "Sparkling Generals" },
        players: [
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
          { fr: "À définir", en: "To be defined" },
        ],
      },
    ],
    companies: null,
  },
];


/* ============================================================
   5. CATEGORIES DE RARETE DES MAGIES
   ------------------------------------------------------------
   L'ordre de la liste = l'ordre d'affichage (du plus commun au
   plus rare). "color" est utilisee pour le badge de chaque carte.
   ============================================================ */
const MAGIC_RARITIES = [
  { id: "common", label: { fr: "Commun", en: "Common" }, color: "#A8A5B8" },
  { id: "uncommon", label: { fr: "Peu Commun", en: "Uncommon" }, color: "#4ADE80" },
  { id: "rare", label: { fr: "Rare", en: "Rare" }, color: "#4FC3E8" },
  { id: "epic", label: { fr: "Épique", en: "Epic" }, color: "#A78BFA" },
  { id: "legendary", label: { fr: "Légendaire", en: "Legendary" }, color: "#E8A33D" },
  { id: "mythic", label: { fr: "Mythique", en: "Mythic" }, color: "#F2617E" },
  { id: "secret", label: { fr: "Secret", en: "Secret" }, color: "#9490A3" },
];


/* ============================================================
   6. MAGIES -- 21 emplacements (3 par categorie)
   ------------------------------------------------------------
   "rarity" doit correspondre a un id de MAGIC_RARITIES ci-dessus.
   Chaque magie a une description generale + 4 sorts (auto-attaque,
   dps, utilitaire, ultime), chacun avec sa propre courte description.
   Le clic sur une carte magie ouvre une fenetre avec tout ce detail.

   Categorie "secret" : gardez "?" tant que la magie n'est pas
   revelee publiquement -- c'est ce qui s'affiche a la place du
   nom et du detail. Remplacez "?" par le vrai contenu le jour ou
   vous voulez la reveler.
   ============================================================ */
const MAGIES = [
  // -------- Commun (4) --------
  { rarity: "common", name: { fr: "Eau", en: "Eau" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "common", name: { fr: "Feu", en: "Feu" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "common", name: { fr: "Acier", en: "Acier" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "common", name: { fr: "Glace", en: "Glace" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },

  // -------- Peu Commun (4) --------
  { rarity: "uncommon", name: { fr: "Bronze", en: "Bronze" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "uncommon", name: { fr: "Mercure", en: "Mercure" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "uncommon", name: { fr: "Terre", en: "Terre" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "uncommon", name: { fr: "Ronce", en: "Ronce" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },

  // -------- Rare (4) --------
  { rarity: "rare", name: { fr: "Sectionneuse", en: "Sectionneuse" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "rare", name: { fr: "Vent", en: "Vent" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "rare", name: { fr: "Foudre", en: "Foudre" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "rare", name: { fr: "Capilaire", en: "Capilaire" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },

  // -------- Épique (3) --------
  { rarity: "epic", name: { fr: "Arbre Monde", en: "Arbre Monde" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "epic", name: { fr: "Brume", en: "Brume" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "epic", name: { fr: "Malédiction", en: "Malédiction" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },

  // -------- Légendaire (2) --------
  { rarity: "legendary", name: { fr: "Végétale", en: "Végétale" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "legendary", name: { fr: "Lumière", en: "Lumière" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },

  // -------- Mythique (2) --------
  { rarity: "mythic", name: { fr: "Temps", en: "Temps" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },
  { rarity: "mythic", name: { fr: "Sang", en: "Sang" }, description: { fr: "Description à venir…", en: "Description coming soon…" },
    abilities: { autoAttack: { fr: "Description à venir…", en: "Description coming soon…" }, dps: { fr: "Description à venir…", en: "Description coming soon…" }, utility: { fr: "Description à venir…", en: "Description coming soon…" }, ultimate: { fr: "Description à venir…", en: "Description coming soon…" } } },

  // -------- Secret (2) -- gardez "?" jusqu'a reveler ; les vrais noms
  // (Anti-Magie, Tenebres) restent ici en reference mais ne s'affichent
  // jamais sur le site tant que rarity = "secret" (affichage force en "?") --------
  { rarity: "secret", name: { fr: "Anti-Magie", en: "Anti-Magie" }, description: { fr: "?", en: "?" },
    abilities: { autoAttack: { fr: "?", en: "?" }, dps: { fr: "?", en: "?" }, utility: { fr: "?", en: "?" }, ultimate: { fr: "?", en: "?" } } },
  { rarity: "secret", name: { fr: "Ténèbres", en: "Ténèbres" }, description: { fr: "?", en: "?" },
    abilities: { autoAttack: { fr: "?", en: "?" }, dps: { fr: "?", en: "?" }, utility: { fr: "?", en: "?" }, ultimate: { fr: "?", en: "?" } } },
];


/* ============================================================
   7. CONTEXTE DU LORE (page Lore, en dernier)
   ============================================================ */
const LORE_INTRO = [
  {
    fr: "Depuis des générations, les terres sont partagées entre quatre royaumes, chacun béni par une essence de magie qui lui est propre. Clover, Heart, Spade et Diamond se sont développés séparément, unis seulement par leur dépendance commune à la magie qui coule dans les veines de ce monde.",
    en: "For generations, the land has been divided among four kingdoms, each blessed with its own essence of magic. Clover, Heart, Spade and Diamond developed separately, united only by their shared dependence on the magic that flows through this world's veins.",
  },
  {
    fr: "Aujourd'hui, un vent nouveau souffle sur ce monde. Les frontières s'ouvrent à quiconque souhaite y écrire son histoire, qu'il naisse noble ou paysan, puissant ou encore inconnu. Chaque royaume cherche à s'entourer de nouveaux mages pour renforcer son influence… ou simplement survivre aux temps qui s'annoncent incertains.",
    en: "Today, a new wind blows over this world. Its borders are opening to anyone wishing to write their story here, be they noble or peasant, powerful or still unknown. Every kingdom seeks new mages to strengthen its influence… or simply to survive the uncertain times ahead.",
  },
  {
    fr: "Votre légende commence maintenant. À vous de choisir votre camp, votre voie, et l'héritage que vous laisserez derrière vous.",
    en: "Your legend begins now. It's up to you to choose your side, your path, and the legacy you'll leave behind.",
  },
];


/* ============================================================
   8. CHRONIQUES -- suite du lore (page Lore, en premier)
   ------------------------------------------------------------
   Ajoutez un nouvel objet en haut de la liste a chaque nouvel
   evenement RP marquant. Seuls les 2 premiers (les plus recents)
   sont affiches par defaut ; un bouton permet de voir toute la
   liste. Cliquer sur un evenement ouvre son detail.
   ============================================================ */
const LORE_EVENTS = [
  {
    date: "Chapitre 2",
    title: { fr: "À compléter", en: "To be completed" },
    description: {
      fr: "Remplacez ce texte par le prochain événement marquant de votre serveur.",
      en: "Replace this text with your server's next key event.",
    },
  },
  {
    date: "Chapitre 1",
    title: { fr: "Premiers pas", en: "First steps" },
    description: {
      fr: "Les premiers mages posent le pied sur ces terres et choisissent l'allégeance qui façonnera leur destin.",
      en: "The first mages set foot on this land and choose the allegiance that will shape their destiny.",
    },
  },
  {
    date: "Prologue",
    title: { fr: "L'ouverture des terres", en: "The opening of the realm" },
    description: {
      fr: "Après des années de préparatifs, les portes des quatre royaumes s'ouvrent enfin aux nouveaux arrivants. L'histoire commence à peine à s'écrire.",
      en: "After years of preparation, the gates of the four kingdoms finally open to newcomers. The story has only just begun to be written.",
    },
  },
];


/* ============================================================
   9. REGLEMENT
   ============================================================ */
const RULES = [
  {
    category: { fr: "Règles générales", en: "General rules" },
    rules: [
      { fr: "Respect et bienveillance envers tous les membres, en toutes circonstances.", en: "Respect and kindness towards all members, at all times." },
      { fr: "Interdiction de tout propos haineux, discriminatoire ou à caractère sexuel explicite.", en: "No hateful, discriminatory or explicit sexual content." },
      { fr: "Pas de spam, de flood ou de publicité non autorisée.", en: "No spam, flooding or unauthorized advertising." },
      { fr: "Utilisez les salons appropriés pour chaque type de discussion.", en: "Use the appropriate channels for each type of discussion." },
      { fr: "Le staff se réserve le droit de modérer tout contenu contraire à l'esprit du serveur.", en: "Staff reserves the right to moderate any content contrary to the server's spirit." },
    ],
  },
  {
    category: { fr: "Règles de roleplay", en: "Roleplay rules" },
    rules: [
      { fr: "Le metagaming (utiliser une information hors-RP dans le RP) est interdit.", en: "Metagaming (using out-of-character information in RP) is forbidden." },
      { fr: "Le powergaming (forcer une action sur un autre joueur sans lui laisser de choix) est interdit.", en: "Powergaming (forcing an action on another player without giving them a choice) is forbidden." },
      { fr: "Le godmodding (se rendre invincible ou surpuissant sans justification) est interdit.", en: "Godmodding (making yourself invincible or overpowered without justification) is forbidden." },
      { fr: "Respectez le principe du « RP vaut RP » : une action réaliste appelle une réponse réaliste.", en: "Respect the \"RP is worth RP\" principle: a realistic action calls for a realistic response." },
      { fr: "Le HRP (hors roleplay) doit être clairement indiqué, par exemple entre doubles parenthèses (( comme ceci )).", en: "OOC (out of character) talk must be clearly marked, for example in double parentheses (( like this ))." },
    ],
  },
  {
    category: { fr: "Règles du serveur", en: "Server rules" },
    rules: [
      { fr: "Respectez les zones et constructions propres à chaque royaume.", en: "Respect the zones and builds belonging to each kingdom." },
      { fr: "Le griefing et le vol de ressources entre joueurs sont interdits sans accord RP préalable.", en: "Griefing and stealing resources from other players are forbidden without prior RP agreement." },
      { fr: "Toute exploitation de bug doit être signalée au staff plutôt qu'utilisée.", en: "Any bug exploit must be reported to staff rather than used." },
      { fr: "Les zones RP majeures sont protégées ; toute modification doit être validée par le staff.", en: "Major RP zones are protected; any change must be approved by staff." },
    ],
  },
  {
    category: { fr: "Sanctions", en: "Sanctions" },
    rules: [
      { fr: "Avertissement : premier rappel à l'ordre pour une infraction mineure.", en: "Warning: first notice for a minor offense." },
      { fr: "Mise en garde officielle : notée par le staff en cas de récidive.", en: "Official caution: logged by staff in case of a repeat offense." },
      { fr: "Exclusion temporaire (mute/kick) : pour un comportement perturbateur répété.", en: "Temporary exclusion (mute/kick): for repeated disruptive behavior." },
      { fr: "Bannissement : réservé aux infractions graves ou répétées malgré les avertissements.", en: "Ban: reserved for serious or repeated offenses despite warnings." },
    ],
  },
];
