(() => {
  'use strict';
  const games = [
    {id:'ff', name:'Free Fire MAX', short:'FF MAX', platforms:['android','ios'], glow:'#9747d9',
      desc:'Fast-paced survival matches and squad play.', official:'https://ff.garena.com/en/',
      android:'https://play.google.com/store/apps/details?gl=IN&hl=en&id=com.dts.freefiremax',
      ios:'https://apps.apple.com/us/app/free-fire-max/id1480516829'}
  ];
  const storageKey = 'drake-hub-favorites-v1';
  let favorites = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) favorites = saved.filter(id => games.some(g => g.id === id));
  } catch (_) {}
  const grid = document.getElementById('game-grid');
  let platform = 'all';
  const dashboard = document.body.dataset.page === 'dashboard.html';
  function link(label, url) {
    const a = document.createElement('a');
    a.className = 'button'; a.textContent = label + ' ↗'; a.href = url;
    a.target = '_blank'; a.rel = 'noopener noreferrer'; return a;
  }
  function render() {
    if (!grid) return;
    const visible = games.filter(g => (!dashboard || favorites.includes(g.id))
      && (platform === 'all' || g.platforms.includes(platform)));
    grid.replaceChildren();
    visible.forEach(g => {
      const card = document.createElement('article'); card.className = 'card';
      const cover = document.createElement('div'); cover.className = 'cover';
      cover.style.setProperty('--glow',g.glow); cover.setAttribute('aria-hidden','true');
      const logo = document.createElement('b'); logo.textContent = g.short; cover.append(logo);
      const body = document.createElement('div'); body.className = 'card-body';
      const title = document.createElement('h3'); title.textContent = g.name;
      const desc = document.createElement('p'); desc.textContent = g.desc;
      const actions = document.createElement('div'); actions.className = 'actions';
      actions.append(link('Official site',g.official));
      if (g.android) actions.append(link('Google Play · India',g.android));
      if (g.ios) actions.append(link('App Store',g.ios));
      if (g.windows) actions.append(link('Microsoft Store',g.windows));
      const save = document.createElement('button'); save.type = 'button'; save.className = 'button save';
      const isSaved = favorites.includes(g.id);
      save.textContent = isSaved ? '★ Saved' : '☆ Save game';
      save.setAttribute('aria-pressed',String(isSaved));
      save.addEventListener('click',() => {
        favorites = isSaved ? favorites.filter(id=>id!==g.id) : [...favorites,g.id];
        try { localStorage.setItem(storageKey,JSON.stringify(favorites)); } catch (_) {}
        render();
        const next = grid.querySelector('[data-save="'+g.id+'"]');
        if (next) next.focus();
      });
      save.dataset.save = g.id;
      body.append(title,desc,actions,save); card.append(cover,body); grid.append(card);
    });
    const count = document.getElementById('count');
    if (count) count.textContent = visible.length + (visible.length === 1 ? ' game' : ' games');
    const empty = document.getElementById('no-results');
    if (empty) empty.hidden = visible.length > 0;
  }
  document.querySelectorAll('[data-platform]').forEach(button => button.addEventListener('click',() => {
    platform = button.dataset.platform;
    document.querySelectorAll('[data-platform]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    render();
  }));
  render();
})();
