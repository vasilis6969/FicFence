/* FicFence catalogue autocomplete enhancement.
   Add this file to the repository and load it after the main inline script.
   It keeps the existing LocalStorage model and the existing app features. */
(() => {
  'use strict';

  const CATALOG = [
    // Anime
    { title: 'Attack on Titan', kind: 'Anime', total: 87, unit: 'Episode', emoji: '⚔️', color: 'pink' },
    { title: 'Death Note', kind: 'Anime', total: 37, unit: 'Episode', emoji: '📓', color: 'pink' },
    { title: 'Fullmetal Alchemist: Brotherhood', kind: 'Anime', total: 64, unit: 'Episode', emoji: '⚗️', color: 'gold' },
    { title: 'Hunter x Hunter', kind: 'Anime', total: 148, unit: 'Episode', emoji: '🎯', color: 'mint' },
    { title: 'Cowboy Bebop', kind: 'Anime', total: 26, unit: 'Episode', emoji: '🚀', color: 'gold' },
    { title: 'Steins;Gate', kind: 'Anime', total: 24, unit: 'Episode', emoji: '⏳', color: 'mint' },
    { title: 'Vinland Saga', kind: 'Anime', total: 48, unit: 'Episode', emoji: '🛡️', color: 'gold' },
    { title: 'Neon Genesis Evangelion', kind: 'Anime', total: 26, unit: 'Episode', emoji: '🤖', color: 'pink' },
    { title: 'Bleach', kind: 'Anime', total: 366, unit: 'Episode', emoji: '🗡️', color: 'pink' },
    { title: 'Naruto', kind: 'Anime', total: 220, unit: 'Episode', emoji: '🍥', color: 'gold' },
    { title: 'One Piece', kind: 'Anime', total: 1100, unit: 'Episode', emoji: '☠️', color: 'gold' },
    { title: 'Monster', kind: 'Anime', total: 74, unit: 'Episode', emoji: '👁️', color: 'mint' },
    { title: 'Jujutsu Kaisen', kind: 'Anime', total: 47, unit: 'Episode', emoji: '👊', color: 'pink' },
    { title: 'Chainsaw Man', kind: 'Anime', total: 12, unit: 'Episode', emoji: '🪚', color: 'pink' },
    { title: 'Frieren: Beyond Journey’s End', kind: 'Anime', total: 28, unit: 'Episode', emoji: '✨', color: 'mint' },
    { title: 'Spy x Family', kind: 'Anime', total: 37, unit: 'Episode', emoji: '🕵️', color: 'mint' },
    { title: 'My Hero Academia', kind: 'Anime', total: 159, unit: 'Episode', emoji: '🦸', color: 'pink' },
    { title: 'Code Geass', kind: 'Anime', total: 50, unit: 'Episode', emoji: '♟️', color: 'gold' },

    // TV shows
    { title: 'Chernobyl', kind: 'TV show', total: 5, unit: 'Episode', emoji: '☢️', color: 'mint' },
    { title: 'Breaking Bad', kind: 'TV show', total: 62, unit: 'Episode', emoji: '🧪', color: 'gold' },
    { title: 'Better Call Saul', kind: 'TV show', total: 63, unit: 'Episode', emoji: '⚖️', color: 'gold' },
    { title: 'Dark', kind: 'TV show', total: 26, unit: 'Episode', emoji: '🕰️', color: 'mint' },
    { title: 'Succession', kind: 'TV show', total: 39, unit: 'Episode', emoji: '🏢', color: 'gold' },
    { title: 'The Sopranos', kind: 'TV show', total: 86, unit: 'Episode', emoji: '🎭', color: 'pink' },
    { title: 'Sherlock', kind: 'TV show', total: 13, unit: 'Episode', emoji: '🔎', color: 'mint' },
    { title: 'Peaky Blinders', kind: 'TV show', total: 36, unit: 'Episode', emoji: '🧢', color: 'gold' },
    { title: 'Friends', kind: 'TV show', total: 236, unit: 'Episode', emoji: '☕', color: 'pink' },
    { title: 'The Office (US)', kind: 'TV show', total: 201, unit: 'Episode', emoji: '📎', color: 'mint' },
    { title: 'Arcane', kind: 'TV show', total: 18, unit: 'Episode', emoji: '⚡', color: 'pink' },
    { title: 'Black Mirror', kind: 'TV show', total: 33, unit: 'Episode', emoji: '📺', color: 'mint' },
    { title: 'The Last of Us', kind: 'TV show', total: 16, unit: 'Episode', emoji: '🍄', color: 'mint' },
    { title: 'The Wire', kind: 'TV show', total: 60, unit: 'Episode', emoji: '🚔', color: 'gold' },
    { title: 'Severance', kind: 'TV show', total: 19, unit: 'Episode', emoji: '🧠', color: 'mint' },
    { title: 'Lost', kind: 'TV show', total: 121, unit: 'Episode', emoji: '🏝️', color: 'gold' },
    { title: 'Mr. Robot', kind: 'TV show', total: 45, unit: 'Episode', emoji: '💻', color: 'mint' },
    { title: 'The Bear', kind: 'TV show', total: 38, unit: 'Episode', emoji: '🍽️', color: 'gold' },
    { title: 'Fargo', kind: 'TV show', total: 51, unit: 'Episode', emoji: '❄️', color: 'mint' },
    { title: 'The Queen’s Gambit', kind: 'TV show', total: 7, unit: 'Episode', emoji: '♟️', color: 'pink' },

    // Movies
    { title: 'Interstellar', kind: 'Movie', total: 1, unit: 'Film', emoji: '🚀', color: 'mint' },
    { title: 'Inception', kind: 'Movie', total: 1, unit: 'Film', emoji: '🌀', color: 'pink' },
    { title: 'The Dark Knight', kind: 'Movie', total: 1, unit: 'Film', emoji: '🦇', color: 'gold' },
    { title: 'Parasite', kind: 'Movie', total: 1, unit: 'Film', emoji: '🏠', color: 'mint' },
    { title: 'Whiplash', kind: 'Movie', total: 1, unit: 'Film', emoji: '🥁', color: 'gold' },
    { title: 'The Godfather', kind: 'Movie', total: 1, unit: 'Film', emoji: '🎩', color: 'gold' },
    { title: 'Pulp Fiction', kind: 'Movie', total: 1, unit: 'Film', emoji: '🎬', color: 'pink' },
    { title: 'Fight Club', kind: 'Movie', total: 1, unit: 'Film', emoji: '🥊', color: 'pink' },
    { title: 'The Matrix', kind: 'Movie', total: 1, unit: 'Film', emoji: '🟩', color: 'mint' },
    { title: 'Arrival', kind: 'Movie', total: 1, unit: 'Film', emoji: '🛸', color: 'mint' },
    { title: 'Dune: Part Two', kind: 'Movie', total: 1, unit: 'Film', emoji: '🏜️', color: 'gold' },
    { title: 'Oppenheimer', kind: 'Movie', total: 1, unit: 'Film', emoji: '💥', color: 'gold' },
    { title: 'Spider-Man: Across the Spider-Verse', kind: 'Movie', total: 1, unit: 'Film', emoji: '🕸️', color: 'pink' },
    { title: 'Eternal Sunshine of the Spotless Mind', kind: 'Movie', total: 1, unit: 'Film', emoji: '🌤️', color: 'mint' },
    { title: 'Blade Runner 2049', kind: 'Movie', total: 1, unit: 'Film', emoji: '🌆', color: 'pink' },
    { title: 'The Shawshank Redemption', kind: 'Movie', total: 1, unit: 'Film', emoji: '🔑', color: 'gold' },

    // Manga
    { title: 'Berserk', kind: 'Manga', total: 380, unit: 'Chapter', emoji: '🗡️', color: 'pink' },
    { title: 'Vagabond', kind: 'Manga', total: 327, unit: 'Chapter', emoji: '🥋', color: 'gold' },
    { title: 'Goodnight Punpun', kind: 'Manga', total: 147, unit: 'Chapter', emoji: '🐦', color: 'mint' },
    { title: 'Monster', kind: 'Manga', total: 162, unit: 'Chapter', emoji: '👁️', color: 'mint' },
    { title: 'One Piece', kind: 'Manga', total: 1100, unit: 'Chapter', emoji: '☠️', color: 'gold' },
    { title: 'Vinland Saga', kind: 'Manga', total: 220, unit: 'Chapter', emoji: '🛡️', color: 'gold' },
    { title: 'Death Note', kind: 'Manga', total: 108, unit: 'Chapter', emoji: '📓', color: 'pink' },
    { title: 'Chainsaw Man', kind: 'Manga', total: 200, unit: 'Chapter', emoji: '🪚', color: 'pink' },
    { title: 'Slam Dunk', kind: 'Manga', total: 276, unit: 'Chapter', emoji: '🏀', color: 'mint' },
    { title: '20th Century Boys', kind: 'Manga', total: 249, unit: 'Chapter', emoji: '🧩', color: 'gold' },

    // Books
    { title: 'Dune', kind: 'Book', total: 48, unit: 'Chapter', emoji: '🏜️', color: 'gold' },
    { title: '1984', kind: 'Book', total: 23, unit: 'Chapter', emoji: '👁️', color: 'pink' },
    { title: 'The Hobbit', kind: 'Book', total: 19, unit: 'Chapter', emoji: '🧙', color: 'mint' },
    { title: 'The Lord of the Rings', kind: 'Book', total: 62, unit: 'Chapter', emoji: '💍', color: 'gold' },
    { title: 'Crime and Punishment', kind: 'Book', total: 6, unit: 'Part', emoji: '📖', color: 'pink' },
    { title: 'The Shining', kind: 'Book', total: 58, unit: 'Chapter', emoji: '🪓', color: 'pink' },
    { title: 'The Catcher in the Rye', kind: 'Book', total: 26, unit: 'Chapter', emoji: '📘', color: 'mint' },
    { title: 'The Brothers Karamazov', kind: 'Book', total: 12, unit: 'Book', emoji: '📚', color: 'gold' },
    { title: 'The Name of the Wind', kind: 'Book', total: 92, unit: 'Chapter', emoji: '🎻', color: 'mint' },
    { title: 'Mistborn: The Final Empire', kind: 'Book', total: 38, unit: 'Chapter', emoji: '🌫️', color: 'pink' },
    { title: 'The Stranger', kind: 'Book', total: 2, unit: 'Part', emoji: '☀️', color: 'gold' },

    // Games
    { title: 'The Witcher 3: Wild Hunt', kind: 'Game', total: 40, unit: 'Quest', emoji: '🗡️', color: '' },
    { title: 'Red Dead Redemption 2', kind: 'Game', total: 8, unit: 'Chapter', emoji: '🤠', color: 'gold' },
    { title: 'Elden Ring', kind: 'Game', total: 10, unit: 'Area', emoji: '👑', color: 'gold' },
    { title: 'God of War (2018)', kind: 'Game', total: 17, unit: 'Chapter', emoji: '🪓', color: 'pink' },
    { title: 'The Last of Us Part I', kind: 'Game', total: 12, unit: 'Chapter', emoji: '🍄', color: 'mint' },
    { title: 'Persona 5 Royal', kind: 'Game', total: 23, unit: 'Arc', emoji: '🎭', color: 'pink' },
    { title: 'Metal Gear Solid 3: Snake Eater', kind: 'Game', total: 12, unit: 'Mission', emoji: '🐍', color: 'mint' },
    { title: 'Resident Evil 4', kind: 'Game', total: 16, unit: 'Chapter', emoji: '🧟', color: 'pink' },
    { title: 'Grand Theft Auto V', kind: 'Game', total: 69, unit: 'Mission', emoji: '🚗', color: 'gold' },
    { title: 'Cyberpunk 2077', kind: 'Game', total: 20, unit: 'Quest', emoji: '🌃', color: 'pink' },
    { title: 'Disco Elysium', kind: 'Game', total: 5, unit: 'Day', emoji: '🕵️', color: 'mint' },
    { title: 'Hollow Knight', kind: 'Game', total: 15, unit: 'Area', emoji: '🐞', color: 'mint' },
    { title: 'Sekiro: Shadows Die Twice', kind: 'Game', total: 15, unit: 'Area', emoji: '🥷', color: 'gold' },
    { title: 'Silent Hill 2', kind: 'Game', total: 12, unit: 'Chapter', emoji: '🌫️', color: 'pink' },
    { title: 'Final Fantasy VII Remake', kind: 'Game', total: 18, unit: 'Chapter', emoji: '⚔️', color: 'mint' },
    { title: 'Bloodborne', kind: 'Game', total: 20, unit: 'Boss', emoji: '🩸', color: 'pink' },
    { title: 'Life is Strange', kind: 'Game', total: 5, unit: 'Episode', emoji: '📷', color: 'mint' },

    // Podcasts
    { title: 'Serial', kind: 'Podcast', total: 12, unit: 'Episode', emoji: '🎙️', color: 'gold' },
    { title: 'The Daily', kind: 'Podcast', total: 50, unit: 'Episode', emoji: '🗞️', color: 'mint' },
    { title: 'Darknet Diaries', kind: 'Podcast', total: 50, unit: 'Episode', emoji: '💻', color: 'pink' },
    { title: 'The Rest Is History', kind: 'Podcast', total: 50, unit: 'Episode', emoji: '🏛️', color: 'gold' },
    { title: 'The Magnus Archives', kind: 'Podcast', total: 200, unit: 'Episode', emoji: '👻', color: 'pink' },
    { title: 'Radiolab', kind: 'Podcast', total: 50, unit: 'Episode', emoji: '🔬', color: 'mint' }
  ];

  const css = `
    .ff-catalog-search{position:relative}
    .ff-catalog-search input{width:100%;background:#15141f;border:1px solid #49405d;border-radius:10px;color:#f4f1fb;padding:12px 13px;font:12px 'DM Sans',sans-serif;outline:none}
    .ff-catalog-search input:focus{border-color:#a98bfa;box-shadow:0 0 0 3px #a98bfa20}
    .ff-catalog-results{display:grid;gap:6px;margin-top:8px;max-height:270px;overflow:auto}
    .ff-catalog-message{padding:13px;border:1px dashed #49405d;border-radius:10px;color:#a19bb4;font-size:10px;line-height:1.5}
    .ff-catalog-result{width:100%;display:flex;align-items:center;gap:10px;text-align:left;background:#211f2e;border:1px solid #393448;border-radius:10px;padding:10px;color:#f4f1fb}
    .ff-catalog-result:hover:not(:disabled){background:#2b263c;border-color:#8267c4}
    .ff-catalog-result:disabled{opacity:.55;cursor:not-allowed}
    .ff-catalog-emoji{width:34px;height:34px;display:grid;place-items:center;flex:none;border-radius:9px;background:#342b49;font-size:18px}
    .ff-catalog-result-copy{display:grid;gap:3px;flex:1;min-width:0}
    .ff-catalog-result-copy strong{font:700 11px Manrope;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ff-catalog-result-copy small{color:#a19bb4;font-size:9px}
    .ff-catalog-result-status{font-size:9px;color:#bfa9f7;white-space:nowrap}
    .ff-catalog-selected{display:flex;align-items:center;gap:10px;padding:12px;background:#29233a;border:1px solid #67518d;border-radius:11px;margin:12px 0}
    .ff-catalog-selected[hidden],.ff-catalog-manual[hidden]{display:none!important}
    .ff-catalog-selected .ff-catalog-result-copy{flex:1}
    .ff-catalog-note{font-size:9px;color:#a19bb4;line-height:1.5;margin:8px 0 12px}
    .ff-catalog-actions{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px}
    .ff-catalog-manual{padding:12px;border:1px solid #393448;border-radius:10px;margin-top:12px}
    .ff-extra-filter{white-space:nowrap}
  `;
  const style = document.createElement('style');
  style.id = 'ficfence-catalog-autocomplete-style';
  style.textContent = css;
  document.head.appendChild(style);

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
  function norm(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
  const USER_LIBRARIES_KEY = 'ficfence.personal-libraries.v1';
  let userLibraries = null;

  function activeLibraryIds(userId = activeUser()) {
    return Array.isArray(userLibraries?.[userId]) ? userLibraries[userId] : [];
  }
  function activeLibraryItems(userId = activeUser()) {
    return activeLibraryIds(userId).map(id => state.library.find(item => item.id === id)).filter(Boolean);
  }
  function saveUserLibraries() {
    try { localStorage.setItem(USER_LIBRARIES_KEY, JSON.stringify(userLibraries)); }
    catch (error) { console.error('Could not save FicFence personal libraries.', error); }
  }
  function getOrCreateCatalogEntry(entry) {
    let item = state.library.find(candidate => norm(candidate.title) === norm(entry.title) && candidate.kind === entry.kind);
    if (item) return item;
    const id = `m${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;
    item = { id, title: entry.title, kind: entry.kind, total: entry.total, unit: entry.unit, emoji: entry.emoji || '🎬', color: entry.color || '', addedAt: Date.now(), lastUpdatedAt: Date.now() };
    state.library.push(item);
    PROFILE_IDS.forEach(profileId => {
      if (!state.progress[profileId]) state.progress[profileId] = {};
      if (typeof state.progress[profileId][id] !== 'number') state.progress[profileId][id] = 0;
    });
    return item;
  }
  function addSeedTitle(userId, title, kind, progressValue = 0) {
    const entry = CATALOG.find(item => norm(item.title) === norm(title) && item.kind === kind);
    if (!entry) return;
    const media = getOrCreateCatalogEntry(entry);
    if (!userLibraries[userId].includes(media.id)) userLibraries[userId].push(media.id);
    if (!state.progress[userId]) state.progress[userId] = {};
    state.progress[userId][media.id] = Math.min(media.total, Math.max(0, progressValue));
  }
  function initialisePersonalLibraries() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(USER_LIBRARIES_KEY) || 'null'); } catch (_) { saved = null; }
    const valid = saved && PROFILE_IDS.every(id => Array.isArray(saved[id]));
    if (valid) {
      userLibraries = {};
      PROFILE_IDS.forEach(id => { userLibraries[id] = saved[id].filter(mediaId => state.library.some(item => item.id === mediaId)); });
    } else {
      // Migration: keep the current browser's complete library with Alex, then give
      // the other demo profiles distinct starter interests rather than sharing one list.
      userLibraries = {
        alex: state.library.map(item => item.id),
        michael: state.library.filter(item => ['aot', 'arcane'].includes(item.id)).map(item => item.id),
        james: state.library.filter(item => ['onepiece', 'witcher'].includes(item.id)).map(item => item.id)
      };
      addSeedTitle('michael', 'Breaking Bad', 'TV show', 18);
      addSeedTitle('michael', 'Interstellar', 'Movie', 0);
      addSeedTitle('michael', 'Red Dead Redemption 2', 'Game', 3);
      addSeedTitle('james', 'Berserk', 'Manga', 120);
      addSeedTitle('james', 'Elden Ring', 'Game', 0);
      addSeedTitle('james', 'Death Note', 'Anime', 10);
      if (profiles.michael) profiles.michael.bio = 'Crime dramas · Thrillers · Cinema';
      if (profiles.james) profiles.james.bio = 'Manga fan · Fantasy · Challenging games';
      saveState();
    }
    PROFILE_IDS.forEach(id => { if (!Array.isArray(userLibraries[id])) userLibraries[id] = []; });
    saveUserLibraries();
  }
  initialisePersonalLibraries();

  function alreadyAdded(entry) {
    return activeLibraryItems().some(item => norm(item.title) === norm(entry.title) && item.kind === entry.kind);
  }
  function openCatalogModal() {
    const modal = document.getElementById('modal');
    const backdrop = document.getElementById('modalBackdrop');
    if (!modal || !backdrop) return;

    modal.innerHTML = `
      <div class="eyebrow">EXPAND YOUR LIBRARY</div>
      <h2>Find entertainment</h2>
      <p class="muted" style="font-size:11px;line-height:1.5;margin:-8px 0 14px">Start typing at least three letters. Choose a result to fill in its category and progress unit automatically.</p>
      <div class="field">
        <label for="ffCatalogSearch">Search the catalogue</label>
        <div class="ff-catalog-search"><input id="ffCatalogSearch" type="search" autocomplete="off" placeholder="Try che, att, bre, int…" aria-autocomplete="list" aria-controls="ffCatalogResults"></div>
        <div class="ff-catalog-results" id="ffCatalogResults" role="listbox"><div class="ff-catalog-message">Type at least 3 letters to see matching anime, shows, movies, manga, books, games and podcasts.</div></div>
      </div>
      <div class="ff-catalog-selected" id="ffCatalogSelected" hidden>
        <div class="ff-catalog-emoji" id="ffSelectedEmoji">🎬</div>
        <div class="ff-catalog-result-copy"><strong id="ffSelectedTitle"></strong><small id="ffSelectedMeta"></small></div>
        <button type="button" class="btn ghost" id="ffChangeSelection">Change</button>
      </div>
      <div class="ff-catalog-note">Catalogue totals are starting estimates. You can adjust the total before adding a title.</div>
      <form id="titleForm">
        <input type="hidden" name="title" id="ffTitleValue" required>
        <input type="hidden" name="kind" id="ffKindValue">
        <input type="hidden" name="unit" id="ffUnitValue">
        <div class="form-grid">
          <div class="field"><label for="ffTotal">Total units</label><input id="ffTotal" name="total" type="number" min="1" max="10000" value="12" required></div>
          <div class="field"><label for="ffProgress">Your current progress</label><input id="ffProgress" name="progress" type="number" min="0" max="10000" value="0" required></div>
        </div>
        <div class="ff-catalog-manual" id="ffManualFields" hidden>
          <div class="field"><label for="ffManualTitle">Title name</label><input id="ffManualTitle" type="text" maxlength="70" placeholder="Enter a title not found in the catalogue"></div>
          <div class="form-grid">
            <div class="field"><label for="ffManualKind">Category</label><select id="ffManualKind"><option>Anime</option><option>TV show</option><option>Movie</option><option>Manga</option><option>Book</option><option>Game</option><option>Podcast</option></select></div>
            <div class="field"><label for="ffManualUnit">Progress unit</label><select id="ffManualUnit"><option>Episode</option><option>Film</option><option>Chapter</option><option>Mission</option><option>Page</option><option>Quest</option><option>Part</option><option>Area</option><option>Day</option><option>Boss</option></select></div>
          </div>
        </div>
        <div class="ff-catalog-actions">
          <button type="button" class="btn ghost" id="ffManualToggle">Can’t find it? Add manually</button>
          <div style="display:flex;gap:8px"><button type="button" class="btn ghost" data-action="close-modal">Cancel</button><button type="submit" class="btn primary" id="ffAddTitle" disabled>Add to library</button></div>
        </div>
      </form>
    `;
    backdrop.classList.add('show');
    document.getElementById('ffCatalogSearch').focus();
  }

  function renderSuggestions(query) {
    const results = document.getElementById('ffCatalogResults');
    if (!results) return;
    const q = norm(query);
    if (q.length < 3) {
      results.innerHTML = '<div class="ff-catalog-message">Keep typing — enter at least 3 letters to search.</div>';
      return;
    }
    const matches = CATALOG
      .map((item, index) => ({ item, index, title: norm(item.title) }))
      .filter(entry => entry.title.includes(q))
      .sort((a, b) => {
        const aStarts = a.title.startsWith(q) ? 0 : 1;
        const bStarts = b.title.startsWith(q) ? 0 : 1;
        return aStarts - bStarts || a.item.title.localeCompare(b.item.title);
      })
      .slice(0, 12);
    if (!matches.length) {
      results.innerHTML = '<div class="ff-catalog-message">No matches found. You can add this title manually instead.</div>';
      return;
    }
    results.innerHTML = matches.map(({ item, index }) => {
      const exists = alreadyAdded(item);
      return `<button type="button" class="ff-catalog-result" data-catalog-index="${index}" role="option" ${exists ? 'disabled' : ''}>
        <span class="ff-catalog-emoji">${esc(item.emoji)}</span>
        <span class="ff-catalog-result-copy"><strong>${esc(item.title)}</strong><small>${esc(item.kind)} · ${Number(item.total).toLocaleString()} ${esc(item.unit.toLowerCase())}${item.total === 1 ? '' : 's'}</small></span>
        <span class="ff-catalog-result-status">${exists ? 'Already added' : '＋ Select'}</span>
      </button>`;
    }).join('');
  }

  function selectCatalogItem(item) {
    document.getElementById('ffTitleValue').value = item.title;
    document.getElementById('ffKindValue').value = item.kind;
    document.getElementById('ffUnitValue').value = item.unit;
    document.getElementById('ffTotal').value = item.total;
    document.getElementById('ffTotal').max = 10000;
    document.getElementById('ffProgress').value = 0;
    document.getElementById('ffProgress').max = item.total;
    document.getElementById('ffSelectedEmoji').textContent = item.emoji;
    document.getElementById('ffSelectedTitle').textContent = item.title;
    document.getElementById('ffSelectedMeta').textContent = `${item.kind} · ${item.unit} based tracking`;
    document.getElementById('ffCatalogSelected').hidden = false;
    document.getElementById('ffCatalogResults').innerHTML = '';
    document.getElementById('ffCatalogSearch').value = item.title;
    document.getElementById('ffManualFields').hidden = true;
    document.getElementById('ffManualToggle').textContent = 'Can’t find it? Add manually';
    document.getElementById('ffAddTitle').disabled = false;
    document.getElementById('ffProgress').focus();
  }

  function enableManualMode() {
    const panel = document.getElementById('ffManualFields');
    const isOpening = panel.hidden;
    panel.hidden = !isOpening;
    document.getElementById('ffManualToggle').textContent = isOpening ? 'Use catalogue instead' : 'Can’t find it? Add manually';
    document.getElementById('ffCatalogSelected').hidden = true;
    document.getElementById('ffTitleValue').value = '';
    document.getElementById('ffKindValue').value = '';
    document.getElementById('ffUnitValue').value = '';
    document.getElementById('ffAddTitle').disabled = true;
    if (isOpening) document.getElementById('ffManualTitle').focus();
  }

  // Render only the active demo profile's personal library. The shared catalogue
  // remains available for lookup, but adding a title does not add it for everyone.
  function renderPersonalLibrary() {
    const query = (document.getElementById('librarySearch')?.value || '').trim().toLowerCase();
    const items = activeLibraryItems().filter(item => (libraryFilter === 'all' || item.kind === libraryFilter) && item.title.toLowerCase().includes(query));
    const grid = document.getElementById('libraryGrid');
    if (grid) {
      grid.innerHTML = items.length ? items.map(item => {
        const progress = getProgress(activeUser(), item.id);
        const percent = Math.min(100, Math.round(progress / Math.max(1, item.total) * 100));
        return `<article class="media-card"><div class="cover ${esc(item.color || '')}">${esc(item.emoji || '🎬')}</div><div class="media-info"><strong>${esc(item.title)}</strong><small>${esc(item.kind)} · ${Number(item.total)} ${esc(String(item.unit).toLowerCase())} total</small><div class="bar"><span style="width:${percent}%"></span></div><small>${progress === 0 ? 'Not started' : `${esc(item.unit)} ${progress} / ${Number(item.total)}`} · ${percent}%</small><div class="media-controls" style="margin-top:8px"><button type="button" data-action="progress" data-media-id="${esc(item.id)}">Update progress</button><button type="button" data-action="remove-title" data-media-id="${esc(item.id)}">Remove</button></div></div></article>`;
      }).join('') : '<div class="empty" style="grid-column:1/-1">Your library is empty for this filter. Add a title to get started.</div>';
    }
    const count = document.getElementById('libraryCount');
    if (count) count.textContent = activeLibraryItems().length;
    document.querySelectorAll('[data-kind]').forEach(button => button.classList.toggle('active', button.dataset.kind === libraryFilter));
  }
  window.renderLibrary = renderPersonalLibrary;

  function renderPersonalShareOptions() {
    const select = document.getElementById('shareMedia');
    if (!select) return;
    const selected = select.value;
    const items = activeLibraryItems();
    select.innerHTML = items.length ? items.map(item => `<option value="${esc(item.id)}">${esc(item.title)} (${esc(item.kind)})</option>`).join('') : '<option value="">Add a title to your library first</option>';
    if (selected && items.some(item => item.id === selected)) select.value = selected;
    updateBoundaries();
  }
  window.renderShareOptions = renderPersonalShareOptions;

  const originalRenderProfile = window.renderProfile;
  if (typeof originalRenderProfile === 'function') {
    window.renderProfile = function () {
      originalRenderProfile();
      const count = document.getElementById('profileTitles');
      if (count) count.textContent = activeLibraryItems().length;
    };
  }

  // Add filters for the two supported categories not present in the original toolbar.
  const filters = document.getElementById('libraryFilters');
  if (filters) {
    [['Movie', 'Movies'], ['Podcast', 'Podcasts']].forEach(([kind, label]) => {
      if (!filters.querySelector(`[data-kind="${kind}"]`)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'filter ff-extra-filter';
        button.dataset.kind = kind;
        button.textContent = label;
        filters.appendChild(button);
      }
    });
  }

  // Intercept the existing Add a title button and use the searchable catalogue modal.
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'addTitleBtn') {
      event.preventDefault();
      event.stopImmediatePropagation();
      openCatalogModal();
      return;
    }
    if (button.dataset.action === 'remove-title') {
      event.preventDefault();
      event.stopImmediatePropagation();
      const mediaId = button.dataset.mediaId;
      const media = state.library.find(item => item.id === mediaId);
      if (!media || !activeLibraryIds().includes(mediaId)) return;
      if (!window.confirm(`Remove ${media.title} from ${activeProfile().name}'s library?`)) return;
      userLibraries[activeUser()] = activeLibraryIds().filter(id => id !== mediaId);
      if (state.progress[activeUser()]) delete state.progress[activeUser()][mediaId];
      saveUserLibraries(); saveState(); renderAll(); showToast(`${media.title} removed from your library.`);
      return;
    }
    if (button.id === 'resetBtn') {
      event.preventDefault(); event.stopImmediatePropagation();
      if (!window.confirm('Reset all FicFence demo data to its original state?')) return;
      state = createSeedState();
      userLibraries = { alex: state.library.map(item => item.id), michael: ['aot', 'arcane'], james: ['onepiece', 'witcher'] };
      addSeedTitle('michael', 'Breaking Bad', 'TV show', 18);
      addSeedTitle('michael', 'Interstellar', 'Movie', 0);
      addSeedTitle('michael', 'Red Dead Redemption 2', 'Game', 3);
      addSeedTitle('james', 'Berserk', 'Manga', 120);
      addSeedTitle('james', 'Elden Ring', 'Game', 0);
      addSeedTitle('james', 'Death Note', 'Anime', 10);
      saveUserLibraries(); saveState(); navigateTo('home'); showToast('Demo data reset.');
      return;
    }
    if (button.dataset.catalogIndex !== undefined) {
      const item = CATALOG[Number(button.dataset.catalogIndex)];
      if (item && !alreadyAdded(item)) selectCatalogItem(item);
      return;
    }
    if (button.id === 'ffManualToggle') { enableManualMode(); return; }
    if (button.id === 'ffChangeSelection') {
      document.getElementById('ffCatalogSelected').hidden = true;
      document.getElementById('ffTitleValue').value = '';
      document.getElementById('ffAddTitle').disabled = true;
      document.getElementById('ffCatalogSearch').focus();
      renderSuggestions(document.getElementById('ffCatalogSearch').value);
      return;
    }
  }, true);

  document.addEventListener('input', event => {
    if (event.target.id === 'ffCatalogSearch') renderSuggestions(event.target.value);
    if (event.target.id === 'ffManualTitle') {
      const value = event.target.value.trim();
      document.getElementById('ffTitleValue').value = value;
      document.getElementById('ffKindValue').value = document.getElementById('ffManualKind').value;
      document.getElementById('ffUnitValue').value = document.getElementById('ffManualUnit').value;
      document.getElementById('ffSelectedTitle').textContent = value;
      document.getElementById('ffSelectedMeta').textContent = `${document.getElementById('ffManualKind').value} · custom title`;
      document.getElementById('ffSelectedEmoji').textContent = '🎬';
      document.getElementById('ffCatalogSelected').hidden = !value;
      document.getElementById('ffAddTitle').disabled = !value;
    }
    if (event.target.id === 'ffTotal' || event.target.id === 'ffManualUnit') {
      const max = Math.max(1, Number(document.getElementById('ffTotal').value) || 1);
      document.getElementById('ffProgress').max = max;
      if (Number(document.getElementById('ffProgress').value) > max) document.getElementById('ffProgress').value = max;
    }
  });

  document.addEventListener('change', event => {
    if (event.target.id === 'ffManualKind') {
      const unitByKind = { 'Anime': 'Episode', 'TV show': 'Episode', 'Movie': 'Film', 'Manga': 'Chapter', 'Book': 'Chapter', 'Game': 'Mission', 'Podcast': 'Episode' };
      document.getElementById('ffManualUnit').value = unitByKind[event.target.value] || 'Episode';
      document.getElementById('ffKindValue').value = event.target.value;
      document.getElementById('ffUnitValue').value = document.getElementById('ffManualUnit').value;
      const title = document.getElementById('ffManualTitle').value.trim();
      document.getElementById('ffSelectedMeta').textContent = `${event.target.value} · custom title`;
      document.getElementById('ffSelectedTitle').textContent = title;
    }
    if (event.target.id === 'ffManualUnit') document.getElementById('ffUnitValue').value = event.target.value;
  });

  // Save a selected catalogue result using FicFence's existing data model.
  // This preserves the user's existing library, posts, likes, comments and progress.
  document.addEventListener('submit', event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== 'titleForm') return;
    event.preventDefault();
    event.stopImmediatePropagation();

    const data = new FormData(form);
    const title = String(data.get('title') || '').trim();
    const kind = String(data.get('kind') || '').trim();
    const unit = String(data.get('unit') || '').trim();
    const total = Math.max(1, Math.min(10000, Number(data.get('total')) || 1));
    const progress = Math.min(total, Math.max(0, Number(data.get('progress')) || 0));
    if (!title || !kind || !unit) { showToast('Choose a catalogue title or enter a custom title first.'); return; }
    if (alreadyAdded({ title, kind })) {
      showToast('That title is already in your personal library.');
      return;
    }
    const selectedCatalogItem = CATALOG.find(item => norm(item.title) === norm(title) && item.kind === kind);
    const media = getOrCreateCatalogEntry(selectedCatalogItem || { title, kind, total, unit, emoji: '🎬', color: '' });
    // Use the editable totals and unit chosen in the modal, while preserving the catalogue artwork.
    media.total = total; media.unit = unit; media.lastUpdatedAt = Date.now();
    if (!userLibraries[activeUser()]) userLibraries[activeUser()] = [];
    userLibraries[activeUser()].push(media.id);
    if (!state.progress[activeUser()]) state.progress[activeUser()] = {};
    state.progress[activeUser()][media.id] = progress;
    saveUserLibraries();
    saveState();
    closeModal();
    renderAll();
    navigateTo('library');
    showToast(`${title} added to ${activeProfile().name}'s library.`);
  }, true);

  // Keep the Home "Pick up where you left off" panel in sync with newly added titles.
  const originalRenderHome = window.renderHome;
  if (typeof originalRenderHome === 'function') {
    window.renderHome = function () {
      originalRenderHome();
      const container = document.getElementById('homeProgress');
      if (!container) return;
      const personalItems = activeLibraryItems();
      const libraryStat = document.getElementById('statLibrary');
      if (libraryStat) libraryStat.textContent = personalItems.length;
      const items = personalItems
        .map((item, index) => ({ item, index, progress: getProgress(activeUser(), item.id) }))
        .filter(entry => entry.progress < Number(entry.item.total || 1))
        .sort((a, b) => (Number(b.item.lastUpdatedAt || b.item.addedAt) || b.index) - (Number(a.item.lastUpdatedAt || a.item.addedAt) || a.index))
        .slice(0, 4);
      container.innerHTML = items.length ? items.map(({ item, progress }) => {
        const total = Math.max(1, Number(item.total) || 1);
        const percent = Math.min(100, Math.round(progress / total * 100));
        const status = progress === 0 ? 'Not started' : `${item.unit} ${progress} of ${total}`;
        return `<div class="progress-row"><div class="cover ${esc(item.color || '')}" style="width:37px;height:46px;font-size:17px">${esc(item.emoji || '🎬')}</div><div class="progress-title"><strong>${esc(item.title)}</strong><small>${esc(status)}</small><div class="bar"><span style="width:${percent}%"></span></div></div><span class="progress-pct">${percent}%</span></div>`;
      }).join('') : '<div class="empty">You’re all caught up. Add another title to keep tracking.</div>';
    };
  }

  // Mark the title as recently updated after progress is changed, without clearing user data.
  document.addEventListener('submit', event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== 'progressForm') return;
    const mediaId = form.dataset.mediaId;
    const item = state.library.find(entry => entry.id === mediaId);
    if (item) item.lastUpdatedAt = Date.now();
    // The existing application submit handler runs after this capture listener and saves progress.
  }, true);

  // Re-render once so the home progress panel and the extra library filters appear immediately.
  if (typeof renderAll === 'function') renderAll();
  console.info(`FicFence catalogue autocomplete loaded (${CATALOG.length} starter titles).`);
})();
