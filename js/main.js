/* ============================================================
   Black Clover RP -- script partage (toutes les pages)
   ============================================================
   Ce fichier lit les donnees de js/data.js et construit le HTML
   de chaque page. Vous n'avez normalement RIEN a modifier ici :
   tout le contenu se change dans js/data.js.
   ============================================================ */

/* ---------- 1. LANGUE ----------
   Site actuellement mono-langue (francais). getLang() renvoie
   toujours "fr" : le bouton de bascule est retire et l'anglais
   desactive, mais la structure bilingue de js/data.js est conservee
   telle quelle -- pour reactiver l'anglais plus tard, il suffira de
   remettre la lecture du parametre d'URL ci-dessous. */
function getLang() {
  return 'fr';
}
function t(field) {
  if (!field) return '';
  const lang = getLang();
  return field[lang] || field.fr || '';
}
function withLang(url) {
  return url;
}
function applyI18n() {
  document.documentElement.lang = getLang();
  if (typeof UI_STRINGS === 'undefined') return;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const entry = UI_STRINGS[el.dataset.i18n];
    if (entry) el.textContent = entry.fr;
  });
}

/* ---------- 2. EMBLEMES (logos PNG utilisateur + repli) ---------- */
function kingdomEmblemHTML(k) {
  return `<span class="kingdom-emblem" style="--kcolor:${k.color}">
    <img src="${k.logo}" alt="" class="kingdom-emblem-img" loading="lazy"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';">
    <span class="kingdom-emblem-symbol" style="display:none">${k.symbol}</span>
  </span>`;
}
function companyLogoHTML(company) {
  const initials = t(company.name).replace(/[^A-Za-zÀ-ÿ0-9]/g, '').slice(0, 2).toUpperCase() || '—';
  return `<img src="${company.logo}" alt="" class="company-logo" loading="lazy"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
    <span class="company-logo-fallback">${initials}</span>`;
}
// Arbre genealogique simple (utilise pour les familles royales de Clover et
// Spade, voir KINGDOM_ROLES section 4 de js/data.js) : une racine (le Roi)
// en haut, ses enfants/parents proches relies par des traits en dessous.
function familyTreeHTML(tree, kcolor) {
  return `
    <div class="family-tree" style="--kcolor:${kcolor}">
      <div class="tree-root-wrap">
        <div class="tree-root">
          <span class="tree-root-role">${t(tree.root.role)}</span>
          <span class="tree-root-name">${t(tree.root.name)}</span>
        </div>
      </div>
      <div class="tree-trunk"></div>
      <div class="tree-children">
        ${tree.children.map((c) => `
          <div class="tree-child">
            <span class="tree-child-role">${t(c.role)}</span>
            <span class="tree-child-name">${t(c.name)}</span>
          </div>`).join('')}
      </div>
    </div>`;
}
// Affiche le score d'une compagnie : une icone etoile + le nombre (pas une
// echelle sur 5 -- un score qui augmente au fil du temps). Voir KINGDOM_ROLES
// dans js/data.js pour modifier la valeur en attendant la connexion SQL.
function starRatingHTML(count) {
  const n = Math.max(0, Math.round(Number(count) || 0));
  return `<span class="star-rating"><svg viewBox="0 0 20 20" fill="currentColor" class="star-icon"><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z"/></svg>${n}</span>`;
}

/* ---------- 3. NAVIGATION / FOOTER ---------- */
function renderNav(activePage) {
  const nav = document.getElementById('site-nav');
  if (!nav) return;

  nav.innerHTML = `
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">
        <img src="${SITE_CONFIG.logo}" alt="" class="nav-logo-img" loading="lazy" onerror="this.style.display='none';">
        <span>${SITE_CONFIG.serverName}</span>
      </a>
      <div class="nav-controls">
        <button class="nav-toggle" id="navToggle" aria-label="Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <div class="nav-links" id="navLinks">
          <a href="index.html" data-page="accueil" data-i18n="nav_home">Accueil</a>
          <a href="informations-rp.html" data-page="rp" data-i18n="nav_rp">Informations RP</a>
          <a href="lore.html" data-page="lore" data-i18n="nav_lore">Lore</a>
          <a href="reglement.html" data-page="reglement" data-i18n="nav_rules">Règlement</a>
          <a href="#" data-shop-link target="_blank" rel="noopener" data-i18n="nav_shop">Boutique</a>
          <a href="#" data-discord-link target="_blank" rel="noopener" class="nav-cta" data-i18n="nav_discord">Discord</a>
        </div>
      </div>
    </div>
  `;

  nav.querySelectorAll('[data-page]').forEach((link) => {
    if (link.dataset.page === activePage) link.classList.add('active');
  });

  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    nav.classList.toggle('menu-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    links.classList.remove('open');
    nav.classList.remove('menu-open');
  }));

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="container">
      <div class="footer-inner">
        <div class="footer-brand">
          <img src="${SITE_CONFIG.logo}" alt="" class="footer-logo-img" loading="lazy" onerror="this.style.display='none';">
          <span>${SITE_CONFIG.serverName}</span>
        </div>
        <div class="footer-links">
          <a href="${withLang('index.html')}" data-i18n="nav_home">Accueil</a>
          <a href="${withLang('informations-rp.html')}" data-i18n="nav_rp">Informations RP</a>
          <a href="${withLang('lore.html')}" data-i18n="nav_lore">Lore</a>
          <a href="${withLang('reglement.html')}" data-i18n="nav_rules">Règlement</a>
          <a href="#" data-shop-link target="_blank" rel="noopener" data-i18n="nav_shop">Boutique</a>
        </div>
        <div class="footer-social">
          <a href="#" data-discord-link target="_blank" rel="noopener" class="social-icon" aria-label="Discord">
            <svg viewBox="0 0 24 24" fill="none"><path d="M4 5C8 3 16 3 20 5C21 9 21 14 20 18C17.5 20 14.5 20.5 12 19.5C9.5 20.5 6.5 20 4 18C3 14 3 9 4 5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9" cy="12" r="1.4" fill="currentColor"/><circle cx="15" cy="12" r="1.4" fill="currentColor"/></svg>
          </a>
          <a href="#" data-youtube-link target="_blank" rel="noopener" class="social-icon" aria-label="YouTube">
            <svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="6" width="19" height="12" rx="3.5" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 9.5L15 12L10.5 14.5Z" fill="currentColor"/></svg>
          </a>
          <a href="#" data-tiktok-link target="_blank" rel="noopener" class="social-icon" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="none"><path d="M14 4v10.2a2.8 2.8 0 1 1-2.3-2.75" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M14 4c.3 2.2 1.9 3.8 4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </a>
          <a href="#" data-twitter-link target="_blank" rel="noopener" class="social-icon" aria-label="Twitter / X">
            <svg viewBox="0 0 24 24" fill="none"><path d="M4 4l7.5 8.5L4.5 20h2l6-6.5 4.5 6.5H20l-7.8-8.9L19 4h-2l-5.5 6-4-6z" fill="currentColor"/></svg>
          </a>
        </div>
      </div>
      <div class="footer-credit">© ${year} ${SITE_CONFIG.serverName} — <span data-i18n="footer_tagline">Serveur RP communautaire.</span></div>
    </div>
  `;
}

/* ---------- 4. FOND ETOILE ---------- */
function initStarfield() {
  const field = document.getElementById('starfield');
  if (!field) return;
  let html = '';
  for (let i = 0; i < 65; i++) {
    const top = (Math.random() * 100).toFixed(2);
    const left = (Math.random() * 100).toFixed(2);
    const size = (Math.random() * 1.3 + 1).toFixed(1);
    const delay = (Math.random() * 8).toFixed(2);
    const duration = (Math.random() * 4 + 5).toFixed(2);
    html += `<span class="star" style="top:${top}%;left:${left}%;width:${size}px;height:${size}px;animation-delay:${delay}s;animation-duration:${duration}s;"></span>`;
  }
  field.innerHTML = html;
}

/* ---------- 5. APPARITION AU DEFILEMENT ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => obs.observe(item));
}

/* ---------- 6. SOMMAIRE DE PAGE (scrollspy) ---------- */
function initPageToc() {
  const toc = document.getElementById('pageToc');
  if (!toc) return;
  const sections = document.querySelectorAll('main > section[id]');
  if (sections.length < 2) { toc.remove(); return; }

  toc.innerHTML = Array.from(sections).map((s) => {
    const kicker = s.querySelector('.section-kicker, .hero-kicker');
    const label = kicker ? kicker.textContent.trim() : s.id;
    return `<a href="#${s.id}" class="toc-item" data-toc="${s.id}"><span class="toc-tick"></span><span class="toc-label">${label}</span></a>`;
  }).join('');

  const items = toc.querySelectorAll('.toc-item');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const item = toc.querySelector(`[data-toc="${entry.target.id}"]`);
      if (!item || !entry.isIntersecting) return;
      items.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => obs.observe(s));
}

/* ---------- 7. COPIER L'IP ---------- */
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = t(UI_STRINGS.copy_btn_copied);
      } catch (e) {
        btn.textContent = t(UI_STRINGS.copy_btn_error);
      }
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 1800);
    });
  });
}

/* ---------- 8. CONNEXION / LIENS EXTERNES ---------- */
function applyConnectInfo() {
  document.querySelectorAll('[data-discord-link]').forEach((el) => { el.href = SITE_CONFIG.discordInvite; });
  document.querySelectorAll('[data-shop-link]').forEach((el) => { el.href = SITE_CONFIG.shopUrl; });
  document.querySelectorAll('[data-youtube-link]').forEach((el) => { el.href = SITE_CONFIG.youtubeUrl; });
  document.querySelectorAll('[data-tiktok-link]').forEach((el) => { el.href = SITE_CONFIG.tiktokUrl; });
  document.querySelectorAll('[data-twitter-link]').forEach((el) => { el.href = SITE_CONFIG.twitterUrl; });
  document.querySelectorAll('[data-server-ip]').forEach((el) => { el.textContent = SITE_CONFIG.serverIP; el.dataset.copy = SITE_CONFIG.serverIP; });
  document.querySelectorAll('[data-server-note]').forEach((el) => { el.textContent = t(SITE_CONFIG.serverNote); });
  document.querySelectorAll('[data-tagline]').forEach((el) => { el.textContent = t(SITE_CONFIG.tagline); });
  document.querySelectorAll('[data-site-logo]').forEach((el) => { el.src = SITE_CONFIG.logo; });
}

/* ---------- 9. ROYAUMES (apercu accueil) ---------- */
function renderKingdomsPreview() {
  const container = document.getElementById('kingdomsPreview');
  if (!container || typeof KINGDOMS === 'undefined') return;
  container.innerHTML = KINGDOMS.map((k) => `
    <a href="${withLang('lore.html')}#carte" class="kingdom-chip reveal" style="--kcolor:${k.color}">
      ${kingdomEmblemHTML(k)}
      <span class="kingdom-chip-name">${t(k.name)}</span>
    </a>
  `).join('');
}

/* ---------- 10. HIERARCHIE (fiches par royaume) ---------- */
function renderKingdomRoles() {
  const container = document.getElementById('hierarchyContainer');
  if (!container || typeof KINGDOM_ROLES === 'undefined' || typeof KINGDOMS === 'undefined') return;
  const memberLabel = getLang() === 'en' ? 'Member' : 'Membre';

  container.innerHTML = KINGDOM_ROLES.map((entry, idx) => {
    const k = KINGDOMS.find((kk) => kk.id === entry.kingdom);
    if (!k) return '';

    const referentHTML = entry.rpReferent ? `
      <div class="rp-referent-row">
        <span class="role-label">${t(entry.rpReferent.title)}</span>
        <span class="role-value">${entry.rpReferent.players.map((p) => t(p)).join(', ')}</span>
      </div>` : '';

    const rolesHTML = entry.roles.map((role) => {
      if (role.type === 'tree') {
        return `
        <div class="role-block">
          <div class="role-group-title">${t(role.title)}</div>
          ${familyTreeHTML(role, k.color)}
        </div>`;
      }
      if (role.players.length <= 1) {
        return `
        <div class="role-block">
          <div class="role-row"><span class="role-label">${t(role.title)}</span><span class="role-value">${t(role.players[0])}</span></div>
        </div>`;
      }
      return `
        <div class="role-block">
          <div class="role-group-title">${t(role.title)}</div>
          <div class="role-group-members">
            ${role.players.map((p, i) => `<div class="role-row"><span class="role-label">${memberLabel} ${i + 1}</span><span class="role-value">${t(p)}</span></div>`).join('')}
          </div>
        </div>`;
    }).join('');

    const companiesHTML = entry.companies ? `
      <div class="companies-block">
        <div class="companies-title">${t(UI_STRINGS.hierarchy_companies_title)}</div>
        <div class="companies-list">
          ${entry.companies.map((c) => `
            <div class="company-card">
              ${companyLogoHTML(c)}
              <div class="company-info">
                <div class="company-name-row">
                  <span class="company-name">${t(c.name)}</span>
                  ${starRatingHTML(c.stars)}
                </div>
                <div class="company-role">${t(UI_STRINGS.hierarchy_captain)} : ${t(c.captain)}</div>
                <div class="company-role">${t(UI_STRINGS.hierarchy_vice_captain)} : ${t(c.viceCaptain)}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>` : '';

    return `
      <div class="kingdom-card reveal${entry.companies ? ' kingdom-card-wide' : ''}" style="--kcolor:${k.color}">
        <div class="kingdom-card-head">
          ${kingdomEmblemHTML(k)}
        </div>
        <h3>${t(k.name)}</h3>
        <p class="kingdom-card-desc">${t(k.description)}</p>
        ${referentHTML}
        ${rolesHTML}
        ${companiesHTML}
      </div>`;
  }).join('');
}

/* ---------- 11. MAGIES (grille par rarete + modale) ---------- */
function renderMagies() {
  const container = document.getElementById('magiesContainer');
  if (!container || typeof MAGIES === 'undefined' || typeof MAGIC_RARITIES === 'undefined') return;
  const viewLabel = getLang() === 'en' ? 'View spells' : 'Voir les sorts';

  container.innerHTML = MAGIC_RARITIES.map((rarity) => {
    const items = MAGIES.filter((m) => m.rarity === rarity.id);
    if (!items.length) return '';
    return `
      <div class="magie-rarity-group reveal">
        <div class="magie-rarity-head" style="--rcolor:${rarity.color}">
          <span class="magie-rarity-dot"></span>
          <span class="magie-rarity-name">${t(rarity.label)}</span>
        </div>
        <div class="magie-grid">
          ${items.map((m) => {
            const isSecret = m.rarity === 'secret';
            return `
            <div class="magie-card ${isSecret ? 'is-secret' : ''}" data-magie="${MAGIES.indexOf(m)}" style="--rcolor:${rarity.color}" role="button" tabindex="0">
              <h4>${isSecret ? '???' : t(m.name)}</h4>
              <span class="magie-hint">${viewLabel}</span>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  }).join('');

  container.querySelectorAll('[data-magie]').forEach((el) => {
    el.addEventListener('click', () => openMagicModal(MAGIES[Number(el.dataset.magie)]));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMagicModal(MAGIES[Number(el.dataset.magie)]); }
    });
  });
}

function openMagicModal(m) {
  const modal = document.getElementById('magicModal');
  if (!modal || !m || typeof MAGIC_RARITIES === 'undefined') return;
  const rarity = MAGIC_RARITIES.find((r) => r.id === m.rarity) || { color: '', label: { fr: '', en: '' } };
  const isSecret = m.rarity === 'secret';

  modal.querySelector('.modal-title').textContent = isSecret ? '???' : t(m.name);
  modal.querySelector('.magic-modal-rarity').innerHTML = `<span class="magie-rarity-dot" style="background:${rarity.color}"></span> ${t(rarity.label)}`;
  modal.querySelector('.magic-modal-desc').textContent = t(m.description);

  const abilityRows = [
    [UI_STRINGS.magic_ability_auto, m.abilities.autoAttack],
    [UI_STRINGS.magic_ability_dps, m.abilities.dps],
    [UI_STRINGS.magic_ability_utility, m.abilities.utility],
    [UI_STRINGS.magic_ability_ultimate, m.abilities.ultimate],
  ];
  modal.querySelector('.magic-abilities').innerHTML = abilityRows.map(([label, desc]) => `
    <div class="magic-ability">
      <span class="magic-ability-label">${t(label)}</span>
      <span class="magic-ability-desc">${t(desc)}</span>
    </div>`).join('');

  modal.style.setProperty('--kcolor', rarity.color || '');
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}
function closeMagicModal() {
  const modal = document.getElementById('magicModal');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

/* ---------- 12. LORE (intro + chroniques) ---------- */
function renderLoreIntro() {
  const container = document.getElementById('loreIntro');
  if (!container || typeof LORE_INTRO === 'undefined') return;
  container.innerHTML = LORE_INTRO.map((p) => `<p class="reveal">${t(p)}</p>`).join('');
}

function renderLoreEvents() {
  const container = document.getElementById('loreTimeline');
  const toggleWrap = document.getElementById('loreTimelineToggleWrap');
  if (!container || typeof LORE_EVENTS === 'undefined') return;

  if (!LORE_EVENTS.length) {
    container.innerHTML = `<p class="timeline-empty">${getLang() === 'en' ? 'The next chapters of the story will be written soon…' : "Les prochains chapitres de l'histoire seront bientôt écrits…"}</p>`;
    if (toggleWrap) toggleWrap.innerHTML = '';
    return;
  }

  container.innerHTML = LORE_EVENTS.map((e, idx) => `
    <div class="timeline-item reveal ${idx % 2 === 0 ? 'left' : 'right'} ${idx >= 2 ? 'timeline-hidden' : ''}" data-index="${idx}">
      <div class="timeline-marker"></div>
      <div class="timeline-content" data-event="${idx}" role="button" tabindex="0">
        <span class="timeline-date">${e.date}</span>
        <h3>${t(e.title)}</h3>
        <span class="timeline-read">${t(UI_STRINGS.chronicles_read)}</span>
      </div>
    </div>`).join('');

  container.querySelectorAll('[data-event]').forEach((el) => {
    el.addEventListener('click', () => openEventDrawer(LORE_EVENTS[Number(el.dataset.event)]));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEventDrawer(LORE_EVENTS[Number(el.dataset.event)]); }
    });
  });

  if (toggleWrap) {
    if (LORE_EVENTS.length > 2) {
      let expanded = false;
      toggleWrap.innerHTML = `<button type="button" class="btn btn-secondary" id="loreTimelineToggle">${t(UI_STRINGS.chronicles_view_all)}</button>`;
      document.getElementById('loreTimelineToggle').addEventListener('click', (e) => {
        expanded = !expanded;
        container.querySelectorAll('.timeline-item').forEach((item) => {
          if (Number(item.dataset.index) >= 2) item.classList.toggle('timeline-hidden', !expanded);
        });
        e.target.textContent = expanded ? t(UI_STRINGS.chronicles_collapse) : t(UI_STRINGS.chronicles_view_all);
      });
    } else {
      toggleWrap.innerHTML = '';
    }
  }
}

function openEventDrawer(event) {
  const drawer = document.getElementById('eventDrawer');
  const backdrop = document.getElementById('eventDrawerBackdrop');
  if (!drawer || !event) return;
  drawer.querySelector('.event-drawer-date').textContent = event.date;
  drawer.querySelector('.event-drawer-title').textContent = t(event.title);
  drawer.querySelector('.event-drawer-desc').textContent = t(event.description);
  drawer.classList.add('open');
  if (backdrop) backdrop.classList.add('open');
  document.body.classList.add('modal-open');
}
function closeEventDrawer() {
  const drawer = document.getElementById('eventDrawer');
  const backdrop = document.getElementById('eventDrawerBackdrop');
  if (drawer) drawer.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  document.body.classList.remove('modal-open');
}

/* ---------- 13. REGLEMENT ---------- */
function renderRules() {
  const container = document.getElementById('rulesContainer');
  if (!container || typeof RULES === 'undefined') return;
  container.innerHTML = RULES.map((cat) => `
    <div class="rules-category reveal">
      <h3 class="rules-category-title">${t(cat.category)}</h3>
      <ul class="rules-list">${cat.rules.map((r) => `<li>${t(r)}</li>`).join('')}</ul>
    </div>`).join('');
}

/* ---------- 14. LECTEUR DE MUSIQUE ---------- */
function initMusicPlayer() {
  if (typeof SITE_CONFIG === 'undefined' || document.getElementById('musicPlayer')) return;
  const iconPlay = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>';
  const iconPause = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';

  document.body.insertAdjacentHTML('beforeend', `
    <div class="music-player" id="musicPlayer">
      <audio id="bgAudio" loop preload="none" src="${SITE_CONFIG.musicFile}"></audio>
      <button class="music-toggle" id="musicToggle" aria-label="${t(UI_STRINGS.music_toggle_label)}">${iconPlay}</button>
      <input type="range" id="musicVolume" class="music-volume" min="0" max="100" value="${SITE_CONFIG.musicVolumeDefault}" aria-label="${t(UI_STRINGS.music_volume_label)}">
    </div>`);

  const audio = document.getElementById('bgAudio');
  const toggle = document.getElementById('musicToggle');
  const volume = document.getElementById('musicVolume');
  audio.volume = SITE_CONFIG.musicVolumeDefault / 100;

  toggle.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => {
        toggle.innerHTML = iconPause;
        toggle.classList.add('playing');
      }).catch(() => {
        const player = document.getElementById('musicPlayer');
        if (player && !player.querySelector('.music-error')) {
          player.insertAdjacentHTML('beforeend', `<span class="music-error">${getLang() === 'en' ? 'No track yet' : 'Aucun titre ajouté'}</span>`);
        }
      });
    } else {
      audio.pause();
      toggle.innerHTML = iconPlay;
      toggle.classList.remove('playing');
    }
  });
  volume.addEventListener('input', () => { audio.volume = volume.value / 100; });
}

/* ---------- 15. INITIALISATION GENERALE ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || '';
  renderNav(page);
  renderFooter();
  applyI18n();
  applyConnectInfo();
  renderKingdomsPreview();
  renderKingdomRoles();
  renderMagies();
  renderLoreIntro();
  renderLoreEvents();
  renderRules();
  initScrollReveal();
  initCopyButtons();
  initStarfield();
  initMusicPlayer();
  initPageToc();

  const magicModal = document.getElementById('magicModal');
  if (magicModal) {
    magicModal.querySelector('.modal-close').addEventListener('click', closeMagicModal);
    magicModal.addEventListener('click', (e) => { if (e.target === magicModal || e.target.classList.contains('modal-backdrop')) closeMagicModal(); });
  }
  const eventDrawer = document.getElementById('eventDrawer');
  const eventDrawerBackdrop = document.getElementById('eventDrawerBackdrop');
  if (eventDrawer) {
    eventDrawer.querySelector('.modal-close').addEventListener('click', closeEventDrawer);
    if (eventDrawerBackdrop) eventDrawerBackdrop.addEventListener('click', closeEventDrawer);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMagicModal();
      closeEventDrawer();
      if (typeof closeKingdomModal === 'function') closeKingdomModal();
    }
  });
});
