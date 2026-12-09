/* =========================================================
   CONFIGURAÇÃO
   ========================================================= */
const CONFIG = {
  START_GIFT: { candy: 0, ball: 5, ultra: 0, key: 1 },       // presente de boas-vindas, dado uma única vez ao começar
  TEST_MODE: false,                        // true = fase de testes: dá o TEST_GIFT (abaixo) no lugar do START_GIFT
  TEST_GIFT: { candy: 20, ball: 20, ultra: 5, key: 3 },
  ODDS: { comum: 60, incomum: 25, raro: 10, epico: 4, lendario: 1 },   // % por giro
  ULTRA_ODDS: { epico: 80, lendario: 20 },                             // % por giro no Ultra Gacha (só épico e lendário)
  BONUS: { MIN_TASKS: 2, EXTRA_BALL_AFTER: 2, ULTRA_MIN_TASKS: 4 },    // bônus por completar o dia
  AGENDA_OPEN_DAYS: [1, 2],                                            // dias em que a agenda fica aberta (0 = domingo ... 6 = sábado)
  STREAK: { TARGET: 7, REWARD: { ball: 7, key: 1 } },                  // sequência de dias com atividade
  BACKUP_REMINDER_DAYS: 14                                             // lembrete de exportar backup
};

const CATEGORIES = {
  obrigatoria: { label: 'Obrigatória',    color: '#e63946', icon: '❗', reward: 'candy' },
  casa:        { label: 'Tarefa de casa', color: '#f4a261', icon: '🏠', reward: 'ball'  },
  estudos:     { label: 'Estudos',        color: '#3a86ff', icon: '📚', reward: 'ball'  },
  lazer:       { label: 'Lazer',          color: '#9b5de5', icon: '🎮', reward: 'candy' },
  saude:       { label: 'Saúde',          color: '#2fa65a', icon: '💪', reward: 'ball'  }
};
const CAT_ORDER = Object.keys(CATEGORIES);
const REWARD_NAME = { candy: 'Doce Raro', ball: 'Pokébola', ultra: 'Ultra Bola', key: 'Chave' };
const REWARD_PLURAL = { candy: 'Doces Raros', ball: 'Pokébolas', ultra: 'Ultra Bolas', key: 'Chaves' };
const REWARD_FALLBACK = { candy: '🍬', ball: '🔴', ultra: '🟣', key: '🔑' };
// (ícones dos itens: ver ITEM_IMG, embutido acima)

const RARITIES = {
  comum:    { label: 'Comum',    color: '#9aa0a6', emoji: '⚪' },
  incomum:  { label: 'Incomum',  color: '#4caf50', emoji: '🟢' },
  raro:     { label: 'Raro',     color: '#3a86ff', emoji: '🔵' },
  epico:    { label: 'Épico',    color: '#9b5de5', emoji: '🟣' },
  lendario: { label: 'Lendário', color: '#ffc300', emoji: '🟡' }
};
const R_ORDER = ['comum', 'incomum', 'raro', 'epico', 'lendario'];

/* Raridades conforme o arquivo "Tabela Completa de Raridade dos Pokémon.md".
   Todos os números que não aparecem abaixo são Comuns. */
const RARITY_IDS = {
  incomum:  [1,2,4,5,7,8,25,30,31,33,34,37,58,64,67,75,93,104,105,117,121,128,140,141],
  raro:     [3,6,9,26,38,59,65,68,76,94,103,113,115,123,125,126,127,130],
  epico:    [131,133,134,135,136,137,142,143,147,148,149],
  lendario: [144,145,146,150,151]
};

const NAMES = ['Bulbasaur','Ivysaur','Venusaur','Charmander','Charmeleon','Charizard','Squirtle','Wartortle','Blastoise','Caterpie','Metapod','Butterfree','Weedle','Kakuna','Beedrill','Pidgey','Pidgeotto','Pidgeot','Rattata','Raticate','Spearow','Fearow','Ekans','Arbok','Pikachu','Raichu','Sandshrew','Sandslash','Nidoran♀','Nidorina','Nidoqueen','Nidoran♂','Nidorino','Nidoking','Clefairy','Clefable','Vulpix','Ninetales','Jigglypuff','Wigglytuff','Zubat','Golbat','Oddish','Gloom','Vileplume','Paras','Parasect','Venonat','Venomoth','Diglett','Dugtrio','Meowth','Persian','Psyduck','Golduck','Mankey','Primeape','Growlithe','Arcanine','Poliwag','Poliwhirl','Poliwrath','Abra','Kadabra','Alakazam','Machop','Machoke','Machamp','Bellsprout','Weepinbell','Victreebel','Tentacool','Tentacruel','Geodude','Graveler','Golem','Ponyta','Rapidash','Slowpoke','Slowbro','Magnemite','Magneton',"Farfetch'd",'Doduo','Dodrio','Seel','Dewgong','Grimer','Muk','Shellder','Cloyster','Gastly','Haunter','Gengar','Onix','Drowzee','Hypno','Krabby','Kingler','Voltorb','Electrode','Exeggcute','Exeggutor','Cubone','Marowak','Hitmonlee','Hitmonchan','Lickitung','Koffing','Weezing','Rhyhorn','Rhydon','Chansey','Tangela','Kangaskhan','Horsea','Seadra','Goldeen','Seaking','Staryu','Starmie','Mr. Mime','Scyther','Jynx','Electabuzz','Magmar','Pinsir','Tauros','Magikarp','Gyarados','Lapras','Ditto','Eevee','Vaporeon','Jolteon','Flareon','Porygon','Omanyte','Omastar','Kabuto','Kabutops','Aerodactyl','Snorlax','Articuno','Zapdos','Moltres','Dratini','Dragonair','Dragonite','Mewtwo','Mew'];

const RARITY_OF = {}, POOL = {};
R_ORDER.forEach(r => POOL[r] = []);
for (let i = 1; i <= 151; i++) RARITY_OF[i] = 'comum';
Object.entries(RARITY_IDS).forEach(([r, ids]) => ids.forEach(id => RARITY_OF[id] = r));
for (let i = 1; i <= 151; i++) POOL[RARITY_OF[i]].push(i);

const STARTERS = [1, 4, 7];

/* Evoluções e custos em Doces Raros, conforme "Tabela de Evoluções e Custos de Doces". */
const EVOLUTIONS = {1:[{to:2,cost:10}],2:[{to:3,cost:25}],4:[{to:5,cost:10}],5:[{to:6,cost:25}],7:[{to:8,cost:10}],8:[{to:9,cost:25}],10:[{to:11,cost:10}],11:[{to:12,cost:10}],13:[{to:14,cost:10}],14:[{to:15,cost:10}],16:[{to:17,cost:10}],17:[{to:18,cost:25}],19:[{to:20,cost:15}],21:[{to:22,cost:15}],23:[{to:24,cost:15}],25:[{to:26,cost:15}],27:[{to:28,cost:15}],29:[{to:30,cost:10}],30:[{to:31,cost:25}],32:[{to:33,cost:10}],33:[{to:34,cost:25}],35:[{to:36,cost:15}],37:[{to:38,cost:15}],39:[{to:40,cost:15}],41:[{to:42,cost:10}],43:[{to:44,cost:10}],44:[{to:45,cost:25}],46:[{to:47,cost:15}],48:[{to:49,cost:15}],50:[{to:51,cost:15}],52:[{to:53,cost:15}],54:[{to:55,cost:15}],56:[{to:57,cost:15}],58:[{to:59,cost:15}],60:[{to:61,cost:10}],61:[{to:62,cost:25}],63:[{to:64,cost:10}],64:[{to:65,cost:25}],66:[{to:67,cost:10}],67:[{to:68,cost:25}],69:[{to:70,cost:10}],70:[{to:71,cost:25}],72:[{to:73,cost:15}],74:[{to:75,cost:10}],75:[{to:76,cost:25}],77:[{to:78,cost:15}],79:[{to:80,cost:15}],81:[{to:82,cost:15}],84:[{to:85,cost:15}],86:[{to:87,cost:15}],88:[{to:89,cost:15}],90:[{to:91,cost:15}],92:[{to:93,cost:10}],93:[{to:94,cost:25}],96:[{to:97,cost:15}],98:[{to:99,cost:15}],100:[{to:101,cost:15}],102:[{to:103,cost:15}],104:[{to:105,cost:15}],109:[{to:110,cost:15}],111:[{to:112,cost:15}],116:[{to:117,cost:15}],118:[{to:119,cost:15}],120:[{to:121,cost:15}],129:[{to:130,cost:30}],133:[{to:134,cost:30},{to:135,cost:30},{to:136,cost:30}],138:[{to:139,cost:15}],140:[{to:141,cost:15}],147:[{to:148,cost:10}],148:[{to:149,cost:25}]};
const PRE_OF = {};
Object.entries(EVOLUTIONS).forEach(([from, opts]) => opts.forEach(o => { PRE_OF[o.to] = +from; }));

/* =========================================================
   BANCO DE DADOS LOCAL
   - IndexedDB (principal) + cópia no localStorage (reserva) + 1 snapshot por dia (7 dias)
   - o estado é um único objeto JSON; trocar por um servidor no futuro = reescrever este módulo
   ========================================================= */
const FILE_MODE = typeof location !== 'undefined' && location.protocol === 'file:';

const DB = {
  LS_KEY: 'questDiaria.v1',                  // mesma chave das versões anteriores (migração automática)
  IDB_NAME: 'quest-diaria', STORE: 'kv',
  SNAP_DAY: 'snap-day-', SNAP_BEFORE: 'snap-before-change', SNAP_KEEP: 7,
  ready: false, ok: true, idbOk: false, lsOk: true, persistent: null, recovered: null,
  _db: null, _queue: Promise.resolve(), _pending: null, _scheduled: false,

  _open() {
    return new Promise(resolve => {
      try {
        if (typeof indexedDB === 'undefined') return resolve(null);
        const rq = indexedDB.open(this.IDB_NAME, 1);
        rq.onupgradeneeded = () => rq.result.createObjectStore(this.STORE);
        rq.onsuccess = () => resolve(rq.result);
        rq.onerror = () => resolve(null);
        rq.onblocked = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  },
  _tx(mode, fn) {
    return new Promise((resolve, reject) => {
      try {
        const t = this._db.transaction(this.STORE, mode), rq = fn(t.objectStore(this.STORE));
        t.oncomplete = () => resolve(rq ? rq.result : undefined);
        t.onerror = () => reject(t.error); t.onabort = () => reject(t.error);
      } catch (e) { reject(e); }
    });
  },
  get(k) { return this._tx('readonly', st => st.get(k)); },
  put(k, v) { return this._tx('readwrite', st => st.put(v, k)); },
  del(k) { return this._tx('readwrite', st => st.delete(k)); },
  keys() { return this._tx('readonly', st => st.getAllKeys()).then(k => k || []); },
  _parse(raw) {
    if (!raw) return null;
    try { const o = JSON.parse(raw); return o && typeof o === 'object' ? o : null; } catch (e) { return null; }
  },

  /* carrega o estado: escolhe a cópia mais recente entre IndexedDB e localStorage; se nenhuma serve, usa o último snapshot */
  async init() {
    try {
      this._db = await this._open();
      this.idbOk = !!this._db;
      const cands = [];
      if (this.idbOk) {
        try { const s = this._parse(await this.get('state')); if (s) cands.push({ src: 'idb', s }); }
        catch (e) { console.error('IndexedDB: falha ao ler', e); this.idbOk = false; }
      }
      try { const s = this._parse(localStorage.getItem(this.LS_KEY)); if (s) cands.push({ src: 'ls', s }); }
      catch (e) { this.lsOk = false; }
      cands.sort((a, b) => ((b.s.savedAt || 0) - (a.s.savedAt || 0)) || (a.src === 'idb' ? -1 : 1));
      let pick = cands[0] || null;
      if (!pick && this.idbOk) {
        try {
          const ks = (await this.keys()).filter(k => k.startsWith(this.SNAP_DAY)).sort().reverse();
          for (const k of ks) { const s = this._parse(await this.get(k)); if (s && s.player) { pick = { src: 'snapshot', s }; this.recovered = k; break; } }
        } catch (e) { console.error('IndexedDB: falha ao ler snapshots', e); }
      }
      this.ok = this.idbOk || this.lsOk;
      if (pick) this.save(pick.s);               // deixa as duas cópias iguais (cura a que estava vazia ou antiga)
      return pick ? pick.s : null;
    } finally { this.ready = true; }
  },

  /* grava: o localStorage na hora (sobrevive até se a aba fechar agora) e o IndexedDB em seguida */
  save(s) {
    s.savedAt = Date.now();
    const json = JSON.stringify(s);
    try { localStorage.setItem(this.LS_KEY, json); this.lsOk = true; } catch (e) { this.lsOk = false; }
    if (this._db) {
      this._pending = json;
      if (!this._scheduled) { this._scheduled = true; this._queue = this._queue.then(() => this._flush()); }
    }
    this.ok = this.lsOk || this.idbOk;
    return this.ok;
  },
  async _flush() {
    this._scheduled = false;
    const json = this._pending; this._pending = null;
    if (json == null) return;
    try { await this.put('state', json); this.idbOk = true; }
    catch (e) { console.error('IndexedDB: falha ao salvar', e); this.idbOk = false; this.ok = this.lsOk; }
  },
  clear() {                                    // apaga tudo (inclui snapshots)
    this._pending = null;
    try { localStorage.removeItem(this.LS_KEY); } catch (e) {}
    if (this._db) this._queue = this._queue.then(() => this._tx('readwrite', st => st.clear())).catch(() => {});
    return this._queue;
  },

  /* snapshots: "início do dia" (1 por dia, guarda 7) e "antes da última troca de dados" (importar/restaurar) */
  async snapshotToday(s) {
    if (!this._db || !s.player) return;
    const k = this.SNAP_DAY + todayKey();
    if (await this.get(k)) return;
    await this.put(k, JSON.stringify(s));
    const days = (await this.keys()).filter(x => x.startsWith(this.SNAP_DAY)).sort().reverse();
    for (const old of days.slice(this.SNAP_KEEP)) await this.del(old);
  },
  async snapshotBefore(s) { if (this._db && s.player) await this.put(this.SNAP_BEFORE, JSON.stringify(s)); },
  async listSnapshots() {
    if (!this._db) return [];
    const ks = await this.keys();
    const days = ks.filter(k => k.startsWith(this.SNAP_DAY)).sort().reverse()
      .map(k => ({ key: k, label: 'Início do dia ' + fmtBR(k.slice(this.SNAP_DAY.length)) }));
    return (ks.includes(this.SNAP_BEFORE) ? [{ key: this.SNAP_BEFORE, label: 'Antes da última troca de dados' }] : []).concat(days);
  },
  async readSnapshot(k) { try { const s = this._parse(await this.get(k)); return s && s.player ? s : null; } catch (e) { return null; } },

  /* pede ao navegador para não apagar estes dados automaticamente */
  async requestPersist() {
    try {
      if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) {
        this.persistent = (await navigator.storage.persisted()) || (await navigator.storage.persist());
      }
    } catch (e) {}
  }
};

function newState() {
  return { version: 4, player: null, inventory: { candy: 0, ball: 0, ultra: 0, key: 0 }, collection: {}, activities: [], completions: {}, dayBonus: {}, streakClaims: {}, agendaUnlock: null, lastExport: null, flags: {}, pulls: 0 };
}
function normalize(raw) {
  const s = Object.assign(newState(), raw || {});
  s.inventory = Object.assign({ candy: 0, ball: 0, ultra: 0, key: 0 }, s.inventory || {});
  s.collection = s.collection || {};
  s.activities = Array.isArray(s.activities) ? s.activities : [];
  s.completions = s.completions || {};
  s.dayBonus = s.dayBonus || {};
  s.flags = s.flags || {};
  s.streakClaims = s.streakClaims || {};
  s.agendaUnlock = s.agendaUnlock || null;
  s.version = 4;
  return s;
}
let state = newState();                         // preenchido por boot(), depois que o banco de dados é lido
function persist() { if (!DB.save(state)) toast('⚠ Não consegui salvar os dados neste navegador!'); }

/* =========================================================
   DATAS (sempre no fuso local do aparelho)
   ========================================================= */
const pad = n => String(n).padStart(2, '0');
const toKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12, 0, 0); };
const todayKey = () => toKey(new Date());
const addDays = (k, n) => { const d = fromKey(k); d.setDate(d.getDate() + n); return toKey(d); };
const weekday = k => fromKey(k).getDay();               // 0 = domingo
const mondayOf = k => addDays(k, -((weekday(k) + 6) % 7));
const fmtBR = k => { const [y, m, d] = k.split('-'); return `${d}/${m}/${y}`; };
const fmtShort = k => { const [, m, d] = k.split('-'); return `${d}/${m}`; };
const WD_FULL = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const WD_ABBR = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* =========================================================
   UTILIDADES
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const pad3 = n => String(n).padStart(3, '0');
const app = $('#app');

const ui = {
  tab: 'hoje', today: todayKey(), viewDate: todayKey(), weekStart: mondayOf(todayKey()),
  gachaTab: 'machine', dexFilter: 'all', busy: false, starter: null
};

let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
}

const spriteURL = id => SPRITES[id] || '';
function sprite(id, cls = '', sil = false) {
  return `<img class="sprite ${cls} ${sil ? 'sil' : ''}" data-id="${id}" src="${spriteURL(id)}" alt="${sil ? '?' : esc(NAMES[id - 1])}" loading="lazy">`;
}
function spriteFail(img) {
  const s = document.createElement('span');
  s.className = img.className + ' sprite-fb';
  s.textContent = '#' + pad3(img.dataset.id);
  img.replaceWith(s);
}
function itemIcon(type) {
  return `<img class="ico" src="${ITEM_IMG[type]}" alt="${REWARD_NAME[type]}" data-fb="${REWARD_FALLBACK[type]}">`;
}
function iconFail(img, fb) { img.replaceWith(document.createTextNode(fb)); }
/* Um único ouvinte trata imagens que falham (a política de segurança do app não permite onerror="" no HTML).
   O evento "error" não sobe na árvore, por isso o ouvinte usa a fase de captura. */
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('error', ev => {
    const img = ev.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.classList.contains('sprite')) spriteFail(img);
    else if (img.dataset && img.dataset.fb) iconFail(img, img.dataset.fb);
  }, true);
}

/* =========================================================
   MODAL
   ========================================================= */
let modalOnClose = null;
function openModal(html, opts = {}) {
  const m = $('#modal');
  m.innerHTML = `<div class="modal-card box ${opts.wide ? 'wide' : ''}">${html}</div>`;
  m.classList.add('open');
  modalOnClose = opts.onClose || null;
}
function closeModal() {
  const m = $('#modal'); m.classList.remove('open'); m.innerHTML = '';
  const cb = modalOnClose; modalOnClose = null; if (cb) cb();
}
function askChoice(title, text, buttons) {
  openModal(`<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="btnrow">${
    buttons.map((b, i) => `<button class="btn ${b.cls || 'alt'}" data-choice="${i}">${esc(b.label)}</button>`).join('')
  }</div>`);
  $$('[data-choice]', $('#modal')).forEach(el => el.onclick = () => {
    const b = buttons[+el.dataset.choice]; closeModal(); if (b.fn) b.fn();
  });
}
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal').classList.contains('open')) closeModal(); });

/* =========================================================
   LÓGICA DE ATIVIDADES
   ========================================================= */
function occursOn(a, k) {
  if (a.skip && a.skip.includes(k)) return false;
  if (!a.recurring) return a.date === k;
  if (k < a.date) return false;
  if (a.until && k > a.until) return false;
  return weekday(k) === weekday(a.date);       // recorrência semanal no dia da semana da data inicial
}
const compKey = (k, id) => `${k}|${id}`;
const getComp = (k, id) => state.completions[compKey(k, id)];
function itemsFor(k) {
  const items = state.activities.filter(a => occursOn(a, k))
    .map(a => ({ id: a.id, title: a.title, category: a.category, recurring: a.recurring, orphan: false }));
  const ids = new Set(items.map(i => i.id));
  Object.values(state.completions).forEach(c => {          // atividades já excluídas continuam no histórico
    if (c.date === k && !ids.has(c.actId) && (c.done || c.note))
      items.push({ id: c.actId, title: c.title, category: c.category, recurring: false, orphan: true });
  });
  items.sort((a, b) => CAT_ORDER.indexOf(a.category) - CAT_ORDER.indexOf(b.category) || a.title.localeCompare(b.title, 'pt-BR'));
  return items;
}

/* migrações simples de saves antigos */
function applyMigrations() {
  if (!state.player) return;
  if (CONFIG.TEST_MODE && !state.flags.ultraTestGift) {          // v0.2: presente de teste de Ultra Bolas (uma única vez)
    state.inventory.ultra += CONFIG.TEST_GIFT.ultra || 0;
    state.flags.ultraTestGift = true;
    persist();
  }
  if (CONFIG.TEST_MODE && !state.flags.keyTestGift) {            // v0.3: presente de teste de Chaves (uma única vez)
    state.inventory.key += CONFIG.TEST_GIFT.key || 0;
    state.flags.keyTestGift = true;
    persist();
  }
}

/* bônus por completar todas as tarefas do dia
   - 1 tarefa: nenhum
   - 2 a 3 tarefas: repete as recompensas de cada tarefa + 1 pokébola extra por tarefa acima da segunda
   - 4+ tarefas: somente 1 Ultra Bola (nada além disso) */
function dayBonusFor(items) {
  const B = CONFIG.BONUS, n = items.length;
  if (n < B.MIN_TASKS) return null;
  if (n >= B.ULTRA_MIN_TASKS) return { ultra: 1 };
  const b = { candy: 0, ball: 0 };
  items.forEach(i => { b[CATEGORIES[i.category].reward]++; });
  b.ball += Math.max(0, n - B.EXTRA_BALL_AFTER);
  Object.keys(b).forEach(t => { if (!b[t]) delete b[t]; });
  return Object.keys(b).length ? b : null;
}
function rewardChips(b) {
  return `<span class="tags rc">${['candy', 'ball', 'ultra', 'key'].filter(t => b[t] > 0).map(t =>
    `<span class="tag rw">${itemIcon(t)} ${b[t]} ${b[t] > 1 ? REWARD_PLURAL[t] : REWARD_NAME[t]}</span>`).join('')}</span>`;
}
function bonusInfoHTML(k, items, isToday, doneN) {
  const got = state.dayBonus[k], B = CONFIG.BONUS, n = items.length;
  if (got) return `<div class="bonus">🎁 Bônus do dia completo: ${rewardChips(got.granted)}</div>`;
  if (!isToday) return '';
  if (n < B.MIN_TASKS) return `<div class="bonus muted">🎁 Com ${B.MIN_TASKS} ou mais tarefas no dia, completar tudo rende um bônus.</div>`;
  if (doneN === n) return '';
  const b = dayBonusFor(items);
  const extra = n < B.ULTRA_MIN_TASKS
    ? `<div class="muted">Com ${B.ULTRA_MIN_TASKS} ou mais tarefas, completar tudo rende 1 Ultra Bola, no lugar desse bônus.</div>`
    : '';
  return `<div class="bonus">🎁 Complete tudo e ganhe: ${rewardChips(b)}${extra}</div>`;
}
/* sequência: dias seguidos com pelo menos 1 tarefa concluída. Calculada a partir do histórico,
   então desfazer a única tarefa do dia desfaz o ponto (e a recompensa, se ainda não foi gasta). */
function streakInfo() {
  const days = new Set();
  Object.values(state.completions).forEach(c => { if (c.done) days.add(c.date); });
  const t = todayKey(), y = addDays(t, -1);
  const lastClaim = Object.keys(state.streakClaims).sort().pop() || '';
  const end = days.has(t) ? t : days.has(y) ? y : null;     // passou um dia inteiro sem atividade: sequência quebrada
  let count = 0;
  if (end) { let d = end; while (days.has(d) && d > lastClaim) { count++; d = addDays(d, -1); } }
  return { count, doneToday: days.has(t) };
}
function streakHTML() {
  const T = CONFIG.STREAK.TARGET, info = streakInfo(), claimed = !!state.streakClaims[todayKey()];
  const pips = Array.from({ length: T }, (_, i) => `<span class="pip ${i < info.count ? 'on' : ''}"></span>`).join('');
  const msg = claimed ? '🎉 Sequência completa! Recompensa recebida. Amanhã começa uma nova.'
    : info.count === 0 ? 'Conclua uma tarefa hoje para começar uma sequência.'
    : !info.doneToday ? 'Conclua uma tarefa hoje para manter a sequência!'
    : 'Sequência de hoje garantida. Volte amanhã!';
  return `<div class="box streak"><div class="srow"><b>🔥 Sequência</b><span class="pips">${pips}</span><b>${info.count}/${T}</b></div>
    <div class="muted">${msg}</div><div class="muted">No ${T}º dia seguido: ${rewardChips(CONFIG.STREAK.REWARD)}</div></div>`;
}

function showCelebration(parts) {
  const T = CONFIG.STREAK.TARGET;
  openModal(`<div class="reveal">${parts.map(p => p.kind === 'streak'
    ? `<div class="r-banner" style="--rc:#e63946">🔥 SEQUÊNCIA DE ${T} DIAS! 🔥</div>
       <p style="margin-top:12px">Você concluiu tarefas ${T} dias seguidos! Recompensa:</p>
       <div class="tags" style="justify-content:center">${rewardChips(p.granted)}</div>`
    : `<div class="r-banner" style="--rc:#2fa65a">🎉 DIA COMPLETO! 🎉</div>
       <p style="margin-top:12px">Você concluiu as ${p.n} tarefas de hoje e ganhou um bônus:</p>
       <div class="tags" style="justify-content:center">${rewardChips(p.granted)}</div>`).join('<hr class="dash">')}
    <div class="btnrow" style="justify-content:center"><button class="btn green" data-act="close-modal">OK</button></div></div>`);
}

function toggleTask(k, id) {
  if (k !== todayKey()) return toast('Só dá para concluir tarefas do dia de hoje.');
  const it = itemsFor(k).find(i => i.id === id); if (!it) return;
  let c = getComp(k, id);
  if (c && c.done) {                                       // desfazer (devolve também bônus do dia e prêmio de sequência, se dependerem desta tarefa)
    const need = { candy: 0, ball: 0, ultra: 0, key: 0 };
    const add = g => Object.entries(g).forEach(([t, n]) => { need[t] += n; });
    if (c.reward) need[c.reward]++;
    const db = state.dayBonus[k]; if (db) add(db.granted);
    const sc = state.streakClaims[k];
    const otherDone = Object.values(state.completions).some(x => x.date === k && x.done && x.actId !== id);
    const revokeStreak = !!sc && !otherDone;
    if (revokeStreak) add(sc.granted);
    if (Object.keys(need).some(t => state.inventory[t] < need[t]))
      return toast((db || revokeStreak) ? 'Você já gastou parte das recompensas (bônus do dia ou sequência), então não dá para desfazer.'
                                        : 'Você já gastou essa recompensa, então não dá para desfazer.');
    Object.keys(need).forEach(t => { state.inventory[t] -= need[t]; });
    delete state.dayBonus[k];
    if (revokeStreak) delete state.streakClaims[k];
    c.done = false; c.reward = null; c.doneAt = null;
    persist(); render();
    return;
  }
  const reward = CATEGORIES[it.category].reward;           // concluir
  c = c || { actId: id, date: k, note: '' };
  Object.assign(c, { title: it.title, category: it.category, done: true, doneAt: new Date().toISOString(), reward });
  state.completions[compKey(k, id)] = c;
  state.inventory[reward]++;
  toast(`+1 ${REWARD_NAME[reward]}!`);
  const parts = [];
  const info = streakInfo();                               // sequência
  if (info.count >= CONFIG.STREAK.TARGET && !state.streakClaims[k]) {
    const g = Object.assign({}, CONFIG.STREAK.REWARD);
    Object.entries(g).forEach(([t, n]) => { state.inventory[t] += n; });
    state.streakClaims[k] = { granted: g, at: new Date().toISOString() };
    parts.push({ kind: 'streak', granted: g });
  }
  const items = itemsFor(k);                               // bônus do dia
  if (!state.dayBonus[k] && items.every(i => { const x = getComp(k, i.id); return x && x.done; })) {
    const bonus = dayBonusFor(items);
    if (bonus) {
      Object.entries(bonus).forEach(([t, n]) => { state.inventory[t] += n; });
      state.dayBonus[k] = { granted: bonus, at: new Date().toISOString() };
      parts.push({ kind: 'bonus', granted: bonus, n: items.length });
    }
  }
  persist(); render();
  if (parts.length) showCelebration(parts);
}

function saveNote(k, id, text) {
  const it = itemsFor(k).find(i => i.id === id); if (!it) return;
  let c = getComp(k, id);
  if (!c) c = state.completions[compKey(k, id)] = { actId: id, date: k, title: it.title, category: it.category, done: false, note: '' };
  c.note = text;
  if (!c.done && !text.trim()) delete state.completions[compKey(k, id)];
  persist();
}

/* agenda: aberta só em dias de planejamento; nos outros, só com uma Chave (vale até o fim do dia) */
function agendaOpenToday() { return CONFIG.AGENDA_OPEN_DAYS.includes(weekday(todayKey())); }
function agendaUnlocked() { return agendaOpenToday() || state.agendaUnlock === todayKey(); }
function canEditAgenda() {
  if (agendaUnlocked()) return true;
  closeModal(); render();
  toast('🔒 A agenda trancou. Use uma Chave para editar.');
  return false;
}
function spendKey(next) {
  if (agendaUnlocked()) { if (next) next(); return; }
  if (state.inventory.key < 1) return toast('Você não tem Chaves.');
  state.inventory.key--; state.agendaUnlock = todayKey();
  persist(); render();
  toast('🔑 Agenda destrancada até o fim do dia!');
  if (next) next();
}
function requireAgenda(next) {
  if (agendaUnlocked()) return next();
  const k = state.inventory.key;
  if (k < 1) return askChoice('🔒 Agenda trancada',
    'A agenda só pode ser editada na segunda e na terça. Para editar em outro dia você precisa de uma Chave, e você não tem nenhuma. Ganhe Chaves completando uma sequência de 7 dias.',
    [{ label: 'OK' }]);
  askChoice('🔒 Agenda trancada',
    `A agenda só pode ser editada na segunda e na terça. Usar 1 Chave para destrancá-la até o fim de hoje? Você tem ${k}.`,
    [{ label: 'Usar Chave', cls: 'green', fn: () => spendKey(next) }, { label: 'Cancelar' }]);
}
function agendaBannerHTML() {
  if (agendaOpenToday()) return '<div class="banner">✏️ Hoje é dia de planejar: a agenda está aberta (segunda e terça).</div>';
  if (agendaUnlocked()) return '<div class="banner">🔑 Agenda destrancada até o fim de hoje.</div>';
  return `<div class="banner">🔒 Agenda trancada: só pode ser editada na segunda e na terça. <button class="mini" data-act="unlock-agenda">Usar Chave (${state.inventory.key})</button></div>`;
}

/* formulário de atividade */
function openActivityForm({ id = null, date = null } = {}) {
  const a = id ? state.activities.find(x => x.id === id) : null;
  const baseDate = a ? a.date : (date || ui.today);
  openModal(`
    <h2>${a ? 'Editar atividade' : 'Nova atividade'}</h2>
    <label>Nome<input type="text" id="f-title" maxlength="60" value="${a ? esc(a.title) : ''}" placeholder="Ex.: Estudar Música"></label>
    <label>Classe<select id="f-cat">${CAT_ORDER.map(c =>
      `<option value="${c}" ${a && a.category === c ? 'selected' : ''}>${CATEGORIES[c].icon} ${CATEGORIES[c].label}</option>`).join('')}</select></label>
    <div id="f-reward" class="muted" style="margin-top:4px"></div>
    <label>${a && a.recurring ? 'Data de início da série' : 'Data'}<input type="date" id="f-date" value="${baseDate}"></label>
    <label class="chk"><input type="checkbox" id="f-rec" ${a && a.recurring ? 'checked' : ''}>
      <span>🔁 Repetir toda <b id="f-recday"></b></span></label>
    ${a && a.recurring ? '<div class="muted" style="margin-top:6px">As alterações valem para toda a série.</div>' : ''}
    <div class="btnrow">
      <button class="btn green" id="f-save">Salvar</button>
      <button class="btn alt" id="f-cancel">Cancelar</button>
      ${a ? '<button class="btn danger" id="f-del">Excluir</button>' : ''}
    </div>`);
  const upd = () => {
    const d = $('#f-date').value;
    if (d) $('#f-recday').textContent = WD_FULL[weekday(d)];
    const r = CATEGORIES[$('#f-cat').value].reward;
    $('#f-reward').innerHTML = `Recompensa: ${itemIcon(r)} 1 ${REWARD_NAME[r]}`;
  };
  $('#f-date').oninput = upd; $('#f-cat').onchange = upd; upd();
  $('#f-cancel').onclick = closeModal;
  $('#f-save').onclick = () => saveActivity(id);
  if (a) $('#f-del').onclick = () => { closeModal(); deleteFlow(id, date || ui.today); };
  setTimeout(() => $('#f-title') && $('#f-title').focus(), 50);
}
function saveActivity(id) {
  if (!canEditAgenda()) return;
  const title = $('#f-title').value.trim(), category = $('#f-cat').value, date = $('#f-date').value, recurring = $('#f-rec').checked;
  if (!title) return toast('Dê um nome à atividade.');
  if (!date) return toast('Escolha uma data.');
  if (id) {
    const a = state.activities.find(x => x.id === id);
    Object.assign(a, { title, category, date, recurring });
    if (!recurring) { a.skip = []; a.until = null; }
    else if (a.until && a.until < date) a.until = null;
  } else {
    state.activities.push({ id: uid(), title, category, date, recurring, skip: [], until: null, createdAt: new Date().toISOString() });
  }
  persist(); closeModal();
  ui.weekStart = mondayOf(date);
  toast('Atividade salva!');
  render();
}
function removeActivity(id) { if (!canEditAgenda()) return; state.activities = state.activities.filter(a => a.id !== id); persist(); render(); }
function deleteFlow(id, occDate) {
  if (!canEditAgenda()) return;
  const a = state.activities.find(x => x.id === id); if (!a) return;
  if (!a.recurring) {
    askChoice('Excluir atividade', `Excluir "${a.title}"?`, [
      { label: 'Excluir', cls: 'danger', fn: () => removeActivity(id) }, { label: 'Cancelar' }]);
  } else {
    askChoice('Excluir atividade recorrente', `"${a.title}" se repete toda ${WD_FULL[weekday(a.date)]}. O que excluir?`, [
      { label: `Só ${fmtShort(occDate)}`, cls: 'danger', fn: () => { if (!canEditAgenda()) return; a.skip = a.skip || []; a.skip.push(occDate); persist(); render(); } },
      { label: 'Este dia e os próximos', cls: 'danger', fn: () => {
          if (!canEditAgenda()) return;
          const prev = addDays(occDate, -1);
          if (prev < a.date) removeActivity(id); else { a.until = prev; persist(); render(); }
      } },
      { label: 'Cancelar' }]);
  }
}

/* =========================================================
   TELAS
   ========================================================= */
function headerHTML() {
  const p = state.player, t = ui.today;
  return `<header class="hdr box">
    <div class="who">${sprite(p.starter, 'sm')}<div>
      <div class="pname">${esc(p.name)}</div>
      <div class="pdate">${cap(WD_FULL[weekday(t)])}, ${fmtBR(t)}</div></div></div>
    <div class="wallet">
      <span class="coin" title="Doces Raros">${itemIcon('candy')}<b data-cnt="candy">${state.inventory.candy}</b></span>
      <span class="coin" title="Pokébolas">${itemIcon('ball')}<b data-cnt="ball">${state.inventory.ball}</b></span>
      <span class="coin" title="Ultra Bolas">${itemIcon('ultra')}<b data-cnt="ultra">${state.inventory.ultra}</b></span>
      <span class="coin" title="Chaves">${itemIcon('key')}<b data-cnt="key">${state.inventory.key}</b></span>
    </div>
    <button class="mini" data-act="settings" title="Configurações">⚙</button>
  </header>`;
}
function navHTML() {
  const b = (t, l) => `<button class="${ui.tab === t ? 'on' : ''}" data-act="tab" data-tab="${t}">${l}</button>`;
  return `<nav class="nav">${b('agenda', '📅 AGENDA')}${b('hoje', '✅ HOJE')}${b('gacha', '🎰 GACHA')}</nav>`;
}
function updateCounters() {
  $$('[data-cnt]').forEach(el => el.textContent = state.inventory[el.dataset.cnt]);
}

/* --- Tela 1: Agenda --- */
function viewAgenda() {
  const days = Array.from({ length: 7 }, (_, i) => addDays(ui.weekStart, i));
  const t = ui.today;
  const cards = days.map(k => {
    const acts = state.activities.filter(a => occursOn(a, k))
      .sort((a, b) => CAT_ORDER.indexOf(a.category) - CAT_ORDER.indexOf(b.category) || a.title.localeCompare(b.title, 'pt-BR'));
    return `<section class="day box ${k === t ? 'today' : ''}">
      <div class="day-h"><div>${WD_ABBR[weekday(k)].toUpperCase()}<small>${fmtShort(k)}</small></div>
        <button class="mini" data-act="add-on" data-date="${k}" title="Adicionar neste dia">+</button></div>
      ${acts.map(a => {
        const c = getComp(k, a.id);
        return `<button class="chip ${c && c.done ? 'done' : ''}" style="--c:${CATEGORIES[a.category].color}" data-act="edit" data-id="${a.id}" data-date="${k}">
          <span>${CATEGORIES[a.category].icon}</span><span class="ct">${esc(a.title)}</span>${a.recurring ? '<span title="Recorrente">🔁</span>' : ''}${c && c.done ? '<span>✔</span>' : ''}</button>`;
      }).join('') || '<div class="muted" style="margin-top:8px">—</div>'}
    </section>`;
  }).join('');
  return `<div class="bar">
      <button class="mini" data-act="week-prev">◀</button>
      <div class="title">${fmtShort(days[0])} – ${fmtShort(days[6])}/${days[6].slice(0, 4)}</div>
      <button class="mini" data-act="week-next">▶</button>
      <button class="mini" data-act="week-today">Hoje</button>
      <button class="btn" data-act="add">${agendaUnlocked() ? '' : '🔒 '}+ Nova atividade</button>
    </div>
    ${agendaBannerHTML()}
    <div class="week">${cards}</div>
    <div class="legend">${CAT_ORDER.map(c => `<span style="--c:${CATEGORIES[c].color}"><span class="dot"></span>${CATEGORIES[c].label}</span>`).join('')}</div>`;
}

/* --- Tela 2: Hoje / histórico --- */
function viewToday() {
  const k = ui.viewDate, t = ui.today;
  const items = itemsFor(k);
  const isToday = k === t, isPast = k < t;
  const label = k === t ? 'Hoje' : k === addDays(t, -1) ? 'Ontem' : k === addDays(t, 1) ? 'Amanhã' : cap(WD_ABBR[weekday(k)]);
  const doneN = items.filter(i => { const c = getComp(k, i.id); return c && c.done; }).length;
  const pct = items.length ? Math.round(doneN / items.length * 100) : 0;
  const tasks = items.map(i => {
    const c = getComp(k, i.id), done = !!(c && c.done), cat = CATEGORIES[i.category] || CATEGORIES.casa;
    const rw = (c && c.reward) || cat.reward;
    const note = c ? c.note : '';
    return `<article class="task box ${done ? 'done' : ''}" style="--c:${cat.color}">
      <button class="check" data-act="toggle" data-id="${i.id}" data-date="${k}" ${isToday ? '' : 'disabled'} aria-pressed="${done}" title="${done ? 'Desfazer' : 'Concluir'}">${done ? '✔' : ''}</button>
      <div class="task-main">
        <div class="task-title">${esc(i.title)} ${i.recurring ? '🔁' : ''}</div>
        <div class="tags"><span class="tag">${cat.icon} ${cat.label}</span>
          <span class="tag rw">${done ? 'Ganhou' : 'Recompensa'}: ${itemIcon(rw)} 1 ${REWARD_NAME[rw]}</span></div>
        ${isToday
          ? `<textarea class="note" data-id="${i.id}" data-date="${k}" placeholder="Observações do dia...">${esc(note || '')}</textarea>`
          : (note ? `<div class="note-ro">${esc(note)}</div>` : '')}
      </div></article>`;
  }).join('');
  return `<div class="bar">
      <button class="mini" data-act="day-prev">◀</button>
      <div class="title">${label}<br><span style="font-family:var(--txt);font-size:20px">${cap(WD_FULL[weekday(k)])}, ${fmtBR(k)}</span></div>
      <button class="mini" data-act="day-next">▶</button>
      ${isToday ? '' : '<button class="mini" data-act="day-today">Hoje</button>'}
    </div>
    ${isPast ? '<div class="banner">📖 Histórico: somente leitura.</div>' : ''}
    ${!isToday && !isPast ? '<div class="banner">🔮 Dia futuro: dá para concluir só no próprio dia.</div>' : ''}
    ${isToday ? streakHTML() : ''}
    ${items.length ? `<div class="box" style="margin-bottom:12px"><div>${doneN} de ${items.length} concluída${items.length > 1 ? 's' : ''}${doneN === items.length ? ' 🎉' : ''}</div>
       <div class="progress"><i style="width:${pct}%"></i></div>${bonusInfoHTML(k, items, isToday, doneN)}</div>` : ''}
    ${tasks || `<div class="box" style="text-align:center"><p>Nenhuma atividade neste dia.</p>
       <button class="btn" data-act="add-on" data-date="${k}">+ Criar atividade</button></div>`}`;
}

/* --- Tela 3: Gacha + Coleção --- */
const MACHINES = {
  normal: { title: 'Trocar Pokébolas', currency: 'ball',  odds: () => CONFIG.ODDS },
  ultra:  { title: 'Ultra Gacha',      currency: 'ultra', odds: () => CONFIG.ULTRA_ODDS }
};
function viewGacha() {
  const t = ui.gachaTab;
  const sub = `<div class="subtabs">
      <button class="btn ${t === 'machine' ? 'sel' : ''}" data-act="gacha-sub" data-sub="machine">🎰 Máquina</button>
      <button class="btn ${t === 'ultra' ? 'sel' : ''}" data-act="gacha-sub" data-sub="ultra">🌟 Ultra Gacha</button>
      <button class="btn ${t === 'dex' ? 'sel' : ''}" data-act="gacha-sub" data-sub="dex">📖 Coleção ${Object.keys(state.collection).length}/151</button></div>`;
  return sub + (t === 'dex' ? dexHTML() : machineHTML(t === 'ultra' ? 'ultra' : 'normal'));
}
function machineHTML(mk) {
  const M = MACHINES[mk], cur = M.currency, b = state.inventory[cur], odds = M.odds();
  const rs = R_ORDER.filter(r => odds[r] > 0), total = rs.reduce((s, r) => s + odds[r], 0);
  const palette = mk === 'ultra'
    ? [['#9b5de5', 8, 70], ['#ffc300', 52, 96], ['#ffffff', 100, 64], ['#ffc300', 146, 98], ['#9b5de5', 180, 66], ['#ffc300', 30, 30], ['#c9a8ff', 120, 22]]
    : [['#e63946', 8, 70], ['#3a86ff', 52, 96], ['#ffc300', 100, 64], ['#2fa65a', 146, 98], ['#9b5de5', 180, 66], ['#f4a261', 30, 30], ['#ff7aa2', 120, 22]];
  const caps = palette.map(([c, x, y]) => `<div class="cap" style="--cc:${c};left:${x}px;top:${y}px"></div>`).join('');
  const label = n => `(${n} ${n === 1 ? REWARD_NAME[cur] : REWARD_PLURAL[cur]})`;
  const note = mk === 'ultra'
    ? `Aqui só saem Pokémon Épicos e Lendários. Ganhe Ultra Bolas completando todas as tarefas de um dia com ${CONFIG.BONUS.ULTRA_MIN_TASKS} ou mais tarefas.`
    : 'Doces Raros servem para evoluir Pokémon: toque em um Pokémon na Coleção.';
  return `<div class="stage">
    <div class="machine ${mk}"><div class="dome">${caps}</div>
      <div class="mbody"><div class="knob"></div><div class="slot"></div></div><div class="feet"></div></div>
    <div class="panel box">
      <h3>${M.title}</h3>
      <div style="margin-bottom:8px">Você tem ${itemIcon(cur)} <b data-cnt="${cur}">${b}</b> ${b === 1 ? REWARD_NAME[cur] : REWARD_PLURAL[cur]}</div>
      <div class="btnrow" style="margin-top:0">
        <button class="btn" data-act="pull" data-n="1" data-m="${mk}" ${b < 1 || ui.busy ? 'disabled' : ''}>Girar ×1<br>${label(1)}</button>
        <button class="btn alt" data-act="pull" data-n="10" data-m="${mk}" ${b < 10 || ui.busy ? 'disabled' : ''}>Girar ×10<br>${label(10)}</button>
      </div>
      <h3 style="margin-top:16px">Chances</h3>
      <table class="odds">${rs.map(r => `<tr style="--rc:${RARITIES[r].color}"><td><span class="rdot"></span>${RARITIES[r].label}</td><td>${Math.round(odds[r] / total * 1000) / 10}%</td><td class="muted">${POOL[r].length} tipos</td></tr>`).join('')}</table>
      <p class="muted" style="margin-bottom:0">${note}</p>
    </div></div>`;
}
function openDetail(id) {
  const e = state.collection[id], r = RARITY_OF[id], R = RARITIES[r];
  const banner = `<div class="r-banner">${R.emoji} ${R.label.toUpperCase()} ${R.emoji}</div>`;
  if (!e) {
    openModal(`<div class="reveal ${r}" style="--rc:${R.color}">${banner}
      <div class="r-sprite">${sprite(id, 'lg', true)}</div><div class="r-name">#${pad3(id)} ???</div>
      <div class="r-new muted">Ainda não descoberto</div>
      <div class="btnrow" style="justify-content:center"><button class="btn green" data-act="close-modal">OK</button></div></div>`);
    return;
  }
  const opts = EVOLUTIONS[id] || [], pre = PRE_OF[id], candy = state.inventory.candy;
  const evoHTML = opts.length
    ? `<h3 style="margin-top:14px;text-align:center">${opts.length > 1 ? 'Escolha a evolução' : 'Evolução'}</h3>` + opts.map(o => {
        const have = state.collection[o.to];
        const why = e.count < 1 ? 'Você não tem nenhuma unidade' : candy < o.cost ? `Faltam ${o.cost - candy} Doces Raros` : '';
        return `<div class="evo">${sprite(o.to, 'sm')}<div class="info"><div>#${pad3(o.to)} ${esc(NAMES[o.to - 1])}</div>
          <div class="muted">${RARITIES[RARITY_OF[o.to]].label} · ${have ? `você tem ×${have.count}` : 'novo!'}</div>
          <div>Custo: ${itemIcon('candy')} ${o.cost}</div>${why ? `<div class="muted">${why}</div>` : ''}</div>
          <button class="btn" data-act="evo-ask" data-from="${id}" data-to="${o.to}" ${why ? 'disabled' : ''}>Evoluir</button></div>`;
      }).join('') + `<div class="muted" style="margin-top:6px;text-align:center">Evoluir gasta 1 unidade deste Pokémon. Você tem ${itemIcon('candy')} ${candy}.</div>`
    : `<div class="muted" style="margin-top:12px">${pre ? 'Forma final.' : 'Este Pokémon não evolui.'}</div>`;
  openModal(`<div class="reveal ${r}" style="--rc:${R.color}">${banner}
    <div class="r-sprite">${sprite(id, 'lg')}</div>
    <div class="r-name">#${pad3(id)} ${esc(NAMES[id - 1])}</div>
    <div class="r-new">Quantidade: ×${e.count}${e.count === 0 ? ' (já obtido antes)' : ''}</div>
    ${pre ? `<div class="muted">Evolui de ${esc(NAMES[pre - 1])}</div>` : ''}
    ${evoHTML}
    <div class="btnrow" style="justify-content:center"><button class="btn alt" data-act="close-modal">Fechar</button></div></div>`,
    { onClose: render });
}
function askEvolve(from, to) {
  const o = (EVOLUTIONS[from] || []).find(x => x.to === to); if (!o) return;
  askChoice('Evoluir?', `Gastar 1 ${NAMES[from - 1]} e ${o.cost} Doces Raros para obter 1 ${NAMES[to - 1]}? Isso não pode ser desfeito.`, [
    { label: 'Evoluir', cls: 'green', fn: () => evolve(from, to) },
    { label: 'Cancelar', fn: () => openDetail(from) }]);
}
function evolve(from, to) {
  const o = (EVOLUTIONS[from] || []).find(x => x.to === to), e = state.collection[from];
  if (!o || !e || e.count < 1) return toast('Você não tem esse Pokémon.');
  if (state.inventory.candy < o.cost) return toast(`Faltam ${o.cost - state.inventory.candy} Doces Raros.`);
  state.inventory.candy -= o.cost; e.count--;               // a entrada fica, mesmo com 0: o Pokémon continua "já obtido"
  const t = state.collection[to], isNew = !t;
  if (t) t.count++; else state.collection[to] = { count: 1, first: new Date().toISOString() };
  persist(); updateCounters();
  const R = RARITIES[RARITY_OF[to]], n = state.collection[to].count;
  openModal(`<div class="reveal ${RARITY_OF[to]}" style="--rc:${R.color}">
    <div class="r-banner">✨ EVOLUÇÃO! ✨</div>
    <div class="r-sprite" style="display:flex;align-items:center;justify-content:center;gap:6px">${sprite(from)}<span style="font-family:var(--pix)">➜</span>${sprite(to, 'lg')}</div>
    <div class="r-name">${esc(NAMES[from - 1])} evoluiu para ${esc(NAMES[to - 1])}!</div>
    <div class="r-new">${isNew ? '✨ NOVO NA COLEÇÃO!' : `Você tem ×${n}`}</div>
    <div class="btnrow" style="justify-content:center">
      <button class="btn green" data-act="close-modal">OK</button>
      <button class="btn" data-act="detail" data-id="${to}">Ver ${esc(NAMES[to - 1])}</button></div></div>`, { onClose: render });
}
function dexHTML() {
  const f = ui.dexFilter, own = state.collection;
  const filters = [['all', 'Todos'], ['owned', 'Obtidos'], ...R_ORDER.map(r => [r, RARITIES[r].label])];
  const chips = filters.map(([v, l]) => {
    let extra = '';
    if (R_ORDER.includes(v)) extra = ` ${POOL[v].filter(id => own[id]).length}/${POOL[v].length}`;
    return `<button class="mini ${f === v ? 'sel' : ''}" data-act="dex-filter" data-v="${v}">${l}${extra}</button>`;
  }).join('');
  let ids = Array.from({ length: 151 }, (_, i) => i + 1);
  if (f === 'owned') ids = ids.filter(id => own[id]); else if (R_ORDER.includes(f)) ids = ids.filter(id => RARITY_OF[id] === f);
  const cells = ids.map(id => {
    const e = own[id], r = RARITY_OF[id];
    return `<button class="cell ${r} ${e && e.count === 0 ? 'zero' : ''}" style="--rc:${RARITIES[r].color}" data-act="dex-open" data-id="${id}" title="${e ? esc(NAMES[id - 1]) + ' · ' + RARITIES[r].label : 'Ainda não descoberto'}">
      <div class="n">#${pad3(id)}</div>${e && e.count !== 1 ? `<span class="badge">×${e.count}</span>` : ''}
      ${sprite(id, '', !e)}<div class="nm">${e ? esc(NAMES[id - 1]) : '???'}</div></button>`;
  }).join('');
  return `<div class="box" style="margin-bottom:12px">Coleção: <b>${Object.keys(own).length}</b> de 151 · Giros: ${state.pulls || 0}</div>
    <div class="chips">${chips}</div>
    <div class="dex">${cells || '<div class="box">Nada por aqui ainda.</div>'}</div>`;
}

/* --- Gacha: sorteio --- */
function pickRarity(odds) {
  const rs = R_ORDER.filter(r => odds[r] > 0), total = rs.reduce((s, r) => s + odds[r], 0);
  const x = Math.random() * total; let acc = 0;
  for (const r of rs) { acc += odds[r]; if (x < acc) return r; }
  return rs[rs.length - 1];
}
function doPull(n, mk = 'normal') {
  if (ui.busy) return;
  const M = MACHINES[mk] || MACHINES.normal, cur = M.currency, odds = M.odds();
  if (state.inventory[cur] < n) return toast(`Você precisa de ${n} ${n > 1 ? REWARD_PLURAL[cur] : REWARD_NAME[cur]}.`);
  ui.busy = true;
  state.inventory[cur] -= n;
  const results = [];
  for (let i = 0; i < n; i++) {
    const rar = pickRarity(odds), pool = POOL[rar], id = pool[Math.floor(Math.random() * pool.length)];
    const e = state.collection[id], isNew = !e;
    if (e) e.count++; else state.collection[id] = { count: 1, first: new Date().toISOString() };
    results.push({ id, rar, isNew, count: state.collection[id].count });
  }
  state.pulls = (state.pulls || 0) + n;
  persist(); updateCounters();                 // já salvo antes da animação, nada se perde
  $$('[data-act="pull"]').forEach(b => b.disabled = true);
  const m = $('.machine'); if (m) m.classList.add('spinning');
  setTimeout(() => { if (m) m.classList.remove('spinning'); showReveal(results, mk); }, 1500);
}
function showReveal(results, mk = 'normal') {
  const onClose = () => { ui.busy = false; render(); };
  const cur = (MACHINES[mk] || MACHINES.normal).currency;
  if (results.length === 1) {
    const r = results[0], R = RARITIES[r.rar];
    openModal(`<div class="reveal ${r.rar}" style="--rc:${R.color}">
      <div class="r-banner">${R.emoji} ${R.label.toUpperCase()} ${R.emoji}</div>
      <div class="r-sprite">${sprite(r.id, 'lg')}</div>
      <div class="r-name">#${pad3(r.id)} ${esc(NAMES[r.id - 1])}</div>
      <div class="r-new">${r.isNew ? '✨ NOVO NA COLEÇÃO!' : `${r.count === 1 ? 'De volta à coleção · você tem ×1' : `Repetido · você tem ×${r.count}`}`}</div>
      <div class="btnrow" style="justify-content:center">
        <button class="btn green" data-act="close-modal">OK</button>
        <button class="btn" data-act="again" data-m="${mk}" ${state.inventory[cur] < 1 ? 'disabled' : ''}>Girar de novo</button></div></div>`, { onClose });
  } else {
    const order = results.slice().sort((a, b) => R_ORDER.indexOf(b.rar) - R_ORDER.indexOf(a.rar));
    const newN = results.filter(r => r.isNew).length;
    openModal(`<div class="reveal"><h2>Resultado ×${results.length}</h2>
      <div class="grid10">${order.map(r => `<div class="cell ${r.rar}" style="--rc:${RARITIES[r.rar].color}">
        <div class="n">#${pad3(r.id)}</div>${r.isNew ? '<span class="badge">NEW</span>' : ''}${sprite(r.id)}<div class="nm">${esc(NAMES[r.id - 1])}</div></div>`).join('')}</div>
      <p>${newN ? `✨ ${newN} novo${newN > 1 ? 's' : ''} na coleção!` : 'Nenhum novo desta vez.'}</p>
      <div class="btnrow" style="justify-content:center"><button class="btn green" data-act="close-modal">OK</button></div></div>`, { onClose, wide: true });
  }
}

/* --- Primeira vez: nome + inicial --- */
function renderOnboarding() {
  app.innerHTML = `<div class="intro box">
    <h1>QUEST DIÁRIA</h1>
    <p style="text-align:center">Cumpra suas tarefas, ganhe recompensas e monte sua coleção.</p>
    <label>Qual é o seu nome?<input type="text" id="ob-name" maxlength="16" autocomplete="off" placeholder="Seu nome"></label>
    <label>Escolha seu parceiro inicial</label>
    <div class="starters">${STARTERS.map(id => `<button class="starter ${ui.starter === id ? 'sel' : ''}" data-act="pick-starter" data-id="${id}">${sprite(id)}<div>${NAMES[id - 1]}</div></button>`).join('')}</div>
    <div class="btnrow" style="justify-content:center"><button class="btn" data-act="start">▶ Começar aventura</button></div>
    <p class="muted" style="text-align:center">🔒 Seus dados ficam só neste aparelho. <a href="privacy.html">Política de privacidade</a></p>
    ${canOfferInstall() ? '<div class="btnrow" style="justify-content:center"><button class="btn green" data-act="install-app">📲 Instalar app</button></div>' : ''}
    <p class="muted" style="text-align:center;margin-bottom:0">${CONFIG.TEST_MODE ? '🧪 Modo de teste: ' : '🎁 '}você começa com ${giftText(startGift())}.</p>
  </div>`;
}
const startGift = () => (CONFIG.TEST_MODE ? CONFIG.TEST_GIFT : CONFIG.START_GIFT);
function giftText(g) {
  const L = [['candy', 'Doce Raro', 'Doces Raros'], ['ball', 'Pokébola', 'Pokébolas'], ['ultra', 'Ultra Bola', 'Ultra Bolas'], ['key', 'Chave', 'Chaves']];
  const p = L.filter(([k]) => g[k] > 0).map(([k, one, many]) => `${g[k]} ${g[k] === 1 ? one : many}`);
  return p.length > 1 ? p.slice(0, -1).join(', ') + ' e ' + p[p.length - 1] : p.join('');
}
const isStandalone = () => typeof matchMedia !== 'undefined' && matchMedia('(display-mode: standalone)').matches;
const canOfferInstall = () => !FILE_MODE && !isStandalone();
function startGame() {
  const name = ($('#ob-name').value || '').trim();
  if (!name) return toast('Digite seu nome para continuar.');
  if (!ui.starter) return toast('Escolha um parceiro inicial.');
  if (state.player) return;                                   // segurança: só acontece uma vez
  state.player = { name, starter: ui.starter, createdAt: new Date().toISOString() };
  state.collection[ui.starter] = { count: 1, first: new Date().toISOString() };
  {
    const g = startGift();
    state.inventory.candy += g.candy || 0; state.inventory.ball += g.ball || 0;
    state.inventory.ultra += g.ultra || 0; state.inventory.key += g.key || 0;
    state.flags.ultraTestGift = true; state.flags.keyTestGift = true;      // as migrações antigas não dão presente de novo
  }
  persist(); render();
  DB.requestPersist(); DB.snapshotToday(state).catch(() => {});
}

/* --- Configurações / backup --- */
function openSettings() {
  const standalone = typeof matchMedia !== 'undefined' && matchMedia('(display-mode: standalone)').matches;
  const row = (st, text) => `<div>${st === true ? '✅' : st === false ? '⚠️' : 'ℹ️'} ${text}</div>`;
  const lastExp = state.lastExport ? fmtBR(toKey(new Date(state.lastExport))) : 'nunca';
  const protText = DB.persistent === true ? 'Proteção contra limpeza automática: ativada'
    : DB.persistent === false ? 'Proteção contra limpeza automática: não concedida (instale o app e use-o com frequência)'
    : 'Proteção contra limpeza automática: indisponível neste navegador';
  openModal(`<h2>⚙ Configurações</h2>
    <p>Treinador: <b>${esc(state.player.name)}</b><br><span class="muted">Desde ${fmtBR(toKey(new Date(state.player.createdAt)))}</span></p>
    <h3>Seus dados</h3>
    <div class="muted">${row(DB.idbOk, DB.idbOk ? 'Banco de dados do aparelho (IndexedDB) ativo, com cópia reserva' : 'IndexedDB indisponível: usando só a cópia simples')}
      ${row(DB.persistent === true ? true : null, protText)}
      ${row(standalone ? true : null, standalone ? 'Rodando como app instalado' : 'Rodando no navegador (não instalado)')}
      ${row(null, 'Último backup exportado: ' + lastExp)}</div>
    <p class="muted">O app guarda automaticamente uma versão por dia (últimos 7 dias). Mesmo assim, exporte um backup de vez em quando e guarde fora do celular.</p>
    ${CONFIG.TEST_MODE ? '<p class="muted">🧪 Modo de teste ativo.</p>' : ''}
    <p class="muted">Quest Diária v0.5.2</p>
    <div class="btnrow">
      ${!standalone && !FILE_MODE ? '<button class="btn green" data-act="install-app">📲 Instalar app</button>' : ''}
      <button class="btn" data-act="export">⬇ Exportar backup</button>
      <button class="btn alt" data-act="import">⬆ Importar backup</button>
      <button class="btn alt" data-act="restore-list">↩ Restaurar versão anterior</button>
      <a class="btn alt" href="privacy.html">🔒 Política de privacidade</a>
      <button class="btn danger" data-act="reset">Apagar tudo</button>
      <button class="btn alt" data-act="close-modal">Fechar</button></div>`);
}
async function openRestoreList() {
  const snaps = await DB.listSnapshots();
  if (!snaps.length) return askChoice('Restaurar versão anterior', 'Ainda não há versões anteriores guardadas. O app cria uma automaticamente por dia, na primeira vez que você abre.', [{ label: 'OK' }]);
  openModal(`<h2>↩ Restaurar versão anterior</h2>
    <p class="muted">Escolha uma versão. O app volta ao estado daquele momento. O estado atual fica guardado em "Antes da última troca de dados", então dá para desfazer.</p>
    <div style="display:flex;flex-direction:column;gap:8px">${snaps.map(x =>
      `<button class="btn alt" data-act="restore-pick" data-key="${esc(x.key)}" data-label="${esc(x.label)}">${esc(x.label)}</button>`).join('')}</div>
    <div class="btnrow"><button class="btn alt" data-act="close-modal">Cancelar</button></div>`);
}
async function restoreSnapshot(key, label) {
  const snap = await DB.readSnapshot(key);
  if (!snap) return toast('Não consegui ler essa versão.');
  askChoice('Restaurar?', `O app volta para "${label}". O estado atual fica guardado em "Antes da última troca de dados".`, [
    { label: 'Restaurar', cls: 'danger', fn: async () => {
        await DB.snapshotBefore(state);
        state = normalize(snap); applyMigrations(); persist(); ui.tab = 'hoje'; render(); toast('Versão restaurada!');
    } },
    { label: 'Cancelar' }]);
}
async function installApp() {
  if (!deferredInstall) return installHelp();                   // o navegador não ofereceu a instalação direta: explica o caminho manual
  const ev = deferredInstall; deferredInstall = null; closeModal();
  try { ev.prompt(); await ev.userChoice; } catch (e) {}
}
function installHelp() {
  const ios = typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent || '');
  openModal(`<h2>📲 Instalar o app</h2>
    <p>No Android (Chrome): toque no menu <b>⋮</b> (canto superior direito) e escolha <b>Instalar app</b> (ou <b>Adicionar à tela inicial</b>).</p>
    ${ios ? '<p>No iPhone (Safari): toque em Compartilhar e escolha <b>Adicionar à Tela de Início</b>.</p>' : ''}
    <p class="muted">Se já instalou, abra o app pelo ícone na tela inicial do celular. A instalação só aparece no endereço publicado do app.</p>
    <div class="btnrow"><button class="btn alt" data-act="close-modal">Fechar</button></div>`);
}
function exportBackup() {
  state.lastExport = new Date().toISOString(); persist();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `quest-diaria-backup-${todayKey()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function importBackup() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => {
    const f = inp.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const obj = JSON.parse(rd.result);
        if (!obj || !obj.player || !Array.isArray(obj.activities)) throw new Error('formato');
        askChoice('Importar backup', 'Isso substitui TODOS os dados atuais. Continuar?', [
          { label: 'Substituir', cls: 'danger', fn: async () => { await DB.snapshotBefore(state); state = normalize(obj); applyMigrations(); persist(); ui.tab = 'hoje'; render(); toast('Backup restaurado!'); } },
          { label: 'Cancelar' }]);
      } catch (e) { toast('Arquivo de backup inválido.'); }
    };
    rd.readAsText(f);
  };
  inp.click();
}
function resetAll() {
  askChoice('Apagar tudo?', 'Todo o seu progresso, coleção e agenda serão apagados para sempre.', [
    { label: 'Apagar tudo', cls: 'danger', fn: () => { DB.clear(); state = newState(); ui.starter = null; ui.tab = 'hoje'; render(); } },
    { label: 'Cancelar' }]);
}

/* =========================================================
   RENDER + EVENTOS
   ========================================================= */
function render() {
  if (!DB.ready) return;
  document.body.classList.toggle('onboarding', !state.player);
  if (!state.player) return renderOnboarding();
  const main = ui.tab === 'agenda' ? viewAgenda() : ui.tab === 'hoje' ? viewToday() : viewGacha();
  app.innerHTML = (DB.ok ? '' : '<div class="banner">⚠ Este navegador não permite salvar dados. O progresso será perdido ao fechar.</div>')
    + (FILE_MODE ? '<div class="banner">⚠ Você abriu o app como arquivo do celular. Nesse modo o navegador pode apagar seus dados sem aviso. Use a versão publicada e instalada, e exporte backups (⚙).</div>' : '')
    + (canOfferInstall() && !state.flags.installHidden ? '<div class="installbar"><button class="btn green" data-act="install-app">📲 Instalar app</button><span class="muted">abre mais rápido e funciona sem internet</span><button class="mini" data-act="install-dismiss" aria-label="Esconder">✕</button></div>' : '')
    + headerHTML() + `<main>${main}</main>` + navHTML();
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const d = el.dataset;
  switch (d.act) {
    case 'tab': ui.tab = d.tab; render(); window.scrollTo(0, 0); break;
    case 'week-prev': ui.weekStart = addDays(ui.weekStart, -7); render(); break;
    case 'week-next': ui.weekStart = addDays(ui.weekStart, 7); render(); break;
    case 'week-today': ui.weekStart = mondayOf(ui.today); render(); break;
    case 'add': requireAgenda(() => openActivityForm({ date: ui.today })); break;
    case 'unlock-agenda': requireAgenda(() => {}); break;
    case 'add-on': { const dt = d.date; requireAgenda(() => openActivityForm({ date: dt })); break; }
    case 'edit': { const eid = d.id, edt = d.date; requireAgenda(() => openActivityForm({ id: eid, date: edt })); break; }
    case 'day-prev': ui.viewDate = addDays(ui.viewDate, -1); render(); break;
    case 'day-next': ui.viewDate = addDays(ui.viewDate, 1); render(); break;
    case 'day-today': ui.viewDate = ui.today; render(); break;
    case 'toggle': toggleTask(d.date, d.id); break;
    case 'gacha-sub': ui.gachaTab = d.sub; render(); break;
    case 'dex-filter': ui.dexFilter = d.v; render(); break;
    case 'dex-open': openDetail(+d.id); break;
    case 'evo-ask': askEvolve(+d.from, +d.to); break;
    case 'detail': closeModal(); openDetail(+d.id); break;
    case 'pull': doPull(+d.n, d.m); break;
    case 'again': closeModal(); doPull(1, d.m); break;
    case 'close-modal': closeModal(); break;
    case 'pick-starter': ui.starter = +d.id; $$('.starter').forEach(s => s.classList.toggle('sel', +s.dataset.id === ui.starter)); break;
    case 'start': startGame(); break;
    case 'settings': openSettings(); break;
    case 'export': exportBackup(); break;
    case 'import': closeModal(); importBackup(); break;
    case 'reset': closeModal(); resetAll(); break;
    case 'restore-list': closeModal(); openRestoreList(); break;
    case 'restore-pick': { const k = d.key, lb = d.label; closeModal(); restoreSnapshot(k, lb); break; }
    case 'install-app': installApp(); break;
    case 'install-dismiss': state.flags.installHidden = true; persist(); render(); toast('Você ainda pode instalar em ⚙ Configurações.'); break;
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.matches && t.matches('textarea.note')) saveNote(t.dataset.date, t.dataset.id, t.value);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'ob-name') startGame();
});

/* integração com a data atual: percebe a virada do dia mesmo com o app aberto */
function checkDay() {
  const t = todayKey();
  if (t === ui.today) return;
  const old = ui.today; ui.today = t;
  if (ui.viewDate === old) ui.viewDate = t;
  if (ui.weekStart === mondayOf(old)) ui.weekStart = mondayOf(t);
  if (!ui.busy && !$('#modal').classList.contains('open')) render();
}
setInterval(checkDay, 15000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkDay(); });

/* instalação (PWA) e service worker (funcionamento offline) */
let deferredInstall = null;
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
  window.addEventListener('appinstalled', () => { deferredInstall = null; toast('📲 App instalado!'); document.querySelectorAll('.installbar, [data-act="install-app"]').forEach(el => el.remove()); });
}
if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof location !== 'undefined' && /^https?:$/.test(location.protocol)) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('Service worker não registrado', e));
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) toast('🔄 Nova versão instalada! Feche e abra o app para usá-la.'); });
}

/* início: lê o banco de dados e só então desenha a tela */
async function boot() {
  app.innerHTML = '<div class="intro box"><p style="text-align:center">Carregando…</p></div>';
  let raw = null;
  try { raw = await DB.init(); } catch (e) { console.error('Falha ao iniciar o banco de dados', e); }
  state = normalize(raw);
  applyMigrations();
  if (state.player) { DB.snapshotToday(state).catch(e => console.error(e)); DB.requestPersist(); }
  render();
  if (DB.recovered) toast('♻ Seus dados foram recuperados do backup automático.');
  else if (state.player) {
    const base = state.lastExport || state.player.createdAt;
    if ((Date.now() - new Date(base).getTime()) / 86400000 > CONFIG.BACKUP_REMINDER_DAYS)
      setTimeout(() => toast('💾 Faz tempo sem backup! Abra ⚙ e exporte um.'), 1500);
  }
}
const BOOT = boot();
