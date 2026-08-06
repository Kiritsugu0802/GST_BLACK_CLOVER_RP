/* ============================================================
   Black Clover RP -- carte interactive
   ------------------------------------------------------------
   Fonctionne par zones cliquables positionnees en pourcentage
   (voir KINGDOMS[].mapHotspot dans js/data.js), pas par lecture
   de pixels : ca marche dans TOUS les cas (fichier local, apercu,
   site en ligne), contrairement a l'ancienne version en canvas.
   ============================================================ */

function initInteractiveMap() {
  const container = document.getElementById('mapHotspots');
  const hint = document.getElementById('mapHint');
  if (!container || typeof KINGDOMS === 'undefined') return;

  const defaultHint = t(UI_STRINGS.map_hint_default);
  if (hint) hint.textContent = defaultHint;

  container.innerHTML = KINGDOMS.filter((k) => k.mapHotspot).map((k) => `
    <button type="button" class="map-hotspot" data-kingdom="${k.id}"
      style="left:${k.mapHotspot.x}%; top:${k.mapHotspot.y}%; width:${k.mapHotspot.radius * 2}%; --kcolor:${k.color};"
      aria-label="${t(k.name)}"></button>
  `).join('');

  container.querySelectorAll('.map-hotspot').forEach((btn) => {
    const k = KINGDOMS.find((kk) => kk.id === btn.dataset.kingdom);
    if (!k) return;
    btn.addEventListener('mouseenter', () => { if (hint) hint.textContent = t(k.name); });
    btn.addEventListener('focus', () => { if (hint) hint.textContent = t(k.name); });
    btn.addEventListener('mouseleave', () => { if (hint) hint.textContent = defaultHint; });
    btn.addEventListener('blur', () => { if (hint) hint.textContent = defaultHint; });
    btn.addEventListener('click', () => openKingdomModal(k));
  });
}

function openKingdomModal(k) {
  const modal = document.getElementById('kingdomModal');
  if (!modal) return;
  modal.querySelector('.modal-symbol').innerHTML = kingdomEmblemHTML(k);
  modal.querySelector('.modal-title').textContent = t(k.name);
  modal.querySelector('.modal-title').style.color = k.color;
  const rulerEl = modal.querySelector('.modal-ruler');
  const roleEntry = typeof KINGDOM_ROLES !== 'undefined' ? KINGDOM_ROLES.find((r) => r.kingdom === k.id) : null;
  const topRole = roleEntry && roleEntry.roles[0];
  rulerEl.textContent = topRole ? `${t(topRole.title)} : ${t(topRole.players[0])}` : '';
  modal.querySelector('.modal-description').textContent = t(k.description);
  modal.style.setProperty('--kcolor', k.color);
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}
function closeKingdomModal() {
  const modal = document.getElementById('kingdomModal');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

document.addEventListener('DOMContentLoaded', () => {
  initInteractiveMap();
  const modal = document.getElementById('kingdomModal');
  if (modal) {
    modal.querySelector('.modal-close').addEventListener('click', closeKingdomModal);
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.classList.contains('modal-backdrop')) closeKingdomModal(); });
  }
});
