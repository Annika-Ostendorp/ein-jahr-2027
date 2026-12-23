// Ein Jahr. Kein Framework, kein Tracking, keine fremden Server.
const BASE = document.body.dataset.base, VERSION = document.body.dataset.version
const app = document.getElementById('app')
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
const DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag']
const WORLDS = {
  literature: { title: 'Ein Jahr in Worten', tagline: 'Bücher und die Menschen dahinter', archive: 'Regal', open: 'Lesen', icons: ['book', 'shelf'], tones: ['#D9722E', '#2E6B57', '#E8B44A'] },
  photography: { title: 'The Unseen Frame', tagline: 'Fotografien und wie sie entstanden sind', archive: 'Archiv', open: 'Zum Bild', icons: ['aperture', 'photos'], tones: ['#C98B4A', '#3D4A5C', '#1B1D22'] },
  runeterra: { title: 'Hinter der Karte', tagline: 'Geschichten aus League of Legends', archive: 'Funde', open: 'Lesen', icons: ['peak', 'map'], tones: ['#2FB6C9', '#5B4BE0', '#132A38'] },
  music: { title: 'Liner Notes', tagline: 'Die Geschichten hinter deiner Musik', archive: 'Plattenkiste', open: 'Lesen', icons: ['disc', 'crate'], tones: ['#F2A07B', '#8A4FD8', '#1B1030'] }
}
const ICON = {
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  book: '<path d="M4 5.5c2.7-1 5.6-.8 8 .9 2.4-1.7 5.300-1.900 8-.9v13c-2.700-1-5.600-.8-8 .9-2.400-1.700-5.300-1.900-8-.9z"/><path d="M12 6.400v13"/>',
  shelf: '<path d="M4 4h3.500v16H4zM9.500 7H13v13H9.500zM15.200 5.300l3.300-.9 3 14.900-3.300.8z"/>',
  aperture: '<circle cx="12" cy="12" r="9"/><path d="M14.300 8 20.500 9M9.700 16l-6.200-1M8.500 11.400 12 3M15.500 12.600 12 21M10 8l-5.300-1.700M14 16l5.300 1.700"/>',
  photos: '<rect x="3" y="7" width="14" height="12" rx="2.500"/><path d="M7 4.500h11.500A2.500 2.500 0 0 1 21 7v9M4 16l3.800-3.800L11 15l2-1.800 3.500 3.300"/>',
  peak: '<path d="M2.500 19 9 7l4 7 2-3 6.500 8z"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  note: '<path d="M20 12v6.500a2.500 2.500 0 0 1-2.500 2.500h-12A2.500 2.500 0 0 1 3 18.500v-12A2.500 2.500 0 0 1 5.500 4H12"/><path d="m10 14 .6-3.200L19 2.400a1.600 1.600 0 0 1 2.400 2.400L13 13.200z"/>',
  mark: '<path d="M6.500 3.500h11v17L12 16l-5.500 4.500z"/>', marked: '<path fill="currentColor" d="M6.500 3.500h11v17L12 16l-5.500 4.500z"/>',
  back: '<path d="m15 4-8 8 8 8"/>', next: '<path d="m9 5 7 7-7 7"/>', out: '<path d="M7 17 17 7M8.500 7H17v8.500"/>', look: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',
  worlds: '<path fill="currentColor" d="m12 3 9 4.500-9 4.500-9-4.500z"/><path d="m3 12 9 4.500 9-4.500M3 16.500 12 21l9-4.500"/>',
  gear: '<path d="M3 8h9M18 8h3M3 16h3M12 16h9"/><circle cx="15" cy="8" r="2.600"/><circle cx="9" cy="16" r="2.600"/>',
  share: '<path d="M12 14V3M8 6.500 12 2.700l4 3.800M7 10H5v11h14V10h-2"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', down: '<path d="m5 9 7 7 7-7"/>', check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>'
}
Object.assign(ICON, {
  disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.600"/><path d="M12 5.500a6.500 6.500 0 0 1 6.500 6.500"/>', crate: '<rect x="3.500" y="9" width="17" height="11" rx="1.500"/><path d="M6.500 9V4.500h3.500V9M10.500 9V3.500h3.500V9M14.500 9V5h3V9M3.500 14h17"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>', loop: '<path d="M4 12a6 6 0 0 1 6-6h8.500M15.500 3l3 3-3 3M20 12a6 6 0 0 1-6 6H5.500M8.500 21l-3-3 3-3"/>', fader: '<path d="M6 3v18M12 3v18M18 3v18"/><rect x="3.800" y="13" width="4.400" height="3" rx="1"/><rect x="9.800" y="6" width="4.400" height="3" rx="1"/><rect x="15.800" y="10" width="4.400" height="3" rx="1"/>', wave: '<path d="M3 12h2M7 8v8M11 4v16M15 7v10M19 10v4M21 12h0"/>',
  person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.500 20c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>', smile: '<circle cx="12" cy="12" r="8.500"/><path d="M8.300 14.200c1.900 2.700 5.500 2.700 7.400 0M9 9.600v.1M15 9.600v.1"/>', archive: '<rect x="3.500" y="4.500" width="17" height="4.500" rx="1.300"/><path d="M5 9v9a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 18V9M10 12.500h4"/>', quote: '<path d="M10 7c-3 .9-4.700 3-4.700 6.200V17H10v-4.500H7.600M19 7c-3 .9-4.700 3-4.700 6.200V17H19v-4.500h-2.400"/>', leaf: '<path d="M5 19c0-9 5-13.500 14.500-14C19.500 14 15 19 8 18M5 19c1.500-4 4.500-7 8.500-8.500"/>',
  frame: '<path d="M4 8.500V5.500A1.500 1.500 0 0 1 5.500 4h3M15.500 4h3A1.500 1.500 0 0 1 20 5.500v3M20 15.500v3a1.500 1.500 0 0 1-1.500 1.500h-3M8.500 20h-3A1.500 1.500 0 0 1 4 18.500v-3"/><circle cx="12" cy="12" r="3.200"/>', timer: '<circle cx="12" cy="13.500" r="7"/><path d="M12 9.500v4l2.500 1.500M9.500 3.500h5"/>', sun: '<circle cx="12" cy="12" r="3.800"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>', grid: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.330h16M4 14.660h16M9.330 4v16M14.660 4v16"/>',
  spark: '<path d="M12 3.500c.8 5.200 3.300 7.700 8.500 8.500-5.200.8-7.700 3.300-8.500 8.500-.8-5.200-3.300-7.700-8.500-8.500 5.200-.8 7.700-3.300 8.500-8.500z"/>', music: '<path d="M9 17.500V6l10-2v11.500"/><circle cx="6.800" cy="17.500" r="2.300"/><circle cx="16.800" cy="15.500" r="2.300"/>', trophy: '<path d="M8 4h8v5.500a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.800 3.900 5M16 6h3.500c0 3-1.500 4.800-3.900 5M12 13.500V17M8.500 20h7M9.500 20c0-2 1-3 2.500-3s2.500 1 2.500 3"/>', film: '<rect x="3.500" y="5" width="17" height="14" rx="2"/><path d="M8 5v14M16 5v14M3.500 12h17M3.500 8.500H8M3.500 15.500H8M16 8.500h4.500M16 15.500h4.500"/>'
})
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`
const esc = text => String(text ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const safeURL = url => { try { return new URL(url).protocol === 'https:' ? esc(url) : '#' } catch { return '#' } }
const tint = tones => `--t1:${tones[0]};--t2:${tones[1]};--t3:${tones[2]}`
const room = tones => `<div class="room" style="${tint(tones)}"><i></i><i></i><i></i></div>`
const still = matchMedia('(prefers-reduced-motion: reduce)')

// Speicher: bleibt auf diesem Gerät.
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem('jahr.' + key)) ?? fallback } catch { return fallback } },
  set(key, value) { try { localStorage.setItem('jahr.' + key, JSON.stringify(value)); return true } catch { return false } }
}
const params = new URLSearchParams(location.hash.slice(1))

// ——— Aufschließen ———
const bytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0))
async function openKey(world, passphrase, lock) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(passphrase.trim().toLowerCase()), 'PBKDF2', false, ['deriveKey'])
  const wrap = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(lock.salt), iterations: lock.rounds }, material, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])
  const raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(lock.iv) }, wrap, bytes(lock.key))
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt'])
}
async function unlock(data, key) {
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12))
}
async function load(path) {
  const response = await fetch(BASE + path)
  if (!response.ok) throw new Error('nicht erreichbar: ' + path)
  return response.arrayBuffer()
}

const open = {}          // Welt → { key, library, recipient, dedication }
const pictures = new Map()
function picture(world, media) {
  const id = world + media.file
  if (!pictures.has(id)) pictures.set(id, load(open[world].library.files[media.file]).then(d => unlock(d, open[world].key)).then(d => URL.createObjectURL(new Blob([d], { type: 'image/jpeg' }))))
  return pictures.get(id)
}
/** Bilder erscheinen, sobald sie entschlüsselt sind. */
function img(world, media, extra = '') {
  return `<img data-file="${esc(media.file)}" data-world="${world}" alt="${esc(media.altText)}" style="aspect-ratio:${media.aspectRatio}" ${extra}>`
}
function hydrate(root) {
  root.querySelectorAll('[data-file]').forEach(async node => {
    const media = { file: node.dataset.file }
    try {
      const url = await picture(node.dataset.world, media)
      if (node.tagName === 'IMG') node.src = url; else node.style.backgroundImage = `url(${url})`
    } catch { node.classList.add('fehlt') }
  })
}

// ——— Kalender ———
const iso = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
// ?tag=JJJJ-MM-TT stellt zum Testen ein anderes Datum ein. Auf der veröffentlichten Seite nur für vergangene Tage, damit niemand vorblättern kann.
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname)
const today = () => { const real = iso(new Date()), tag = params.get('tag') ?? ''; return /^\d{4}-\d\d-\d\d$/.test(tag) && (LOCAL || tag <= real) ? tag : real }
const parts = day => { const [y, m, d] = day.split('-').map(Number); return { y, m, d, month: MONTHS[m - 1], weekday: DAYS[new Date(y, m - 1, d).getDay()] } }
const short = day => { const p = parts(day); return `${p.d}. ${p.month}` }
const FIRST = '2027-01-01', LAST = '2027-12-31'
const out = world => open[world].library.entries.filter(e => e.date <= today()).sort((a, b) => b.date.localeCompare(a.date))
/** Vor dem 1. Januar darf man den Beitrag zu Heiligabend schon vorab öffnen. */
const preview = world => today() < FIRST ? [...open[world].library.entries].filter(e => e.date < FIRST).sort((a, b) => a.date.localeCompare(b.date))[0] : undefined
const find = (world, id) => out(world).find(e => e.id === id) ?? (preview(world)?.id === id ? preview(world) : undefined)
const tones = entry => entry.tones ?? WORLDS[entry.world].tones
const books = entry => [entry.book, ...(entry.moreBooks ?? [])].filter(Boolean)
function edition(world) {
  const day = today(), past = out(world)
  if (day > LAST) return { kind: 'end' }
  if (day < FIRST) return { kind: 'eve', entry: past[0] ?? preview(world) }
  const entry = past.find(e => e.date === day)
  if (entry) return { kind: 'day', entry }
  const seen = past.filter(e => e.media || e.book), p = parts(day)
  return { kind: 'again', entry: seen[(p.m * 31 + p.d) % seen.length] }
}
const marks = () => store.get('marks', []), notes = () => store.get('notes', {})

// ——— Bausteine ———
const date = day => { const p = parts(day); return `<div class="date" role="text" aria-label="${p.weekday}, ${p.d}. ${p.month} ${p.y}"><b>${String(p.d).padStart(2, '0')}</b><span><small>${p.weekday}</small>${p.month}</span></div>` }
const credit = media => `<a class="credit" href="${safeURL(media.sourceURL)}" target="_blank" rel="noopener noreferrer">${esc(media.credit)} · ${esc(media.license)}${media.isCrop ? ' · Ausschnitt' : ''}</a>`
const nature = kind => kind === 'fact' ? '' : `<span class="nature">${{ interpretation: 'Einordnung', hypothesis: 'Vermutung', missing: 'Nicht bekannt' }[kind]}</span>`
const noteCard = (entry, note) => `<button class="card stack" style="text-align:left;gap:10px" data-do="note" data-id="${entry.id}">${note ? `<p class="prose">${esc(note.text)}</p><span class="small">Notiert am ${short(note.on)}</span>` : `${entry.prompt ? `<h3>${esc(entry.prompt)}</h3>` : ''}<span class="accent" style="font-weight:600">Gedanken festhalten</span>`}</button>`
const markButton = (entry, glass = true) => { const on = marks().includes(entry.id); return `<button class="round ${glass ? 'glass' : ''} accent" data-do="mark" data-id="${entry.id}" aria-label="${on ? 'Nicht mehr merken' : 'Für später merken'}">${icon(on ? 'marked' : 'mark')}</button>` }

function book3d(world, book, place, height) {
  const cover = book.cover, width = height * cover.aspectRatio, depth = Math.max(14, Math.min(46, (book.pages ?? 240) / 14))
  return `<div class="book" style="--w:${width}px;--h:${height}px;--d:${depth}px;--spine:${esc(book.spine ?? '#3a2f28')};--x:${place.x}px;--z:${place.z}px;--y:${place.y ?? 0}px;--turn:${place.turn}deg"><span class="shade"></span><span class="back"></span><span class="pages"></span><span class="top"></span><span class="foot"></span><span class="spine"></span><span class="front" data-file="${esc(cover.file)}" data-world="${world}"></span></div>`
}
function bookStage(world, list, size = 270) {
  const shown = list.filter(b => b.cover).slice(0, 3), one = shown.length === 1
  const places = one ? [{ x: 0, z: 0, turn: 0 }] : [{ x: 0, z: 74, turn: 0 }, { x: -118, z: -46, turn: 24, y: 6 }, { x: 118, z: -46, turn: -20, y: 6 }]
  const order = one ? [0] : [1, 2, 0]
  return `<div class="books" data-rest="${one ? 30 : 9}" role="img" aria-label="${esc(shown.map(b => `${b.title} von ${b.author}`).join(', '))}"><div class="shelf3d">${order.filter(i => shown[i]).map(i => book3d(world, shown[i], places[i], one ? size : i ? size * .74 : size * .84)).join('')}</div></div>`
}
// Schiebt das Gesicht in die Mitte: Anteil des Überstands, 7 Punkte Rand für die langsame Fahrt.
const gaze = (m, ratio) => { if (!m.focus) return 50; const over = m.aspectRatio / ratio; return over <= 1 ? 50 : Math.min(93, Math.max(7, ((m.focus.x + m.focus.width / 2) * over - .5) / (over - 1) * 100)) }
const splash = (world, media) => `<div class="splash" style="--focus:${gaze(media, 1.13).toFixed(1)}%">${img(world, media)}</div>`
function lens(entry) {
  const m = entry.media
  return `<div class="photo" style="--ratio:${m.aspectRatio}" data-ratio="${m.aspectRatio}" ${m.focus ? `data-focus='${JSON.stringify([m.focus.x + m.focus.width / 2, m.focus.y + m.focus.height / 2])}'` : ''}>${img(entry.world, m)}${m.focus ? `<div class="lens" style="left:50%;top:50%" aria-hidden="true">${img(entry.world, { ...m, altText: '' })}</div>` : ''}</div>
  ${m.focus ? `<div style="text-align:center;margin:14px 0 10px"><button class="pill glass accent" data-do="look" data-label="${esc(m.focus.label)}">${icon('look')}<span>Detail zeigen</span></button></div>` : ''}`
}
const vinyl = (entry, big) => `<div class="vinyl${big ? ' big' : ''}" style="${tint(tones(entry))}"><div class="disc"><i data-file="${esc(entry.media.file)}" data-world="${entry.world}"></i></div>${img(entry.world, entry.media, 'class="sleeve"')}</div><div class="pad" style="text-align:center">${credit(entry.media)}</div>`
function stage(entry) {
  if (entry.world === 'music' && entry.media) return vinyl(entry, true)
  if (entry.world === 'runeterra' && entry.media) return splash(entry.world, entry.media)
  if (entry.world === 'photography' && entry.media) return `<div style="padding:12px 0 6px">${lens(entry)}<div class="pad">${credit(entry.media)}</div></div>`
  if (books(entry).some(b => b.cover)) return bookStage(entry.world, books(entry))
  return `<div class="pad" style="padding-block:24px"><div class="card glass" style="border-radius:32px;padding:28px;transform:perspective(900px) rotateY(-8deg)"><h1>${esc(entry.title)}</h1><p class="lead" style="margin-top:12px">${esc(entry.blocks[0]?.text)}</p></div></div>`
}
function tile(entry) {
  const cover = entry.book?.cover, media = entry.media
  return `<button class="tile" data-do="open" data-id="${entry.id}" style="${tint(tones(entry))}"><span class="pic ${media ? '' : 'cover'}">${media ? img(entry.world, media, `loading="lazy" style="object-position:${entry.world === 'runeterra' ? gaze(media, 1).toFixed(0) : 50}% 30%"`) : cover ? img(entry.world, cover) : ''}</span><b>${esc(entry.title)}</b><small>${short(entry.date)}</small></button>`
}
function recent(world, except) {
  const list = out(world).filter(e => e.id !== except).slice(0, 8)
  return list.length ? `<section class="stack" style="margin-top:44px"><h2 class="pad">Zuletzt</h2><div class="row">${list.map(tile).join('')}</div></section>` : ''
}
function shop(world, book) {
  return `<div class="card shop"><div class="info">${book.cover ? img(world, book.cover) : ''}<div><b>${esc(book.title)}</b><br>${esc(book.author)}<p class="small" style="margin-top:6px">${esc(book.publisher)}${book.year ? `, ${book.year}` : ''}${book.pages ? `<br>${book.pages} Seiten` : ''}<br>ISBN ${esc(book.isbn)}</p></div></div>
  <div class="where">${open[world].library.retailers.map(r => { const url = book.url && new URL(book.url).hostname.endsWith(r.host) ? book.url : r.searchTemplate.replace('{isbn}', book.isbn.replace(/-/g, '')); return `<a class="pill glass" href="${safeURL(url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>` }).join('')}</div>${book.cover ? credit(book.cover) : ''}</div>`
}

// ——— Bildschirme ———
let world = null, tab = 'today', onlyMarked = false
const shellClass = w => `w-${w}${w === 'literature' && (store.get('look', 'auto') === 'dark' || (store.get('look', 'auto') === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches)) ? ' dark' : ''}`
const many = () => Object.keys(open).length > 1
const topbar = () => `<div class="bar">${many() ? `<button class="round glass accent" data-do="worlds" aria-label="Welt wechseln">${icon('worlds')}</button>` : '<span></span>'}<button class="round glass accent" data-do="settings" aria-label="Einstellungen">${icon('gear')}</button></div>`
const tabbar = () => { const w = WORLDS[world]; return `<nav class="tabs glass" role="tablist">${[['today', 'Heute', w.icons[0]], ['archive', w.archive, w.icons[1]], ['notes', 'Gedanken', 'note']].map(([id, name, i]) => `<button class="tab" role="tab" data-do="tab" data-id="${id}" aria-selected="${tab === id}">${icon(i)}${name}</button>`).join('')}</nav>` }

/** Worum es in diesem Kalender geht. Steht vor dem 1. Januar auf der Startseite, danach beim ersten Öffnen und in den Einstellungen. */
const topics = me => `<h2>Das erwartet dich</h2><p class="lead" style="margin-top:8px">${esc(me.intro)}</p><ul class="topics">${me.topics.map(t => `<li><span class="accent">${icon(t.icon)}</span><div><b>${esc(t.name)}</b><p>${esc(t.text)}</p></div></li>`).join('')}</ul>`
function introSheet() {
  store.set('intro.' + world, true)
  sheet(`<h1>${WORLDS[world].title}</h1>${topics(open[world])}<button class="main" data-close>Weiter</button>`)
}
function todayScreen() {
  const now = edition(world), info = WORLDS[world], me = open[world], entry = now.entry
  if (now.kind === 'end') return page(info.tones, `<div class="pad stack" style="padding-top:30vh"><h1>2027 ist zu Ende</h1><p class="lead">Alle Entdeckungen und deine Gedanken bleiben hier.</p></div>`)
  if (now.kind === 'eve') return page(entry ? tones(entry) : info.tones, `${entry ? stage(entry) : ''}<div class="pad stack" style="padding-top:18px"><h1>Für ${esc(store.get('name.' + world, me.recipient))}</h1><p class="lead" style="color:var(--ink)">${esc(me.dedication)}</p>${entry ? `<div class="actions" style="margin-top:8px"><button class="main" data-do="open" data-id="${entry.id}">Heute schon hineinschauen</button></div>` : ''}<p class="small">Es beginnt am 1. Januar 2027.</p></div><div class="pad" style="margin-top:40px">${topics(me)}</div>`)
  const again = now.kind === 'again'
  return page(tones(entry), `<div class="pad">${date(today())}</div><div class="hero">${stage(entry)}</div><div class="pad"><h1>${again ? 'Heute aus dem Archiv' : esc(entry.title)}</h1><p class="lead" style="margin-top:10px">${again ? `Für heute gibt es noch keinen neuen Beitrag. Stattdessen: ${esc(entry.title)}` : esc(entry.lead)}</p><div class="actions"><button class="main" data-do="open" data-id="${entry.id}">${again ? 'Noch einmal öffnen' : info.open}</button>${markButton(entry)}</div></div>${entry.book && !again ? `<section class="pad stack" style="margin-top:44px"><h2>Zum Weiterlesen</h2>${shop(world, entry.book)}</section>` : ''}${recent(world, entry.id)}`)
}
const page = (colors, inner) => `<section class="screen ${shellClass(world)}">${room(colors)}<div class="scroll">${inner}</div>${topbar()}${tabbar()}</section>`

function archiveScreen() {
  const list = out(world).filter(e => !onlyMarked || marks().includes(e.id)), info = WORLDS[world]
  const head = `<div class="pad" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px"><h1>${info.archive}</h1><button class="pill glass accent" data-do="filter" aria-pressed="${onlyMarked}">${icon(onlyMarked ? 'marked' : 'mark')}Gemerkt</button></div>`
  let body = list.length ? '' : `<p class="pad lead">${onlyMarked ? 'Noch nichts gemerkt.' : 'Ab dem 1. Januar füllt es sich hier.'}</p>`
  if (world === 'literature') {
    const rows = []; for (let i = 0; i < list.length; i += 3) rows.push(list.slice(i, i + 3))
    body += `<div class="stack" style="gap:34px">${rows.map(r => `<div class="board">${r.map(e => `<button data-do="open" data-id="${e.id}" aria-label="${esc(e.title)}">${e.book?.cover ? img(world, e.book.cover) : ''}</button>`).join('')}</div>`).join('')}</div>`
  } else if (world === 'photography') {
    body += `<div class="stack" style="padding-inline:16px">${list.map(e => `<button class="wide" data-do="open" data-id="${e.id}">${e.media ? img(world, e.media) : ''}<span>${esc(e.title)}<small class="small" style="color:rgba(255,255,255,.8)">${short(e.date)}</small></span></button>`).join('')}</div>`
  } else body += `<div class="grid2 pad">${list.map(tile).join('')}</div>`
  return page(info.tones, head + body)
}
function notesScreen() {
  const all = Object.entries(notes()).map(([id, n]) => ({ entry: find(world, id), ...n })).filter(n => n.entry)
  return page(WORLDS[world].tones, `<div class="pad stack"><h1 style="margin-bottom:8px">Gedanken</h1>${all.length ? all.map(n => `<button class="card" style="text-align:left" data-do="open" data-id="${n.entry.id}"><p class="prose">${esc(n.text)}</p><p class="small" style="margin-top:10px">${esc(n.entry.title)}, ${short(n.entry.date)}</p></button>`).join('') : '<p class="lead">Am Ende jeder Geschichte kannst du etwas notieren. Hier sammelt es sich.</p>'}</div>`)
}

function block(entry, b) {
  const head = b.heading ? `<h3>${esc(b.heading)}</h3>` : ''
  if (b.kind === 'poem') return ''
  if (b.kind === 'reveal') return `<button class="turn" data-do="turn" aria-expanded="false"><span><span class="face q">${esc(b.heading ?? 'Und dann?')}<small>Umblättern</small></span><span class="face a prose">${nature(b.nature)}${esc(b.text)}</span></span></button>`
  if (b.kind === 'quote') return `<blockquote style="margin:0" class="stack"><p class="quote">„${esc(b.text)}“</p>${b.heading ? `<span class="small">${esc(b.heading)}</span>` : ''}</blockquote>`
  if (b.kind === 'detail') return `<div class="card stack" style="gap:8px">${nature(b.nature)}${head}<p class="prose">${esc(b.text)}</p></div>`
  return `<div class="stack" style="gap:8px">${nature(b.nature)}${head}<p class="prose">${esc(b.text)}</p></div>`
}
const facts = list => list.length ? `<dl class="card facts" style="margin:0;padding-block:8px">${list.map(b => `<div><dt>${esc(b.heading)}</dt><dd class="${b.nature}">${esc(b.text)}</dd></div>`).join('')}</dl>` : ''
function footer(entry) {
  const note = notes()[entry.id], related = out(entry.world).filter(e => e.id !== entry.id && e.tags.some(t => entry.tags.includes(t))).slice(0, 3)
  return `<div class="pad stack" style="gap:34px;margin-top:44px">
  ${books(entry).length ? `<section class="stack"><h2>${books(entry).length > 1 ? 'Die Bücher dazu' : 'Das Buch dazu'}</h2>${books(entry).map(b => shop(entry.world, b)).join('')}</section>` : ''}
  ${noteCard(entry, note)}
  ${entry.links.length ? `<section><h2 style="margin-bottom:8px">Weiterlesen</h2>${entry.links.map(l => `<a class="link" href="${safeURL(l.url)}" target="_blank" rel="noopener noreferrer"><span><b>${esc(l.label)}</b><br><span class="small">${esc(new URL(l.url).hostname.replace(/^www\./, ''))}</span></span>${icon('out')}</a>`).join('')}</section>` : ''}</div>
  ${related.length ? `<section class="stack" style="margin-top:34px"><h2 class="pad">Passt dazu</h2><div class="row">${related.map(tile).join('')}</div></section>` : ''}
  <div class="pad" style="margin-top:26px"><details><summary>${entry.sources.length} ${entry.sources.length > 1 ? 'Quellen' : 'Quelle'}${icon('next')}</summary>${entry.sources.map(s => `<a class="link small" href="${safeURL(s.url)}" target="_blank" rel="noopener noreferrer"><span><span style="color:var(--ink)">${esc(s.title)}</span><br>${esc(s.publisher)}, geprüft am ${short(s.checkedOn)}</span>${icon('out')}</a>`).join('')}${entry.world === 'runeterra' ? '<p class="small" style="padding-top:12px">„Hinter der Karte“ ist ein privates, kostenloses Fanprojekt. Riot Games unterstützt oder sponsert es nicht.</p>' : ''}</details></div>`
}
function storyScreen(entry) {
  const text = entry.blocks.filter(b => b.kind !== 'datum'), data = entry.blocks.filter(b => b.kind === 'datum'), poem = entry.blocks.find(b => b.kind === 'poem')
  const title = `<div class="pad stack" style="gap:10px"><span class="kicker">${esc(entry.category)}</span><h1>${esc(entry.title)}</h1><p class="lead">${esc(entry.lead)}</p></div>`
  let body
  if (poem) body = `<div class="poem"><h1>${esc(entry.title)}</h1><span class="small" style="color:rgba(255,255,255,.75)">${esc(entry.subtitle)}</span><div style="margin-top:40px" role="img" aria-label="${esc(entry.lead)}">${poem.text.split('\n').map((l, i) => `<p style="animation-delay:${.4 + i * .42}s">${esc(l)}</p>`).join('')}</div></div><div class="pad stack" style="gap:26px;margin-top:20px">${text.map(b => block(entry, b)).join('')}</div>`
  else if (entry.world === 'runeterra') body = `<div class="hero">${stage(entry)}</div>${entry.media ? `<div class="pad" style="margin:-6px 0 18px">${credit(entry.media)}</div>` : ''}${title}<div class="layers stack" style="padding:28px 16px 0;${tint(tones(entry))}"></div>`
  else body = `<div class="hero">${stage(entry)}</div><div style="margin-top:14px">${title}</div><div class="pad stack" style="gap:26px;margin-top:28px">${text.map(b => block(entry, b)).join('')}${(entry.gallery ?? []).map(m => `<div class="stack" style="gap:8px">${img(entry.world, m, 'class="extra" style="width:100%;border-radius:14px"')}${credit(m)}</div>`).join('')}${entry.world === 'photography' && data.length ? `<h2>Aufnahme</h2>` : ''}${facts(data)}</div>`
  return `<section class="screen ${shellClass(entry.world)}${poem ? ' dark' : ''}" data-story="${entry.id}">${room(tones(entry))}<div class="scroll" style="padding-bottom:calc(var(--bottom) + 48px)">${body}<div class="after"${entry.world === 'runeterra' ? ' hidden' : ''}>${entry.world === 'runeterra' && data.length ? `<div class="pad" style="margin-top:20px">${facts(data)}</div>` : ''}${footer(entry)}</div></div>
  <div class="bar"><button class="round glass" data-do="back" aria-label="Zurück">${icon('back')}</button><div class="group glass">${markButton(entry, false)}</div></div></section>`
}
/** Geschichten hinter der Karte: Jede Schicht liegt unter der vorigen. */
function dig(entry, root) {
  const box = root.querySelector('.layers'); if (!box) return
  const layers = entry.blocks.filter(b => b.kind === 'paragraph')
  const depth = box.querySelectorAll('.layer').length, b = layers[depth]
  box.querySelector('[data-do=dig]')?.remove()
  const extra = (entry.gallery ?? [])[depth]
  box.insertAdjacentHTML('beforeend', `<div class="layer" style="--n:${depth}">${nature(b.nature)}${b.heading ? `<h3>${esc(b.heading)}</h3>` : ''}<p class="prose">${esc(b.text)}</p></div>${extra ? `<div class="stack" style="gap:8px">${img(entry.world, extra, 'class="extra"')}<div style="padding-inline:10px">${credit(extra)}</div></div>` : ''}${depth + 1 < layers.length ? `<button class="pill glass" style="justify-content:space-between;min-height:58px;border-radius:29px" data-do="dig"><b>Weiterlesen</b><span class="small">Schicht ${depth + 2} von ${layers.length}</span>${icon('down')}</button>` : ''}`)
  box.querySelectorAll('.extra').forEach(i => { i.style.borderRadius = '26px'; i.style.width = '100%' })
  root.querySelector('.splash')?.style.setProperty('--push', depth * .09)
  if (depth + 1 >= layers.length) root.querySelector('.after').hidden = false
  hydrate(box)
  if (depth) box.querySelectorAll('.layer')[depth].scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'center' })
}

function pickerScreen() {
  const list = Object.keys(WORLDS).filter(w => open[w])
  const front = { literature: () => { const all = open.literature.library.entries.flatMap(books).filter(b => b.cover); const pick = ['9783868207088', '9783257064230', '9783630874876'].map(i => all.find(b => b.isbn === i)).filter(Boolean); return bookStage('literature', pick.length > 2 ? pick : all, 290) },
    photography: () => { const all = open.photography.library.entries.filter(e => e.media); const pick = ['pho-osun', 'pho-feuertanz', 'pho-surfer-tahiti'].map(i => all.find(e => e.id === i)).filter(Boolean); return `<div class="prints">${(pick.length > 2 ? pick : all.slice(-3)).map(e => img('photography', e.media)).join('')}</div>` },
    music: () => { const all = open.music.library.entries.filter(e => e.media); return `<div class="crate">${all.slice(0, 3).map(e => img('music', e.media)).join('')}</div>` },
    runeterra: () => { const all = open.runeterra.library.entries.filter(e => e.media); const pick = ['rif-fortiche', 'rif-faker-zahlen', 'rif-ao-shin'].map(i => all.find(e => e.id === i)).filter(Boolean); return `<div class="splashes">${(pick.length > 2 ? pick : all.slice(0, 3)).map(e => img('runeterra', e.media)).join('')}</div>` } }
  return `<section class="screen dark w-photography" style="--canvas:#000">${list.map((w, i) => `<div class="room" data-room="${w}" style="${tint(WORLDS[w].tones)};transition:opacity .8s;opacity:${i ? 0 : 1}"><i></i><i></i><i></i></div>`).join('')}<span class="year">2027</span><div class="worlds">${list.map(w => `<article class="world dark w-${w}" data-world="${w}"><div class="stage">${front[w]()}</div><div class="pad"><p class="name">${esc(open[w].recipient)}</p><h2>${WORLDS[w].title}</h2><p style="color:var(--quiet)">${WORLDS[w].tagline}</p><div class="actions"><button class="main" data-do="enter" data-id="${w}">Öffnen</button></div></div></article>`).join('')}</div><div class="dots">${list.map((w, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></section>`
}

// ——— Zeigen ———
let motion = []
function show(html, after) {
  const draw = () => {
    motion.forEach(stop => stop()); motion = []
    app.innerHTML = html
    hydrate(app); app.querySelectorAll('.books').forEach(turnable); app.querySelectorAll('.photo').forEach(lensable)
    const picker = app.querySelector('.worlds'); if (picker) watchPicker(picker)
    after?.()
  }
  if (document.startViewTransition && !still.matches && app.firstChild) document.startViewTransition(draw); else draw()
}
function render() {
  const state = history.state ?? {}
  if (state.story && world) { const entry = find(world, state.story); if (entry) return show(storyScreen(entry), () => { const root = app.firstElementChild; dig(entry, root) }) }
  if (!world) return show(pickerScreen())
  show({ today: todayScreen, archive: archiveScreen, notes: notesScreen }[tab](), () => { if (tab === 'today' && !params.get('film') && !store.get('intro.' + world) && edition(world).kind !== 'eve') introSheet() })
}
function watchPicker(picker) {
  const dots = app.querySelectorAll('.dots i'), rooms = app.querySelectorAll('[data-room]')
  const update = () => { const i = Math.round(picker.scrollLeft / picker.clientWidth); dots.forEach((d, n) => d.classList.toggle('on', n === i)); rooms.forEach((r, n) => { r.style.opacity = n === i ? 1 : 0 }) }
  picker.addEventListener('scroll', update, { passive: true })
  const last = [...picker.children].findIndex(c => c.dataset.world === store.get('last'))
  if (last > 0) { picker.scrollLeft = last * picker.clientWidth; update() }
}
/** Bücher lassen sich mit dem Finger drehen und wiegen sich sonst leicht. */
function turnable(box) {
  const shelf = box.firstElementChild, rest = Number(box.dataset.rest); let angle = rest, held = null, frame
  const paint = () => shelf.style.setProperty('--ry', angle + 'deg'); paint()
  box.addEventListener('pointerdown', e => { held = { x: e.clientX, angle }; box.setPointerCapture(e.pointerId) })
  box.addEventListener('pointermove', e => { if (held) { angle = held.angle + (e.clientX - held.x) * .7; paint() } })
  const free = () => { held = null }
  box.addEventListener('pointerup', free); box.addEventListener('pointercancel', free)
  const loop = time => { if (!held) angle += (rest - angle) * .06; shelf.style.setProperty('--sway', still.matches ? '0deg' : Math.sin((window.__time ?? time) / 2300) * 6 + 'deg'); paint(); frame = requestAnimationFrame(loop) }
  frame = requestAnimationFrame(loop); motion.push(() => cancelAnimationFrame(frame))
}
function lensable(photo) {
  const glass = photo.querySelector('.lens'); if (!glass) return
  const copy = glass.querySelector('img'), zoom = 2.5; let at = [.8, .74]
  const place = () => { const w = photo.clientWidth, h = w / Number(photo.dataset.ratio); glass.style.left = at[0] * w + 'px'; glass.style.top = at[1] * h + 'px'; copy.style.width = w * zoom + 'px'; copy.style.left = 69 - at[0] * w * zoom + 'px'; copy.style.top = 69 - at[1] * h * zoom + 'px' }
  photo.moveLens = (x, y) => { glass.classList.remove('free'); at = [x, y]; place() }
  glass.addEventListener('pointerdown', e => { glass.setPointerCapture(e.pointerId); glass.classList.add('free'); e.preventDefault() })
  glass.addEventListener('pointermove', e => { if (!glass.hasPointerCapture(e.pointerId)) return; const r = photo.getBoundingClientRect(); at = [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; place() })
  place(); addEventListener('resize', place); motion.push(() => removeEventListener('resize', place))
}

function sheet(html, ready) {
  const box = document.createElement('div'); box.className = `sheet ${shellClass(world)}`; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.innerHTML = `<div>${html}</div>`
  const close = () => box.remove()
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-close]')) close() })
  box.addEventListener('keydown', e => { if (e.key === 'Escape') close() })
  app.append(box); ready?.(box, close)
}
function noteSheet(entry) {
  sheet(`<h3>${esc(entry.prompt ?? entry.title)}</h3><textarea aria-label="Dein Gedanke">${esc(notes()[entry.id]?.text ?? '')}</textarea><button class="main">Sichern</button>`, (box, close) => {
    const area = box.querySelector('textarea'); area.focus()
    box.querySelector('.main').onclick = () => {
      const all = notes(), text = area.value.trim(); if (text) all[entry.id] = { text, on: iso(new Date()) }; else delete all[entry.id]
      if (!store.set('notes', all)) return alert('Das konnte nicht gesichert werden. Ist der Speicher voll oder „Privates Surfen“ an?')
      close()
      const card = app.querySelector(`button.card[data-do="note"][data-id="${entry.id}"]`)
      if (card) card.outerHTML = noteCard(entry, notes()[entry.id]); else render()
    }
  })
}
function settingsSheet() {
  const look = store.get('look', 'auto')
  sheet(`<h2>Einstellungen</h2><label class="stack" style="gap:6px"><span class="small">Anrede</span><input value="${esc(store.get('name.' + world, open[world].recipient))}" autocomplete="given-name"></label>
  ${world === 'literature' ? `<div class="stack" style="gap:6px"><span class="small">Erscheinungsbild</span><div class="seg">${[['auto', 'System'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([id, n]) => `<button aria-pressed="${look === id}" data-look="${id}">${n}</button>`).join('')}</div></div>` : ''}
  <button class="pill glass" data-intro>${icon(WORLDS[world].icons[0])}Über diesen Kalender</button>
  <button class="pill glass" data-export>${icon('share')}Alle Gedanken sichern</button>
  <a class="pill glass" href="${BASE}${{ literature: 'worte', photography: 'bilder', runeterra: 'karte', music: 'klang' }[world]}/erinnerung.ics">${icon('bell')}Tägliche Erinnerung um 8 Uhr</a>
  <p class="small">Legt im Kalender einen Termin an, der jeden Morgen um 8 Uhr an den neuen Beitrag erinnert. Danach „Alle hinzufügen“ wählen.</p>
  <p class="small">Gemerktes und Gedanken bleiben auf diesem Gerät. Es gibt kein Konto, keine Werbung und keine Auswertung. Dieser Kalender ist ein privates Geschenk. Buchumschläge und Bilder gehören den genannten Verlagen, Museen und Studios.</p><button class="main" data-close>Fertig</button>`, box => {
    box.querySelector('input').onchange = e => { store.set('name.' + world, e.target.value.trim()) }
    box.querySelectorAll('[data-look]').forEach(b => { b.onclick = () => { store.set('look', b.dataset.look); box.remove(); render() } })
    box.querySelector('[data-intro]').onclick = () => { box.remove(); introSheet() }
    box.querySelector('[data-export]').onclick = async () => {
      const text = Object.entries(notes()).map(([id, n]) => `${find(world, id)?.title ?? id}\n${n.text}`).join('\n\n') || 'Noch keine Gedanken notiert.'
      try { await (navigator.share ? navigator.share({ title: 'Meine Gedanken 2027', text }) : navigator.clipboard.writeText(text)) } catch { /* abgebrochen */ }
    }
  })
}

const actions = {
  enter: id => { world = id; tab = 'today'; store.set('last', id); history.pushState({}, ''); render(); },
  worlds: () => { world = null; history.pushState({}, ''); render() },
  tab: id => { tab = id; render() },
  open: (id, node) => { const hero = node.closest('.screen')?.querySelector('.hero') ?? node; hero.style.viewTransitionName = 'hero'; history.pushState({ story: id }, ''); render(); },
  back: () => history.back(),
  settings: settingsSheet,
  filter: () => { onlyMarked = !onlyMarked; render() },
  mark: (id, node) => { const list = marks(), on = list.includes(id); store.set('marks', on ? list.filter(m => m !== id) : [...list, id]); node.innerHTML = icon(on ? 'mark' : 'marked'); node.setAttribute('aria-label', on ? 'Merken' : 'Nicht mehr merken') },
  note: id => noteSheet(find(world, id)),
  turn: (_, node) => node.setAttribute('aria-expanded', node.getAttribute('aria-expanded') !== 'true'),
  dig: (_, node) => { const root = node.closest('.screen'); dig(find(world, root.dataset.story), root) },
  look: (_, node) => {
    const photo = node.closest('.hero, div:has(> .photo)').querySelector('.photo') ?? app.querySelector('.photo'), on = node.dataset.on === '1', [x, y] = on ? [.8, .74] : JSON.parse(photo.dataset.focus)
    photo.moveLens(x, y); node.dataset.on = on ? '' : '1'; node.querySelector('span').textContent = on ? 'Detail zeigen' : node.dataset.label
  }
}
app.addEventListener('click', event => { const node = event.target.closest('[data-do]'); if (node) actions[node.dataset.do]?.(node.dataset.id, node) })
addEventListener('popstate', () => { render(); if (!history.state?.story) setTimeout(hint, 700) })

// ——— Start ———
async function start() {
  const locks = await (await fetch(BASE + 'schloesser.json?v=' + VERSION, { cache: 'no-cache' })).json()
  const words = store.get('words', {})
  for (const id of Object.keys(locks)) if (params.get(id)) words[id] = params.get(id)
  if (params.get('k')) for (const id of Object.keys(locks)) if (!words[id]) words['?' + id] = params.get('k')
  for (const id of Object.keys(locks)) {
    const word = words[id] ?? words['?' + id]; if (!word) continue
    try {
      const key = await openKey(id, word, locks[id])
      const library = JSON.parse(new TextDecoder().decode(await unlock(await load(locks[id].data), key)))
      open[id] = { key, library, recipient: library.recipient, dedication: library.dedication, intro: library.intro, topics: library.topics }
      words[id] = word
    } catch (error) { if (!(error instanceof DOMException) && error.name !== 'OperationError') throw error }
    delete words['?' + id]
  }
  if (!Object.keys(open).length) return gate(locks)
  store.set('words', words)
  // Auf der eigenen Seite (worte/, bilder/, karte/) gibt es nur den eigenen Kalender, auch wenn auf dem Gerät mehrere freigeschaltet sind.
  const home = { worte: 'literature', bilder: 'photography', karte: 'runeterra', klang: 'music' }[location.pathname.split('/').filter(Boolean).pop()]
  if (home && open[home]) for (const id of Object.keys(open)) if (id !== home) delete open[id]
  const linked = Object.keys(locks).filter(id => params.get(id) && open[id])
  world = home && open[home] ? home : linked.length === 1 ? linked[0] : many() ? (params.get('welt') || null) : Object.keys(open)[0]
  history.replaceState({}, '')
  render()
  if (!edition(world ?? Object.keys(open)[0]).entry) hint()
  if ('serviceWorker' in navigator) navigator.serviceWorker.register(BASE + 'sw.js').catch(() => {})
}
function gate() {
  app.innerHTML = `<section class="screen dark w-photography">${room(['#FF8A1F', '#0E9E8C', '#2F6BFF'])}<form class="gate"><img src="${document.querySelector('link[rel=apple-touch-icon]').href}" alt=""><h1>Dein Kalender</h1><p class="lead">Gib die Worte von deiner Karte ein.</p><input autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Worte von deiner Karte" placeholder="wort-wort-wort-code"><button class="main">Aufschließen</button><p class="small" role="status"></p></form></section>`
  app.querySelector('form').onsubmit = event => {
    event.preventDefault()
    const word = app.querySelector('input').value.trim().toLowerCase().replace(/\s+/g, '-'); if (!word) return
    app.querySelector('[role=status]').textContent = 'Einen Moment …'
    params.set('k', word); start().then(() => { const status = app.querySelector('[role=status]'); if (status) status.textContent = 'Das passt noch nicht. Schau noch einmal auf deine Karte.' })
  }
}
/** Einmaliger Hinweis, wie der Kalender auf den Home-Bildschirm kommt. */
function hint() {
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches
  if (!world || standalone || store.get('hinted') || params.get('film') || !/iPhone|iPad/.test(navigator.userAgent)) return
  const box = document.createElement('div'); box.className = `install glass ${world ? shellClass(world) : 'dark w-photography'}`
  box.innerHTML = `<span>Als App behalten: unten auf ${icon('share')} tippen, dann <b>„Zum Home-Bildschirm“</b>.</span><button class="round" aria-label="Schließen">${icon('close')}</button>`
  box.querySelector('button').onclick = () => { store.set('hinted', true); box.remove() }
  app.append(box)
}
// Neuer Tag, neue Entdeckung.
// Um Mitternacht (Ortszeit des Geräts) kommt der neue Beitrag, auch wenn die Seite die ganze Nacht offen bleibt.
// Ist gerade ein Beitrag geöffnet, wartet der Wechsel, bis er geschlossen wird.
let shownDay = today()
const dayCheck = () => { if (!document.hidden && today() !== shownDay && !history.state?.story) location.reload() }
document.addEventListener('visibilitychange', dayCheck)
addEventListener('focus', dayCheck)
addEventListener('pageshow', dayCheck)
addEventListener('popstate', () => setTimeout(dayCheck, 400))
setInterval(dayCheck, 20000)

start().catch(error => {
  console.error(error)
  app.innerHTML = `<section class="screen dark w-photography"><div class="gate"><h1>Gerade nicht erreichbar</h1><p class="lead">Prüfe bitte deine Internetverbindung und versuche es noch einmal.</p><button class="main">Noch einmal</button></div></section>`
  app.querySelector('.main').addEventListener('click', () => location.reload())
})
