// The site owns the handlers. The sandboxed document only supplies markup and styles.
export function mountGuestScreen(frame, onState) {
  // Schedule callbacks in the parent because scripts are disabled in the sandboxed frame.
  const window = frame.contentWindow
  const document = frame.contentDocument
  const app = document.getElementById('app')
  const $ = (s, el = app) => el.querySelector(s),
    $$ = (s, el = app) => [...el.querySelectorAll(s)]
  const esc = (s) =>
    String(s ?? '').replace(
      /[<>&"']/g,
      (x) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[x],
    )
  const icons = {
    home: 62338,
    'home-outline': 62339,
    grid: 62293,
    'grid-outline': 62294,
    location: 62404,
    'location-outline': 62405,
    calendar: 61903,
    'calendar-outline': 61910,
    person: 62629,
    'person-outline': 62636,
    'person-circle': 62633,
    'person-circle-outline': 62634,
    'chevron-forward': 62011,
    'chevron-forward-outline': 62015,
    'chevron-down': 62002,
    'chevron-down-outline': 62006,
    'chevron-back': 61993,
    'chevron-back-outline': 61997,
    'arrow-up': 61765,
    'arrow-up-outline': 61769,
    'arrow-forward': 61747,
    'arrow-forward-outline': 61751,
    close: 62026,
    'close-outline': 62030,
    checkmark: 61981,
    'checkmark-outline': 61991,
    'checkmark-circle': 61982,
    'checkmark-circle-outline': 61983,
    'checkmark-done': 61985,
    'checkmark-done-outline': 61989,
    'checkmark-sharp': 61992,
    add: 61699,
    'add-outline': 61703,
    remove: 62752,
    'remove-outline': 62756,
    warning: 63016,
    'warning-outline': 63017,
    'information-circle': 62360,
    'information-circle-outline': 62361,
    'help-circle': 62333,
    'help-circle-outline': 62334,
    'alert-circle': 61715,
    'alert-circle-outline': 61716,
    wifi: 63025,
    'wifi-outline': 63026,
    restaurant: 62773,
    'restaurant-outline': 62774,
    sparkles: 62860,
    'sparkles-outline': 62861,
    cube: 62104,
    'cube-outline': 62105,
    flower: 62242,
    'flower-outline': 62243,
    water: 63022,
    'water-outline': 63023,
    barbell: 61810,
    'barbell-outline': 61811,
    construct: 62086,
    'construct-outline': 62087,
    chatbubbles: 61975,
    'chatbubbles-outline': 61976,
    'chatbubble-ellipses': 61970,
    'chatbubble-ellipses-outline': 61971,
    'chatbubble-outline': 61973,
    'calendar-clear': 61904,
    'calendar-clear-outline': 61905,
    tennisball: 62917,
    'tennisball-outline': 62918,
    wine: 63028,
    'wine-outline': 63029,
    car: 61921,
    'car-outline': 61922,
    bus: 61891,
    'bus-outline': 61892,
    search: 62815,
    'search-outline': 62819,
    bed: 61840,
    'bed-outline': 61841,
    map: 62530,
    'map-outline': 62531,
    compass: 62083,
    'compass-outline': 62084,
    'trail-sign': 62953,
    'trail-sign-outline': 62954,
    walk: 63010,
    'walk-outline': 63011,
    business: 61894,
    'business-outline': 61895,
    leaf: 62386,
    'leaf-outline': 62387,
    camera: 61915,
    'camera-outline': 61916,
    image: 62350,
    'image-outline': 62351,
    images: 62353,
    'images-outline': 62354,
    pin: 62650,
    'pin-outline': 62651,
    navigate: 62572,
    'navigate-outline': 62576,
    list: 62395,
    'list-outline': 62399,
    time: 62941,
    'time-outline': 62942,
    create: 62098,
    'create-outline': 62099,
    pencil: 62620,
    'pencil-outline': 62621,
    trash: 62962,
    'trash-outline': 62966,
    'trash-bin': 62963,
    'trash-bin-outline': 62964,
    'ellipsis-horizontal': 62158,
    'ellipsis-horizontal-outline': 62162,
    pause: 62611,
    'pause-outline': 62615,
    play: 62662,
    'play-outline': 62678,
    expand: 62176,
    'expand-outline': 62177,
    contract: 62089,
    'contract-outline': 62090,
    menu: 62545,
    'menu-outline': 62546,
    options: 62602,
    'options-outline': 62603,
    heart: 62314,
    'heart-outline': 62327,
    bookmark: 61864,
    'bookmark-outline': 61865,
    bicycle: 61846,
    'bicycle-outline': 61847,
    key: 62371,
    'key-outline': 62372,
    'lock-closed': 62407,
    'lock-closed-outline': 62408,
    call: 61912,
    'call-outline': 61913,
    'paper-plane': 62605,
    'paper-plane-outline': 62606,
    settings: 62827,
    'settings-outline': 62828,
    notifications: 62581,
    'notifications-outline': 62591,
    mail: 62512,
    'mail-outline': 62516,
    pricetag: 62698,
    'pricetag-outline': 62699,
    ticket: 62938,
    'ticket-outline': 62939,
    sunny: 62893,
    'sunny-outline': 62894,
    moon: 62560,
    'moon-outline': 62561,
    'partly-sunny': 62608,
    'partly-sunny-outline': 62609,
    'cloud-outline': 62045,
    headset: 62311,
    'headset-outline': 62312,
    'car-sport': 61924,
    'car-sport-outline': 61925,
    flag: 62224,
    'flag-outline': 62225,
    receipt: 62734,
    'receipt-outline': 62735,
    bag: 61783,
    'bag-outline': 61793,
    storefront: 62887,
    'storefront-outline': 62888,
    people: 62623,
    'people-outline': 62627,
    enter: 62170,
    'enter-outline': 62171,
    exit: 62173,
    'exit-outline': 62174,
    'log-in': 62413,
    'log-in-outline': 62414,
    'log-out': 62416,
    'log-out-outline': 62417,
    eye: 62182,
    'eye-outline': 62186,
    'radio-button-on': 62723,
    'radio-button-on-outline': 62724,
    'radio-button-off': 62720,
    'radio-button-off-outline': 62721,
    'chevron-up': 62017,
    'chevron-up-outline': 62021,
    accessibility: 61696,
    'accessibility-outline': 61697,
    'person-add': 62630,
    'person-add-outline': 62631,
    school: 62812,
    'school-outline': 62813,
    cafe: 61897,
    'cafe-outline': 61898,
    'color-wand': 62080,
    'color-wand-outline': 62081,
    'musical-notes': 62569,
    'musical-notes-outline': 62570,
    'arrow-down': 61741,
    'arrow-down-outline': 61745,
    book: 61861,
    'book-outline': 61862,
    library: 62389,
    'library-outline': 62390,
    'swap-horizontal': 62896,
    'swap-horizontal-outline': 62897,
    'swap-vertical': 62899,
    'swap-vertical-outline': 62900,
    'arrow-back': 61735,
    'arrow-back-outline': 61739,
    refresh: 62740,
    'refresh-outline': 62744,
    'add-circle': 61700,
    'add-circle-outline': 61701,
    download: 62137,
    'download-outline': 62138,
    'reorder-two': 62764,
    'reorder-two-outline': 62765,
    'document-text': 62131,
    'document-text-outline': 62132,
    reader: 62731,
    'reader-outline': 62732,
    help: 62329,
    'help-outline': 62336,
    globe: 62287,
    'globe-outline': 62288,
    glasses: 62284,
    'glasses-outline': 62285,
    'git-branch': 62266,
    'git-branch-outline': 62267,
    layers: 62383,
    'layers-outline': 62384,
    'shield-checkmark': 62840,
    'shield-checkmark-outline': 62841,
  }
  const icon = (name, solid = false) =>
    `<i aria-hidden="true">${String.fromCodePoint(icons[solid ? name : name + '-outline'] || icons[name])}</i>`
  const glyph = (name, color = '') => `<span class="glyph ${color}">${icon(name)}</span>`
  const arrow = `<span class="arrow">${icon('chevron-forward')}</span>`
  const cmd = (id, task = id) => `data-od-id="${id}" data-do="${task}" type="button"`
  const circle = (id, symbol, label, task = id) =>
    `<button ${cmd(id, task)} class="circle" aria-label="${label}">${icon(symbol)}</button>`
  const copy = (name, detail = '') =>
    `<span class="copy">${name}${detail ? `<small>${detail}</small>` : ''}</span>`
  const row = (id, task, lead, title, sub = '') =>
    `<button class="row" ${cmd(id, task)}>${lead}${copy(title, sub)}${arrow}</button>`
  const money = (n) =>
    new Intl.NumberFormat('cs-CZ', {
      style: 'currency',
      currency: 'CZK',
      minimumFractionDigits: n % 1 ? 2 : 0,
    }).format(n)
  const fold = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const tabs = [
    ['Doma', 'home', 'doma'],
    ['Služby', 'grid', 'sluzby'],
    ['Okolí', 'location', 'okoli'],
    ['Můj pobyt', 'calendar', 'muj-pobyt'],
  ]
  const services = {
    clean: ['Úklid pokoje', 'sparkles', ''],
    supply: ['Potřeby do pokoje', 'cube', 'warm'],
    repair: ['Opravy', 'construct', 'neutral'],
    order: ['Jídlo na pokoj', 'restaurant', 'warm'],
    bar: ['Restaurace a bar', 'wine', 'warm'],
    massage: ['Masáže', 'flower', ''],
    spa: ['Wellness', 'water', 'neutral'],
    gym: ['Posilovna', 'barbell', 'neutral'],
    tennis: ['Tenis', 'tennisball', 'neutral'],
    events: ['Hotelový program', 'calendar', 'neutral'],
    park: ['Parkování', 'car', 'warm'],
    bus: ['Doprava', 'bus', 'warm'],
    area: ['Okolí hotelu', 'location', 'neutral'],
    trip: ['Plán výletu', 'map', 'neutral'],
    hotel: ['Informace o hotelu', 'information-circle', ''],
    room: ['Informace o pokoji', 'bed', ''],
    desk: ['Recepce', 'chatbubbles', 'warm'],
    lost: ['Ztráty a nálezy', 'search', 'warm'],
  }
  const groups = [
    ['Pokojové služby', 'Úklid, vybavení a opravy', 'sparkles', '', ['clean', 'supply', 'repair']],
    ['Jídlo a pití', 'Na pokoj, restaurace a bar', 'restaurant', 'warm', ['order', 'bar']],
    ['Wellness & SPA', 'Masáže, sauna a sport', 'flower', '', ['massage', 'spa', 'gym', 'tennis']],
    ['Hotelový program', 'Akce během pobytu', 'calendar', 'neutral', ['events']],
    [
      'Parkování a doprava',
      'Parkování, spoje a výlety',
      'car',
      'warm',
      ['park', 'bus', 'area', 'trip'],
    ],
    [
      'Hotel a recepce',
      'Informace a kontakt',
      'business',
      'warm',
      ['hotel', 'room', 'desk', 'lost'],
    ],
  ]
  const places = [
    [
      'Demo park',
      '400 m',
      'Zdarma',
      'park.jpg',
      'leaf',
      'neutral',
      25,
      55,
      'Venkovní park se vstupem zdarma.',
    ],
    [
      'Demo muzeum',
      '800 m',
      '150 Kč',
      'museum.jpg',
      'library',
      'warm',
      54,
      34,
      'Otevřeno od 10:00 do 18:00. Vstupné 150 Kč se platí na místě.',
    ],
    [
      'Demo vyhlídka',
      '1,4 km',
      'Zdarma',
      'city.png',
      'camera',
      'neutral',
      90,
      15,
      'Výhled na město. Otevřeno od 9:00 do 20:00, vstup zdarma.',
    ],
  ]
  const amenity = [
    'Kartáček na zuby',
    'Sprchový gel',
    'Toaletní papír',
    'Župan',
    'Malý ručník',
    'Velký ručník',
  ]
  const program = [
    ['Hudební večer', '14. 10.', '19:00–20:00', 0, 'Lobby · Volný vstup bez registrace'],
    ['Ranní jóga', '15. 10.', '8:00–9:00', 0, 'Sál Wellness'],
    ['Procházka s průvodcem', '15. 10.', '10:00–11:00', 100, 'Sraz na recepci'],
    ['Ranní jóga', '16. 10.', '8:00–9:00', 0, 'Sál Wellness'],
  ]
  const sample = {
    drafts: {},
    records: [],
    saved: [],
    plan: null,
    pause: false,
    messages: [],
  }
  let state = structuredClone(sample),
    tab = Number(app.dataset.tab),
    opened = '',
    query = '',
    modal = null,
    toastTimer,
    focusSource,
    scrollPause = 0
  function save() {
    refresh()
  }
  function refresh() {
    syncPreferences()
    if (tab === 3) {
      scrolls[tab] = $('.view').scrollTop
      const active = dialog.open ? focusSource : document.activeElement
      render()
      if (active && !active.isConnected) {
        const replacement =
          $$('[data-od-id]', stage).find((b) => b.dataset.odId === active.dataset.odId) ||
          $('[aria-current]', rail)
        if (dialog.open) focusSource = replacement
        else replacement.focus({ preventScroll: true })
      }
    }
    if (tab === 2 || modal === 'map') {
      for (const b of $$('[data-do^="heart:"]')) {
        const marked = state.saved.includes(Number(b.dataset.do.split(':')[1]))
        b.setAttribute('aria-pressed', marked)
        b.innerHTML = icon('heart', marked)
      }
      if ($('.trip-btn'))
        $('.trip-btn').innerHTML = state.plan ? 'Můj plán výletu' : 'Naplánovat výlet'
    }
    if (tab === 0) updatePause()
  }
  let scrolls = [0, 0, 0, 0]
  const cells = (idx) => icon(tabs[idx][1]) + `<span>${tabs[idx][0]}</span>`
  app.innerHTML = `<div class="status" aria-hidden="true">9:41
 <svg viewBox="0 0 76 16" fill="currentColor"><rect x="1" y="9" width="3.3" height="5" rx="1"/><rect x="5.6" y="6.8" width="3.3" height="7.2" rx="1"/><rect x="10.2" y="4.4" width="3.3" height="9.6" rx="1"/><rect x="14.8" y="2" width="3.3" height="12" rx="1"/>
 <path d="M24 5.2a13.6 13.6 0 0 1 19 0l-2.1 2.2a10.7 10.7 0 0 0-14.8 0zm3.6 3.7a8.6 8.6 0 0 1 11.8 0L37.2 11a5.6 5.6 0 0 0-7.4 0zm3.5 3.5a3.5 3.5 0 0 1 4.8 0l-2.4 2.5z"/>
 <rect x="49" y="2" width="23" height="12" rx="3.6" opacity=".55" fill="none" stroke="currentColor"/><rect x="50.8" y="3.7" width="19.3" height="8.6" rx="2.1"/><path d="M73.6 6Q77 8 73.6 10Z"/></svg></div>
 <header class="bar" data-od-id="app-header"><div class="logo">Otel<span>Apps</span></div><div class="tools">${circle('notifications', 'alert-circle', 'Oznámení', 'inbox')}${circle('profile', 'person', 'Profil hosta')}</div></header>
 <main class="stage" data-od-id="obsah"></main>
 <footer class="foot"><nav aria-label="Hlavní navigace" data-od-id="navigace" class="rail" style="--at:${tab}">
 <div class="lens" aria-hidden="true"></div>${tabs.map((t, i) => `<button ${cmd('nav-' + t[2], 'tab:' + i)}>${cells(i)}</button>`).join('')}</nav></footer>
 <div role="status" class="toast" hidden></div><dialog aria-labelledby="modal-heading" data-od-id="detail"></dialog>`
  const stage = $('.stage'),
    rail = $('.rail'),
    dialog = $('dialog')
  $('[data-do=inbox]').innerHTML =
    '<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 5 2 5 2 7H3.5c0-2 2-2 2-7ZM10 20a2.5 2.5 0 0 0 4 0"/></svg>'
  function home() {
    const belt = (ids, index) =>
      `<div class="belt" data-od-id="pas-${index}" role="group" aria-label="Rychlé akce ${index}">${ids
        .map((id) => {
          const [name, ic, tone] = services[id]
          return `<button ${cmd('rychle-' + id, 'svc:' + id)} class="action">${glyph(ic, tone)}${name}</button>`
        })
        .join('')}</div>`
    return `<section class="view home" data-od-id="doma">
 <div class="hello">
 <button class="roomlink" ${cmd('room-shortcut', 'tab:3')}><span class="tag">${icon('key')}Pokoj 204${icon('chevron-forward')}</span></button>
 <button ${cmd('assistant', 'chat')} class="orbit" aria-label="Otevřít hotelového asistenta"><img src="/guest-demo/demo-asistent.png" width="630" height="630" alt=""></button>
 <div class="intro"><h1 data-od-id="pozdrav">Dobrý den</h1><p>Jak vám můžu pomoci?</p></div></div>
 <section class="quick" data-od-id="rychle-akce">
 <div class="split"><button class="text-btn" ${cmd('rychle-nadpis', 'all-services')}>Zobrazit vše ${icon('arrow-forward')}</button><button class="pause" ${cmd('pause')} aria-label="Pozastavit pohyb"></button></div>
 ${belt(['events', 'order', 'clean', 'supply', 'massage', 'repair'], 1)}
 ${belt(['bar', 'park', 'bus', 'tennis', 'spa', 'desk', 'hotel'], 2)}</section>
 <form data-od-id="zprava" class="inputbar" id="composer"><input data-od-id="text-zpravy" aria-label="Zpráva asistentovi" name="msg" placeholder="Napište, co potřebujete…" autocomplete="off" maxlength="500"><button class="send" data-od-id="odeslat" aria-label="Odeslat zprávu nebo otevřít chat">${icon('arrow-up')}</button></form></section>`
  }
  function catalogue() {
    const rows = groups
      .map(([name, desc, ic, tone, ids], i) => {
        const term = fold(query)
        const list = ids.filter(
          (id) =>
            fold(services[id][0] + ' ' + (searchTerms[id] || '')).includes(term) ||
            fold(name).includes(term),
        )
        if (!list.length) return ''
        let direct = ids.length === 1,
          open = !direct && (opened === String(i) || !!query)
        return `<div class="plate category ${open ? 'open' : ''}" data-od-id="kategorie-${i}">
  <button ${cmd('sluzba-' + i, direct ? 'svc:' + ids[0] : 'group:' + i)} ${direct ? '' : `aria-expanded="${open}" aria-controls="items-${i}"`}>
  ${glyph(ic, tone)}${copy(name, desc)}${direct ? arrow : `<span class="arrow">${icon('chevron-down')}</span>`}</button>
  ${direct ? '' : `<div class="subs" id="items-${i}" ${open ? '' : 'inert'}><div>${list.map((id) => `<button ${cmd('detail-' + id, 'svc:' + id)}>${glyph(services[id][1], services[id][2])}<span>${services[id][0]}</span>${arrow}</button>`).join('')}</div></div>`}</div>`
      })
      .join('')
    return (
      rows ||
      `<div class="panel empty">Tuto službu se nepodařilo najít.<br><button class="text-btn" ${cmd('reset-search', 'clear')}>Zobrazit všechny služby</button></div>`
    )
  }
  function list() {
    return `<section class="view services" data-od-id="sluzby"><div class="title-line"><h1 data-od-id="sluzby-title">Hotelové služby</h1></div>
 <div class="glass searchbox">${icon('search')}<input data-od-id="hledat" id="search" aria-label="Hledat službu" autocomplete="off" placeholder="Hledat službu" value="${esc(query)}" maxlength="75"><button class="mini" ${cmd('clear')} aria-label="Smazat hledání" ${query ? '' : 'hidden'}>${icon('close')}</button></div>
 <div class="categories block" data-od-id="skupiny-sluzeb">${catalogue()}</div></section>`
  }
  function mapView(big = false) {
    return `<div class="map ${big ? 'full' : ''}" data-od-id="${big ? 'velka-' : ''}mapa">${places.map(([name, , , , , , x, y], i) => `<div class="marker" style="--x:${x}%;--y:${y}%"><button ${cmd((big ? 'map-detail-' : 'pin-') + i, 'place:' + i)} aria-label="${name}">${i + 1}</button></div>`).join('')}
 <div class="marker hotel" style="--x:10%;--y:66%"><button ${cmd(big ? 'hotel-full' : 'hotel-map', 'svc:hotel')} aria-label="Otel Demo">H</button></div>
 ${big ? '' : circle('expand', 'expand', 'Zvětšit mapu', 'map')}<span class="key">Schematická mapa</span></div>`
  }
  function placeRows(prefix = 'list') {
    return `<div class="block places">${places
      .map(([name, d, p, file], i) => {
        const marked = state.saved.includes(i)
        return `<article data-od-id="${prefix}-misto-${i}" class="panel place"><button ${cmd(prefix + '-place-' + i, 'place:' + i)}><img class="thumb" src="/guest-demo/demo-${file}" alt="" width="78" height="66">${copy(name, d + ' &nbsp;·&nbsp; ' + p)}</button>
 <button class="mini" ${cmd(prefix + '-save-' + i, 'heart:' + i)} aria-label="Oblíbené místo ${name}" aria-pressed="${marked}">${icon('heart', marked)}</button></article>`
      })
      .join('')}</div>`
  }
  function nearby() {
    return `<section class="view near" data-od-id="okoli"><div class="title-line"><h1 data-od-id="okoli-title">Okolí hotelu</h1></div>
 ${mapView()}<div class="split"><h2 data-od-id="mista-title">Kam vyrazit</h2><button ${cmd('route', 'svc:bus')} class="text-btn">${icon('bus')} Doprava</button></div>
 ${placeRows()}<button ${cmd('plan', 'svc:trip')} class="trip-btn cta">${state.plan ? 'Můj plán výletu' : 'Naplánovat výlet'}</button></section>`
  }
  function stay() {
    const n = Object.keys(state.drafts).length
    const latest = (booking) => {
      const record = state.records.find((r) => isBooking(r) === booking)
      if (record) return esc(record.name)
      return booking ? 'Klasická masáž · Ukázka' : 'Zatím tu nic není.'
    }
    return `<section class="view stay" data-od-id="muj-pobyt"><div class="title-line"><h1 data-od-id="pobyt-title">Můj pobyt</h1></div>
 <article class="booking panel" data-od-id="pobyt-karta">
 <button class="room-photo" ${cmd('room-204', 'svc:room')}><span class="tag">Během pobytu</span>
 <span class="room-pane"><span><strong>Pokoj 204</strong><small>Otel Demo &nbsp;·&nbsp; 2 osoby</small></span></span></button>
 <small>Ilustrační fotografie</small>
 <div class="dates"><span><small>Plánovaný příjezd</small><b>13. 10. 2026 15:00</b></span><span><small>Plánovaný odjezd</small><b>16. 10. 2026 11:00</b></span></div>
 <button class="glass" ${cmd('arrival-info', 'arrival')}>Pokyny k příjezdu</button></article>
 ${state.plan ? `<div class="panel history">${row('stay-plan', 'svc:trip', glyph('map', 'neutral'), 'Plán výletu', state.plan.day + '. 10. · ' + state.plan.stops.map((i) => places[i][0]).join(', '))}</div>` : ''}
 ${
   n
     ? `<div class="split"><h2 data-od-id="draft-title">Rozpracováno <span class="count">${n}</span></h2></div>
 <div class="panel" data-od-id="rozepsane">${Object.entries(state.drafts)
   .map(([id, d]) => {
     const [, ic, tone] = services[d.id || id]
     return row(
       'draft-' + id,
       d.form.eventId != null ? 'event:' + d.form.eventId : 'svc:' + id,
       glyph(ic, tone),
       esc(d.name),
       esc(d.detail),
     )
   })
   .join('')}</div>`
     : ''
 }
  <div class="panel history" data-od-id="prehled">
 ${row('link-records', 'records:requests', '', 'Požadavky a objednávky', latest(false))}
 ${row('link-bookings', 'bookings', '', 'Rezervace služeb', latest(true))}
 ${row('link-drafts', 'drafts', '', 'Rozpracované', n ? String(n) : 'Zatím tu nic není.')}
 ${row('link-plans', 'plans', '', 'Plány výletů', state.plan ? 'Můj plán výletu' : 'Zatím tu nic není.')}
 ${linkGroup('stays')}
 ${row('stay-hotel', 'svc:hotel', icon('information-circle'), 'Informace o hotelu')}${row('stay-desk', 'svc:desk', icon('chatbubbles'), 'Kontaktovat recepci')}</div></section>`
  }
  function render(move = 0) {
    document.title = tabs[tab][0] + ' · OtelApps'
    rail.style.setProperty('--at', tab)
    $$('button', rail).forEach((btn, i) => {
      if (i === tab) btn.setAttribute('aria-current', 'page')
      else btn.removeAttribute('aria-current')
    })
    stage.innerHTML = [home, list, nearby, stay][tab]()
    $('.view').scrollTop = scrolls[tab]
    if (move && !reduce.matches)
      stage.firstElementChild.animate([{ opacity: 0.45 }, { opacity: 1 }], {
        duration: 320,
        easing: 'cubic-bezier(.15,.83,.3,1)',
      })
    if (tab === 0) {
      updatePause()
      startMotion()
    }
  }
  function go(next) {
    if (dialog.open) dialog.close()
    if (tab === next) {
      $('.view').scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' })
      return
    }
    const move = Math.sign(next - tab)
    scrolls[tab] = $('.view').scrollTop
    tab = next
    render(move)
  }

  let dragging = null,
    ignoreClick = false
  rail.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    dragging = { start: e.clientX, idx: tab, id: e.pointerId }
    ignoreClick = false
  })
  rail.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== dragging.id) return
    if (Math.abs(e.clientX - dragging.start) < 6 && !ignoreClick) return
    if (!ignoreClick) {
      rail.setPointerCapture(e.pointerId)
      rail.classList.add('grab')
    }
    ignoreClick = true
    const box = rail.getBoundingClientRect()
    const pos = Math.max(0, Math.min(3, ((e.clientX - box.left) * 4) / box.width - 0.5))
    rail.style.setProperty('--at', pos)
    dragging.idx = Math.round(pos)
  })
  function endDrag(e) {
    if (!dragging) return
    rail.classList.remove('grab')
    if (ignoreClick && e.type === 'pointerup') go(dragging.idx)
    rail.style.setProperty('--at', tab)
    dragging = null
  }
  rail.addEventListener('pointerup', endDrag)
  rail.addEventListener('pointercancel', endDrag)
  rail.addEventListener('lostpointercapture', endDrag)
  rail.addEventListener('pointerleave', () => {
    if (!ignoreClick) dragging = null
  })
  rail.addEventListener('click', (e) => {
    if (ignoreClick && e.detail) {
      ignoreClick = false
      e.stopPropagation()
    }
  })
  function updatePause() {
    const b = $('.pause')
    if (!b) return
    const stopped = state.pause || reduce.matches
    b.innerHTML = icon(stopped ? 'play' : 'pause', true)
    b.setAttribute('aria-label', stopped ? 'Spustit posouvání' : 'Pozastavit posouvání')
    b.hidden = reduce.matches
  }
  reduce.addEventListener('change', updatePause)
  function startMotion() {
    for (const [i, el] of $$('.belt').entries()) {
      let pos = i ? 35 : 0,
        dir = i ? -1 : 1,
        held = false,
        last = 0,
        wait = globalThis.performance.now() + 3500
      el.scrollLeft = pos
      const stop = () => {
        wait = globalThis.performance.now() + 5000
        pos = el.scrollLeft
      }
      el.onpointerdown = () => {
        held = true
        stop()
      }
      el.onpointerup =
        el.onpointercancel =
        el.onpointerleave =
          () => {
            held = false
            stop()
          }
      el.onwheel = el.ontouchend = el.onfocusin = stop
      function move(t) {
        if (!el.isConnected) return
        if (
          !state.pause &&
          !reduce.matches &&
          !held &&
          !el.matches(':hover,:focus-within') &&
          t > wait
        ) {
          pos += Math.min(50, t - last) * 0.018 * dir
          const end = el.scrollWidth - el.clientWidth
          if (pos >= end || pos <= 0) {
            dir *= -1
            pos = Math.max(0, Math.min(pos, end))
          }
          el.scrollLeft = pos
        } else if (!state.pause) pos = el.scrollLeft
        last = t
        globalThis.requestAnimationFrame(move)
      }
      globalThis.requestAnimationFrame(move)
    }
  }
  function filterServices(s) {
    query = s
    opened = ''
    $('.categories').innerHTML = catalogue()
    $('.searchbox button').hidden = !s
  }
  app.addEventListener('input', (e) => {
    if (e.target.id === 'search') filterServices(e.target.value)
  })
  function notify(msg) {
    const t = $('.toast')
    t.hidden = false
    t.textContent = msg
    globalThis.clearTimeout(toastTimer)
    toastTimer = globalThis.setTimeout(() => {
      t.hidden = true
    }, 2700)
  }
  app.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-do]')
    if (!b || b.disabled) return
    const [op, v] = b.dataset.do.split(':')
    if (op === 'tab') go(+v)
    else if (op === 'all-services') {
      query = ''
      opened = ''
      scrolls[1] = 0
      go(1)
    } else if (op === 'pause') {
      state.pause = !state.pause
      save()
    } else if (op === 'clear') {
      $('#search').value = ''
      filterServices('')
      $('#search').focus()
    } else if (op === 'group') {
      const group = b.parentElement,
        open = !group.classList.contains('open')
      opened = open ? v : ''
      for (const g of $$('.category:has(.subs)')) {
        const current = open && g === group
        g.classList.toggle('open', current)
        $('button', g).setAttribute('aria-expanded', current)
        $('.subs', g).inert = !current
      }
      globalThis.setTimeout(
        () => {
          if (!group.isConnected || !open) return
          const box = group.getBoundingClientRect(),
            scroll = $('.view')
          const overlap = box.bottom - rail.getBoundingClientRect().top + 14
          if (overlap > 0)
            scroll.scrollBy({
              top: Math.min(overlap, box.top - scroll.getBoundingClientRect().top - 10),
              behavior: reduce.matches ? 'instant' : 'smooth',
            })
        },
        reduce.matches ? 0 : 370,
      )
    } else if (op === 'heart') {
      state.saved = state.saved.includes(+v)
        ? state.saved.filter((i) => i !== +v)
        : [...state.saved, +v]
      save()
    } else handle(op, v, b)
  })

  const action = (text, task, kind = 'cta') =>
    `<button class="${kind}" ${cmd('akce-' + task.replaceAll(':', '-'), task)}>${text}</button>`
  const secondary = (text, task) => action(text, task, 'secondary')
  const note = (s) => `<p class="note">${s}</p>`
  const details = (items) =>
    `<div class="panel info"><dl>${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>`
  const demo = note('Místní ukázka pro pokoj 204. Hotelu se nic neodesílá.')
  function sheet(type, title, content, back = '') {
    if (!dialog.open) focusSource = document.activeElement
    modal = type
    dialog.innerHTML = `<div class="sheet" data-od-id="panel-${type}"><div class="handle"></div>
 <div class="sheet-head">${back ? circle('back', 'chevron-back', 'Zpět', back) : ''}<h2 tabindex="-1" data-od-id="nazev-panelu" id="modal-heading">${esc(title)}</h2>${circle('close', 'close', 'Zavřít')}</div>
 <div class="block">${content}</div></div>`
    if (!dialog.open) dialog.showModal()
    $('#modal-heading').focus({ preventScroll: true })
  }
  dialog.addEventListener('close', () => {
    if (dialog.open) return
    modal = null
    if (focusSource?.isConnected) focusSource.focus({ preventScroll: true })
  })
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })
  function profile() {
    sheet(
      'profil',
      'Profil hosta',
      panel(
        row(
          'account',
          'login',
          glyph('person'),
          state.guest ? esc(state.guest) : 'Přihlásit se',
          'Otel Demo · Pokoj 204',
        ) + linkGroup('stays', 'inbox', 'settings'),
      ) +
        panel(linkGroup('bookings', 'records', 'drafts', 'plans', 'favorites', 'conversations')) +
        demo,
    )
  }
  const information = {
    hotel: [
      [
        ['Hotel', 'Otel Demo'],
        ['Adresa', 'Ukázková 12, Demo město'],
        ['Příjezd', 'od 15:00'],
        ['Odjezd', 'do 11:00'],
        ['Snídaně', '7:00–10:00'],
        ['Recepce', '24 hodin'],
      ],
      'Snídani máte v ceně pobytu. Najdete ji v restauraci v přízemí.',
    ],
    room: [
      [
        ['Hotel', 'Otel Demo'],
        ['Pokoj', '204'],
        ['Počet osob', '2'],
        ['Příjezd', '13. 10. 2026 v 15:00'],
        ['Odjezd', '16. 10. 2026 v 11:00'],
      ],
      'Wi-Fi je v ceně pobytu. Údaje k připojení vám předá recepce. Návod k sejfu najdete v pokoji. Při odjezdu vraťte kartu na recepci.',
    ],
    spa: [
      [
        ['Bazén', '6:00–22:00'],
        ['Sauna', '16:00–22:00'],
        ['Posilovna', '6:00–22:00'],
      ],
      'Vstup máte v ceně pobytu. Rezervace není potřeba.',
      'massage',
      'Vybrat masáž',
    ],
    gym: [
      [
        ['Otevřeno', '6:00–22:00'],
        ['Vstup', 'V ceně pobytu'],
      ],
      'Do posilovny můžete přijít bez rezervace.',
      'spa',
      'Prozkoumat wellness',
    ],
    bar: [
      [
        ['Restaurace', '7:00–22:00'],
        ['Snídaně', '7:00–10:00'],
        ['Oběd', '11:30–14:30'],
        ['Večeře', '17:30–21:00'],
        ['Lobby bar', '16:00–23:00'],
      ],
      'Snídaně v přízemí je v ceně pobytu. O rezervaci stolu můžete požádat recepci.',
      'order',
      'Jídlo na pokoj',
    ],
    park: [
      [
        ['Přístup', '24 hodin denně'],
        ['Cena za noc', '200 Kč'],
      ],
      'O místo požádejte recepci. Parkování je zajištěné až po potvrzení hotelem.',
    ],
    bus: [
      [
        ['Demo nádraží', '1 km · 15 min pěšky'],
        ['Linka D1', '8:00–20:00'],
        ['Interval', '20 minut'],
        ['Jízdné', '30 Kč'],
      ],
      'Jde o ukázkovou dopravu. Taxi nebo odvoz vám může pomoci zajistit recepce.',
    ],
  }
  function openMap() {
    sheet(
      'map',
      'Mapa okolí',
      mapView(true) +
        note('Ukázkové rozmístění míst. Značka H označuje hotel.') +
        placeRows('map-list'),
    )
  }
  let placeBack = ''
  function place(i) {
    if (modal !== 'misto')
      placeBack =
        modal === 'favorites'
          ? 'favorites'
          : modal === 'map'
            ? 'map'
            : modal === 'plan'
              ? 'saved-plan'
              : ''
    const [name, d, price, file, , , , , desc] = places[i]
    sheet(
      'misto',
      name,
      `<div class="area-photo" style="background-image:url(/guest-demo/demo-${file})"></div>` +
        details([
          ['Pěšky od hotelu', d],
          ['Vstupné', price],
        ]) +
        `<p class="description">${desc}</p>` +
        note('Ukázkové místo · Ilustrační fotografie') +
        action(
          state.plan?.stops.includes(i) ? 'Upravit plán výletu' : 'Přidat do plánu výletu',
          'addstop:' + i,
        ) +
        secondary(
          state.saved.includes(i) ? 'Odebrat z oblíbených' : 'Uložit do oblíbených',
          'favorite:' + i,
        ),
      placeBack,
    )
  }
  function trip(add) {
    const selected = [...(state.plan?.stops ?? [])]
    if (add !== undefined && !selected.includes(add)) selected.push(add)
    const order = [...new Set([...selected, 0, 1, 2])]
    sheet(
      'vylet',
      'Plán výletu',
      `<form id="trip" class="block">
 <label class="field">Datum<select data-od-id="den-vyletu" name="day">${[14, 15, 16].map((d) => `<option value="${d}" ${state.plan?.day == d ? 'selected' : ''}>${d}. října 2026</option>`).join('')}</select></label>
 <fieldset class="choices"><legend>Vyberte místa a jejich pořadí</legend>
 ${order
   .map(
     (
       i,
     ) => `<div class="triprow"><label class="choice"><input data-od-id="zastavka-${i}" type="checkbox" name="stop" value="${i}" ${selected.includes(i) ? 'checked' : ''}><span>${places[i][0]}</span></label>
 <button class="mini" ${cmd('nahoru-' + i, 'up')} aria-label="Posunout výš · ${places[i][0]}">${icon('arrow-up')}</button>
 <button class="mini" ${cmd('dolu-' + i, 'down')} aria-label="Posunout níž · ${places[i][0]}">${icon('arrow-down')}</button></div>`,
   )
   .join('')}</fieldset>
 <p hidden role="alert" class="field-alert">Vyberte alespoň jedno místo.</p>
 ${note('Plán se uloží do Můj pobyt. Vstupenky ani dopravu tím nerezervujete.')}
 <button class="cta" data-od-id="ulozit-vylet">${state.plan ? 'Uložit změny' : 'Uložit plán'}</button></form>`,
    )
    syncOrder()
  }
  function syncOrder() {
    const rows = $$('.triprow')
    rows.forEach((r, i) => {
      const [a, b] = $$('button', r)
      a.disabled = i === 0
      b.disabled = i === rows.length - 1
    })
  }
  function events() {
    sheet(
      'program',
      'Hotelový program',
      `<section class="panel results">${program.map(([name, day, time, p], i) => row('udalost-' + i, 'event:' + i, glyph(i === 0 ? 'musical-notes' : i === 2 ? 'walk' : 'flower', 'neutral'), name, `${day} · ${time}<br>${p ? money(p) + ' za osobu' : 'Zdarma'}`)).join('')}</section>${note('Říjen 2026 · Časy jsou uvedeny v místním čase hotelu.')}`,
    )
  }
  function service(id) {
    if (id === 'order') return food(false)
    if (id === 'room')
      return sheet(
        'room',
        'Informace o vlastním pokoji',
        details(information.room[0]) +
          panel(linkGroup('arrival', 'key', 'stays')) +
          note(information.room[1]) +
          secondary('Napsat recepci', 'svc:desk'),
      )
    if (id === 'area') return go(2)
    if (id === 'trip') return trip()
    if (id === 'events') return events()
    if (information[id]) {
      const [lines, info, to, label] = information[id]
      return sheet(
        id,
        services[id][0],
        details(lines) +
          `<p class="description">${info}</p>` +
          (to ? action(label, 'svc:' + to) : '') +
          secondary('Napsat recepci', 'svc:desk'),
      )
    }
    editor(id)
  }
  const orders = [
    ['Hranolky (200 g)', 89.9],
    ['Hranolky (400 g)', 149.9],
    ['Hranolky (600 g)', 199.9],
    ['Džus', 29.9],
    ['Cappuccino', 39.9],
    ['Latte', 49.9],
  ]
  const massage = [
    ['Klasická masáž', 50, 1499.9],
    ['Klasická masáž', 80, 1999.9],
    ['Thajská masáž', 50, 1899.9],
    ['Thajská masáž', 80, 2199.9],
    ['Lymfatická masáž', 30, 1299.9],
  ]
  const searchTerms = {
    supply: 'vybavení ' + amenity.join(' '),
    clean: 'ložní prádlo',
    order: orders.flat().join(' '),
    bar: 'snídaně oběd večeře káva',
    spa: 'sauna bazén',
    gym: 'sport fitness',
    tennis: 'sport kurt',
    events: 'akce během pobytu ' + program.map((x) => x[0]).join(' '),
    bus: 'spoje taxi autobus',
    trip: 'výlety',
    desk: 'kontakt zpráva',
    room: 'wifi wi-fi internet',
    repair: 'závada',
  }
  const draftKey = (id, eventId) => (id === 'events' ? 'events-' + eventId : id)
  const timeLabel = (val) => (val === 'tennis' ? '14. 10. · 16:00–17:00' : '14. 10. · 12:30')
  const descriptions = {
    repair: ['Popis závady', 'Např. sprcha netěsní'],
    lost: ['Popis ztracené věci', 'Co hledáte a kde jste věc viděli naposledy?'],
    desk: ['Zpráva pro recepci', 'S čím potřebujete pomoci?'],
  }
  let workingId = '',
    editCache = null
  function editor(id, eventId = null, prepared = null) {
    workingId = id
    const previous = state.drafts[draftKey(id, eventId)]?.form || {}
    const f = prepared || previous
    const title = eventId === null ? services[id][0] : program[eventId][0]
    if (id === 'events' && eventId === 0)
      return sheet(
        'event',
        title,
        details([
          ['Datum', '14. 10. 2026'],
          ['Čas', program[0][2]],
          ['Místo', 'Lobby'],
        ]) + note('Vstup zdarma bez registrace.'),
        'events',
      )
    const select = (label, items) =>
      `<label class="field">${label}<select name="item" data-od-id="vyber">${items.map((x) => `<option ${f.item === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`
    const radios = (label, items) =>
      `<fieldset class="choices ${id === 'supply' ? 'supplies' : ''}"><legend>${label}</legend>${items.map((x, i) => `<label class="choice"><input data-od-id="moznost-${i}" name="item" type="radio" value="${x}" ${f.item === x || (!i && !f.item) ? 'checked' : ''}>${x}</label>`).join('')}</fieldset>`
    const qty = (
      max,
      label = 'Množství',
    ) => `<div class="split"><strong>${label}</strong><div class="qty" data-max="${max}"><button class="mini" ${cmd('minus')} aria-label="Ubrat">${icon('remove')}</button>
 <output aria-live="polite">${f.qty || 1}</output><button class="mini" ${cmd('plus')} aria-label="Přidat">${icon('add')}</button></div></div>`
    let content = ''
    if (id === 'clean')
      content =
        radios('Varianta úklidu', ['Běžný úklid', 'Výměna ložního prádla']) +
        note('Úklid probíhá od 9:00 do 16:00. Přesný čas nelze zaručit.')
    if (id === 'supply') content = radios('Co potřebujete?', amenity) + qty(4)
    if (id === 'order')
      content =
        select(
          'Oběd na pokoj',
          orders.map((x) => x[0]),
        ) +
        qty(5) +
        note('Oběd podáváme od 11:30 do 14:30. Ukázkové doručení je zdarma.')
    if (id === 'massage')
      content =
        select(
          'Druh masáže',
          massage.map((x) => `${x[0]} · ${x[1]} min`),
        ) +
        details([
          ['Ukázkový termín', timeLabel(id)],
          ['Počet osob', '1'],
        ])
    if (id === 'tennis')
      content =
        details([
          ['Termín', timeLabel(id)],
          ['Počet hráčů', '2 až 4'],
        ]) + note('Cena platí za celý kurt. Rakety a míčky jsou zahrnuté.')
    if (id === 'events') {
      const [, day, time, p, where] = program[eventId]
      content =
        `<input type="hidden" name="eventId" value="${eventId}">` +
        details([
          ['Datum', day + ' 2026'],
          ['Čas', time],
          ['Místo', where],
          ['Za osobu', p ? money(p) : 'Zdarma'],
        ]) +
        qty(4, 'Počet osob')
    }
    if (descriptions[id])
      content = `<label class="field">${descriptions[id][0]} (povinné)<textarea data-od-id="popis" name="desc" placeholder="${descriptions[id][1]}" aria-describedby="field-help" required maxlength="500" rows="3">${esc(f.desc)}</textarea><span hidden class="field-alert" role="alert" id="field-help">Doplňte prosím ${id === 'desk' ? 'zprávu' : 'popis'}.</span></label>`
    if (id !== 'desk')
      content += `<label class="field">Poznámka (nepovinná)<textarea data-od-id="poznamka" rows="2" name="note" maxlength="350" placeholder="${id === 'clean' ? 'Např. po 14. hodině' : 'Doplňující informace'}">${esc(f.note)}</textarea></label>`
    sheet(
      'vyber',
      title,
      `<form id="request" novalidate class="block">${content}<div id="amount" aria-live="polite"></div>${demo}
 <button data-od-id="zkontrolovat" class="cta">Zkontrolovat výběr</button>${secondary('Uložit na později', 'defer')}</form>`,
      id === 'events' ? 'events' : '',
    )
    updateEditor()
  }
  function summarize(id, f) {
    let name = services[id][0],
      detail = f.item || f.desc || '',
      price = null
    if (id === 'order' || id === 'supply') {
      detail = f.item + ' · ' + f.qty + ' ks'
      price = id === 'order' ? orders.find((x) => x[0] === f.item)[1] * f.qty : 0
    }
    if (id === 'massage') {
      const [n, d, cost] = massage.find((x) => `${x[0]} · ${x[1]} min` === f.item)
      name = n
      price = cost
      detail = timeLabel(id) + ' · ' + d + ' min · 1 osoba'
    }
    if (id === 'tennis') {
      price = 400
      detail = timeLabel(id) + ' · 1 kurt'
    }
    if (id === 'events') {
      const [event, day, time, cost] = program[+f.eventId]
      name = event
      detail = day + ' · ' + time + ' · ' + f.qty + ' ' + (f.qty === 1 ? 'osoba' : 'osoby')
      price = cost * f.qty
    }
    return { id, name, detail: detail || 'Doplnit údaje', price, form: f }
  }
  function collection() {
    const form = $('#request'),
      f = Object.fromEntries(new FormData(form))
    f.qty = Number($('output', form)?.value) || 1
    return summarize(workingId, f)
  }
  function updateEditor() {
    const req = collection()
    if ($('.qty')) {
      $('[data-do=minus]').disabled = req.form.qty <= 1
      $('[data-do=plus]').disabled = req.form.qty >= Number($('.qty').dataset.max)
    }
    $('#amount').hidden = req.price === null
    $('#amount').innerHTML =
      req.price !== null
        ? `<div class="split"><b>Celkem</b><strong>${money(req.price)}</strong></div>`
        : ''
  }
  function validate() {
    const ta = $('[name=desc]')
    if (!ta) return true
    const invalid = !ta.value.trim()
    $('#field-help').hidden = !invalid
    ta.setAttribute('aria-invalid', invalid)
    return !invalid
  }
  function summary(d) {
    return `<section class="panel summary block">${glyph(services[d.id][1], services[d.id][2])}<h3 data-od-id="summary-title">${esc(d.name)}</h3><div class="description">${esc(d.detail)}</div>${d.form.note ? note(esc(d.form.note)) : ''}${d.price != null ? `<div class="split"><span>Celkem</span><strong>${money(d.price)}</strong></div>` : ''}</section>`
  }
  function review() {
    if (!validate()) return $('[name=desc]').focus()
    editCache = collection()
    sheet(
      'review',
      'Zkontrolujte výběr',
      summary(editCache) +
        demo +
        action('Potvrdit ukázku', 'confirm') +
        secondary('Upravit výběr', 'edit'),
    )
  }
  let shownRecord
  function result(i, back = 'records') {
    const just = back === 'show-stay'
    shownRecord = state.records[i]?.id
    const r = state.records[i]
    sheet(
      'result',
      just ? 'Ukázka dokončena' : 'Detail ukázky',
      `<div class="result-mark">${icon('checkmark-circle')}</div>` +
        summary(r) +
        note('Tento souhrn je uložený v aplikaci. Hotel žádný požadavek neobdržel.') +
        action(just ? 'Zobrazit v Můj pobyt' : 'Zpět na přehled', back) +
        secondary('Zavřít', 'close'),
    )
  }
  function records(requestsOnly = false) {
    const rows = state.records
      .map((r, i) => {
        if (requestsOnly && isBooking(r)) return ''
        return row(
          'record-' + i,
          (requestsOnly ? 'request-record:' : 'record:') + i,
          glyph(services[r.id][1], services[r.id][2]),
          esc(r.name),
          esc(r.detail),
        )
      })
      .join('')
    sheet(
      'records',
      requestsOnly ? 'Požadavky a objednávky' : 'Požadavky a rezervace',
      rows
        ? note('Dokončené místní ukázky') + `<div class="panel results">${rows}</div>`
        : empty('Zatím tu nic není.') + action('Prohlédnout služby', 'tab:1'),
    )
  }

  const topics = [
    [
      'snidan|restaur|kava|vecer|obed',
      'bar',
      'Snídaně je v ceně pobytu. Podává se od 7:00 do 10:00 v restauraci v přízemí.',
    ],
    [
      'wifi|wi-fi|heslo|internet',
      'room',
      'Wi-Fi máte v ceně pobytu. Údaje k připojení poskytne recepce.',
    ],
    [
      'odjezd|odhlasit|checkout|check-out',
      'room',
      'Odjezd máte 16. října do 11:00. Kartu od pokoje prosím vraťte na recepci.',
    ],
    [
      'uklid|uklidit|povlec|pradl',
      'clean',
      'Úklid je k dispozici mezi 9:00 a 16:00. Zde si můžete vybrat variantu.',
    ],
    [
      'kartacek|rucnik|potreb|zupan|papir|gel',
      'supply',
      'Vyberte vybavení a množství pro pokoj 204.',
    ],
    ['jidlo|hlad|hranol|jist|piti', 'order', 'Můžete si vybrat z ukázkové nabídky na pokoj.'],
    [
      'wellness|bazen|saun',
      'spa',
      'Bazén je otevřený od 6:00 do 22:00 a sauna od 16:00 do 22:00. Vstup máte v ceně.',
    ],
    ['masaz', 'massage', 'Prohlédněte si druhy masáží a ceny.'],
    ['nefung|rozbit|oprav|zavad|netece', 'repair', 'Popište prosím závadu v tomto formuláři.'],
    [
      'recepc|pomoc|kontakt',
      'desk',
      'Recepce je k dispozici 24 hodin denně. V ukázce se zpráva neodešle.',
    ],
    ['program|joga|prochazk|hudb', 'events', 'Tady je program během vašeho pobytu.'],
    ['okoli|vylet|kam|muzeum', 'area', 'Podívejte se na zajímavá místa u hotelu.'],
    ['parkov|auto', 'park', 'Hotelové parkoviště stojí 200 Kč za noc. Dostupnost potvrdí recepce.'],
    ['tenis', 'tennis', 'Kurt pro 2 až 4 hráče stojí 400 Kč včetně vybavení.'],
    ['taxi|doprav|spoj', 'bus', 'Prohlédněte si možnosti dopravy od hotelu.'],
  ]
  function chat(message) {
    if (message) {
      const [, id, reply] = topics.find(([keys]) => new RegExp(keys).test(fold(message))) || [
        '',
        '',
        'V ukázce rozumím například dotazům na snídani, úklid nebo wellness. Další možnosti najdete ve službách.',
      ]
      state.messages = [...state.messages, { message, reply, id }].slice(-12)
      save()
    }
    sheet(
      'chat',
      'Hotelový asistent',
      panel(linkGroup('conversations')) +
        note('Ukázkový chat · Zprávy zůstávají v tomto prohlížeči.') +
        `<div class="chatlog" role="log">
 ${
   state.messages.length
     ? state.messages
         .map(
           (
             { message, reply, id },
             i,
           ) => `<div class="bubble mine">${esc(message)}</div><div class="bubble">${esc(reply)}
 <button class="text-btn" ${cmd('chat-link-' + i, id ? 'svc:' + id : 'tab:1')}>${id ? services[id][0] : 'Hotelové služby'}${icon('arrow-forward')}</button></div>`,
         )
         .join('')
     : `<div class="bubble">Na co se mě můžete zeptat:</div>${['Kdy je snídaně?', 'Potřebuji ručník', 'Co je v okolí?'].map((s, i) => secondary(s, 'prompt:' + i)).join('')}</div>`
 }
 ${state.messages.length ? '</div>' : ''}
 <form class="inputbar" id="chat-form"><input data-od-id="zprava-chatu" name="msg" aria-label="Napište zprávu" maxlength="500" required placeholder="Napište zprávu…" autocomplete="off"><button data-od-id="zprava-odeslat" class="send" aria-label="Odeslat zprávu">${icon('arrow-up')}</button></form>`,
    )
    $('.chatlog').scrollTop = $('.chatlog').scrollHeight
    if (message) $('#chat-form input').focus({ preventScroll: true })
  }
  function handle(op, v, button) {
    if (extra(op, v)) return
    switch (op) {
      case 'close':
        dialog.close()
        break
      case 'profile':
        profile()
        break
      case 'favorites':
        sheet(
          'favorites',
          'Oblíbená místa',
          state.saved.length
            ? `<div class="panel">${state.saved.map((i) => row('saved-' + i, 'place:' + i, glyph(places[i][4], places[i][5]), places[i][0], places[i][1])).join('')}</div>`
            : note('Zatím nemáte žádná oblíbená místa. V Okolí je přidáte srdíčkem.') +
                action('Prozkoumat okolí', 'tab:2'),
          'profile',
        )
        break
      case 'chat':
        chat()
        break
      case 'prompt':
        chat(['Kdy je snídaně?', 'Potřebuji ručník', 'Co je v okolí?'][+v])
        break
      case 'svc':
        service(v)
        break
      case 'map':
        openMap()
        break
      case 'place':
        place(+v)
        break
      case 'favorite':
        state.saved = state.saved.includes(+v)
          ? state.saved.filter((i) => i !== +v)
          : [...state.saved, +v]
        save()
        place(+v)
        break
      case 'addstop':
        trip(+v)
        break
      case 'saved-plan':
        savedPlan()
        break
      case 'up':
      case 'down': {
        const r = button.closest('.triprow')
        if (r) {
          if (op === 'up' && r.previousElementSibling?.classList.contains('triprow'))
            r.previousElementSibling.before(r)
          if (op === 'down' && r.nextElementSibling) r.nextElementSibling.after(r)
          syncOrder()
          ;(button.disabled ? $('button:not(:disabled)', r) : button).focus()
        }
        break
      }
      case 'events':
        events()
        break
      case 'event':
        editor('events', +v)
        break
      case 'minus':
      case 'plus': {
        const out = $('.qty output')
        out.value = String(Number(out.value) + (op === 'plus' ? 1 : -1))
        updateEditor()
        break
      }
      case 'defer': {
        const draft = collection()
        state.drafts[draftKey(draft.id, draft.form.eventId)] = draft
        save()
        dialog.close()
        notify('Uloženo v Můj pobyt · Rozpracováno')
        break
      }
      case 'edit':
        editor(
          editCache.id,
          editCache.id === 'events' ? +editCache.form.eventId : null,
          editCache.form,
        )
        break
      case 'confirm': {
        const btn = $('[data-do=confirm]')
        if (btn.disabled) return
        btn.disabled = true
        btn.setAttribute('aria-busy', 'true')
        btn.innerHTML = '<span class="spin"></span>Ukládám ukázku…'
        const current = editCache
        globalThis.setTimeout(
          () => {
            if (!btn.isConnected || !dialog.open) return
            state.records.unshift(current)
            if (current.form.basket) {
              state.basket = {}
              state.foodNote = ''
            }
            delete state.drafts[draftKey(current.id, current.form.eventId)]
            save()
            result(0, 'show-stay')
          },
          reduce.matches ? 0 : 450,
        )
        break
      }
      case 'show-stay':
        scrolls[3] = 0
        go(3)
        $('[aria-current]', rail).focus({ preventScroll: true })
        records()
        break
      case 'records':
        records(v === 'requests')
        break
      case 'record':
        result(+v)
        break
      case 'request-record':
        result(+v, 'records:requests')
        break
    }
  }
  app.addEventListener('change', (e) => {
    if (e.target.dataset.pref) {
      state[e.target.dataset.pref] = e.target.checked
      save()
    }
    if (e.target.id === 'auto') {
      state.pause = !e.target.checked
      save()
    }
    if (e.target.closest('#request')) updateEditor()
    if (e.target.closest('#trip')) $('.field-alert').hidden = true
  })
  app.addEventListener('input', (e) => {
    if (e.target.name === 'desc' && e.target.getAttribute('aria-invalid') === 'true') validate()
  })
  app.addEventListener('submit', (e) => {
    e.preventDefault()
    const form = e.target
    if (form.id === 'guest') {
      const name = form.elements.guestName.value.trim()
      if (!name) {
        $('.field-alert').hidden = false
        return
      }
      state.guest = name
      save()
      return stays()
    }
    if (form.id === 'request') return review()
    if (form.id === 'trip') {
      const data = new FormData(form),
        stops = data.getAll('stop').map(Number)
      if (!stops.length) {
        $('.field-alert').hidden = false
        return
      }
      state.plan = { day: data.get('day'), stops }
      save()
      savedPlan()
      return
    }
    const val = form.elements.msg.value.trim()
    if (!val && form.id === 'chat-form') return
    form.reset()
    chat(val)
  })

  function savedPlan() {
    const { day, stops } = state.plan
    sheet(
      'plan',
      'Plán výletu uložen',
      `<h3 data-od-id="datum-planu">${day}. října 2026</h3><div class="panel">${stops.map((i, n) => row('stop-' + i, 'place:' + i, glyph(places[i][4], places[i][5]), n + 1 + '. ' + places[i][0], places[i][1])).join('')}</div>` +
        note('Plán najdete v části Můj pobyt.') +
        action('Zobrazit můj pobyt', 'tab:3'),
    )
  }
  const links = {
    stays: ['bed', 'Vybrat pobyt'],
    past: ['calendar', 'Historie pobytů'],
    archive: ['receipt', 'Archiv pobytů'],
    settings: ['grid', 'Nastavení'],
    inbox: ['alert-circle', 'Oznámení'],
    older: ['receipt', 'Archiv oznámení'],
    bookings: ['calendar', 'Moje rezervace'],
    records: ['receipt', 'Požadavky a rezervace'],
    drafts: ['cube', 'Rozpracováno'],
    plans: ['map', 'Moje výlety'],
    favorites: ['heart', 'Oblíbená místa'],
    conversations: ['chatbubbles', 'Historie konverzací'],
    arrival: ['car', 'Pokyny k příjezdu'],
    key: ['key', 'Digitální klíč'],
    intro: ['compass', 'Naplánovat výlet'],
  }
  const panel = (html) => `<div class="panel">${html}</div>`
  const linkGroup = (...ids) =>
    ids.map((id) => row('link-' + id, id, icon(links[id][0]), links[id][1])).join('')
  const empty = (text) => `<div class="empty glass">${text}</div>`
  const page = (id, body, back = 'profile') => sheet(id, links[id][1], body, back)
  function syncPreferences() {
    app.classList.toggle('opaque', !!state.opaque)
    $('[data-do=inbox]', app).classList.toggle(
      'unread',
      !state.readNotice && !state.mute && !state.archived,
    )
  }
  function stays() {
    page(
      'stays',
      note('Aktuální pobyt') +
        panel(
          row(
            'active-stay',
            'tab:3',
            glyph('checkmark-circle', 'neutral'),
            'Otel Demo · Pokoj 204',
            '13.–16. října 2026 · 2 osoby',
          ),
        ) +
        panel(linkGroup('arrival', 'past', 'archive')),
    )
  }
  function food(cart) {
    const bag = state.basket || {},
      count = (i) => bag[i] || 0
    const line = ([title, cost], i) =>
      cart && !count(i)
        ? ''
        : `<div class="dish" data-od-id="jidlo-${i}">${copy(title, money(cost * (cart ? count(i) : 1)))}<div class="stepper"><button ${cmd('less-' + i, 'less:' + i)} aria-label="Odebrat ${title}" ${count(i) ? '' : 'disabled'}>${icon('remove')}</button><output>${count(i)}</output><button ${cmd('more-' + i, 'more:' + i)} aria-label="Přidat ${title}" ${count(i) >= 20 ? 'disabled' : ''}>${icon('add')}</button></div></div>`
    const total = orders.reduce((sum, [, cost], i) => sum + cost * count(i), 0)
    const rows = orders.map(line)
    if (!cart)
      return sheet(
        'menu',
        'Jídelní lístek',
        note('Donáška do pokoje 204') +
          '<h3>Jídlo</h3>' +
          panel(rows.slice(0, 3).join('')) +
          '<h3>Nápoje</h3>' +
          panel(rows.slice(3).join('')) +
          action('Košík · ' + money(total), 'cart'),
      )
    sheet(
      'cart',
      'Košík',
      total
        ? panel(rows.join('')) +
            details([
              ['Pokoj', '204'],
              ['Celkem', money(total)],
            ]) +
            `<label class="field">Poznámka<textarea data-od-id="poznamka-jidlo" maxlength="300" id="food-note" rows="2">${esc(state.foodNote)}</textarea></label>` +
            action('Zkontrolovat objednávku', 'checkout') +
            secondary('Přidat další položky', 'svc:order')
        : empty('V košíku zatím nic není.') + action('Vybrat z jídelního lístku', 'svc:order'),
      'svc:order',
    )
  }
  const isBooking = (r) => ['massage', 'tennis', 'events'].includes(r.id)
  function reservation(i) {
    const r = state.records[i]
    return r && isBooking(r) ? r : null
  }
  function extra(op, v) {
    const i = Number(v || 0),
      r = reservation(i),
      bag = state.basket || {}
    const status = state.decision || 'Čeká na odpověď'
    const proposal = state.decision === 'Přijato' ? '15. 10. · 12:30' : '14. 10. · 12:30'
    const threads = state.threads || []
    switch (op) {
      case 'login':
        sheet(
          'login',
          state.guest ? 'Účet hosta' : 'Přihlášení',
          state.guest
            ? details([
                ['Host', esc(state.guest)],
                ['Režim', 'Místní ukázka'],
              ]) + secondary('Odhlásit se', 'logout')
            : `<form class="block" id="guest"><label class="field">Jméno hosta<input data-od-id="jmeno" name="guestName" required maxlength="40" placeholder="Vaše jméno"></label><p hidden class="field-alert" role="alert">Zadejte jméno.</p>${demo}<button class="cta" data-od-id="prihlasit">Přihlásit do ukázky</button></form>`,
          'profile',
        )
        break
      case 'logout':
        delete state.guest
        save()
        extra('login')
        break
      case 'stays':
        stays()
        break
      case 'past':
        page(
          op,
          empty('Zatím nemáte žádné ukončené pobyty.') + secondary('Otevřít archiv', 'archive'),
          'stays',
        )
        break
      case 'archive':
        page(
          op,
          empty('V archivu zatím nejsou žádné pobyty.') +
            secondary('Vybrat aktuální pobyt', 'stays'),
          'past',
        )
        break
      case 'arrival':
        page(
          op,
          details([
            ['Hotel', 'Otel Demo'],
            ['Adresa', information.hotel[0][1][1]],
            ['Příjezd', '13. 10. od 15:00'],
            ['Recepce', '24 hodin'],
          ]) +
            note('Na recepci si vyzvedněte kartu od pokoje 204.') +
            panel(linkGroup('key')) +
            secondary('Parkování', 'svc:park'),
          'svc:room',
        )
        break
      case 'key':
        page(
          op,
          details([
            ['Pokoj', '204'],
            ['Digitální klíč', 'Není dostupný'],
          ]) +
            note('K otevření pokoje použijte kartu z recepce. Při odjezdu ji vraťte.') +
            action('Kontaktovat recepci', 'svc:desk'),
          'svc:room',
        )
        break
      case 'settings':
        page(
          op,
          panel(
            [
              ['auto', 'Automatický posun akcí', !state.pause && !reduce.matches],
              ['opaque', 'Omezit průhlednost', state.opaque],
              ['mute', 'Skrýt odznak oznámení', state.mute],
            ]
              .map(
                ([k, t, on]) =>
                  `<label class="choice"><input type="checkbox" role="switch" id="${k}" data-od-id="nastaveni-${k}" ${k === 'auto' ? (reduce.matches ? 'disabled' : '') : `data-pref="${k}"`} ${on ? 'checked' : ''}>${t}</label>`,
              )
              .join(''),
          ) +
            note('Volby platí pro tento prohlížeč.') +
            secondary('Účet hosta', 'login'),
        )
        break
      case 'inbox':
      case 'older': {
        const old = op === 'older'
        page(
          op,
          (!!state.archived === old
            ? panel(
                row(
                  'notice',
                  'priority',
                  glyph('calendar'),
                  'Návrh změny masáže',
                  state.decision || (!state.readNotice ? 'Nepřečteno' : 'Přečteno'),
                ),
              )
            : empty(old ? 'Archiv oznámení je prázdný.' : 'Žádná nová oznámení.')) +
            (old ? '' : panel(linkGroup('older'))),
          old ? 'inbox' : 'profile',
        )
        break
      }
      case 'priority':
        if (!state.readNotice && (self === top || dialog.open)) {
          state.readNotice = true
          save()
        }
        sheet(
          'priority',
          'Změna termínu',
          note('Ukázkové oznámení · Wellness') +
            details([
              ['Služba', 'Klasická masáž'],
              ['Nový termín', '15. 10. · 12:30'],
              ['Stav', status],
            ]) +
            action('Zobrazit návrh', 'proposal') +
            secondary(state.archived ? 'Vrátit do oznámení' : 'Archivovat', 'moveNotice'),
          state.archived ? 'older' : 'inbox',
        )
        break
      case 'moveNotice':
        state.archived = !state.archived
        save()
        extra(state.archived ? 'inbox' : 'older')
        break
      case 'bookings':
        page(
          op,
          panel(
            state.records
              .map((b, n) =>
                isBooking(b)
                  ? row(
                      'booking-' + n,
                      'booking:' + n,
                      glyph(services[b.id][1]),
                      esc(b.name),
                      esc(b.detail),
                    )
                  : '',
              )
              .join('') +
              row(
                'example',
                'booking:demo',
                glyph('flower'),
                'Klasická masáž',
                proposal + ' · Ukázka',
              ),
          ) + secondary('Nová rezervace', 'reserve'),
        )
        break
      case 'reserve':
        sheet(
          'reserve',
          'Nová rezervace',
          panel(
            ['massage', 'tennis', 'events']
              .map((id) => row('book-' + id, 'svc:' + id, glyph(services[id][1]), services[id][0]))
              .join(''),
          ),
          'bookings',
        )
        break
      case 'booking':
        sheet(
          'booking',
          'Detail rezervace',
          r
            ? summary(r) + demo + secondary('Zobrazit požadavek', 'record:' + i)
            : details([
                ['Služba', 'Klasická masáž'],
                ['Termín', proposal],
                ['Délka', '50 minut'],
                ['Návrh změny', status],
              ]) +
                demo +
                action('Detail návrhu změny', 'proposal'),
          'bookings',
        )
        break
      case 'proposal':
        sheet(
          'proposal',
          'Návrh změny',
          note('Klasická masáž · Ukázka') +
            details([
              ['Původní termín', '14. 10. · 12:30'],
              ['Navržený termín', '15. 10. · 12:30'],
              ['Stav', status],
            ]) +
            (state.decision
              ? secondary('Zobrazit rezervaci', 'booking:demo')
              : action('Přijmout nový termín', 'decision:yes') +
                secondary('Odmítnout změnu', 'decision:no')),
          'booking:demo',
        )
        break
      case 'decision':
        state.decision = v === 'yes' ? 'Přijato' : 'Odmítnuto'
        state.readNotice = true
        save()
        extra('booking', 'demo')
        break
      case 'drafts': {
        const items = Object.entries(state.drafts)
          .map(([id, d]) =>
            row(
              'resume-' + id,
              'resume:' + id,
              glyph(services[d.id || id][1]),
              esc(d.name),
              esc(d.detail),
            ),
          )
          .join('')
        page(
          op,
          items
            ? panel(items)
            : empty('Nemáte žádné rozpracované požadavky.') +
                secondary('Prohlédnout služby', 'tab:1'),
        )
        break
      }
      case 'resume': {
        const d = state.drafts[v]
        if (d) editor(d.id || v, d.form.eventId ?? null, d.form)
        else if (v === 'supply') editor('supply')
        else extra('drafts')
        break
      }
      case 'places':
        sheet(
          'places',
          'Místa v okolí',
          placeRows('nearby') + secondary('Otevřít mapu', 'map'),
          'tab:2',
        )
        break
      case 'plans':
        page(
          op,
          state.plan
            ? panel(
                row(
                  'current-plan',
                  'saved-plan',
                  glyph('map'),
                  'Výlet · ' + state.plan.day + '. října',
                  state.plan.stops.map((n) => places[n][0]).join(', '),
                ),
              ) + secondary('Upravit plán', 'trip')
            : empty('Nemáte uložený výlet.') + action('Naplánovat výlet', 'intro'),
        )
        break
      case 'intro':
        page(
          op,
          note(
            'Vyberte den, přidejte zastávky a šipkami je seřaďte. Plán najdete v části Můj pobyt.',
          ) +
            action('Vybrat zastávky', 'trip') +
            secondary('Prozkoumat okolí', 'tab:2'),
          'plans',
        )
        break
      case 'trip':
        trip()
        break
      case 'conversations':
        page(
          op,
          (state.messages.length
            ? panel(
                row(
                  'current-chat',
                  'chat',
                  glyph('chatbubbles'),
                  'Aktuální chat',
                  esc(state.messages[0].message),
                ),
              )
            : '') +
            (threads.length
              ? panel(
                  threads
                    .map((t, n) =>
                      row(
                        'thread-' + n,
                        'thread:' + n,
                        icon('chatbubble-ellipses'),
                        esc(t[0].message),
                        'Archivováno',
                      ),
                    )
                    .join(''),
                )
              : empty('Zatím nemáte archivované konverzace.')) +
            action(
              state.messages.length ? 'Uložit a začít nový chat' : 'Začít konverzaci',
              'newchat',
            ),
          'chat',
        )
        break
      case 'newchat':
        if (state.messages.length) {
          state.threads = [state.messages, ...threads]
          state.messages = []
          save()
        }
        chat()
        break
      case 'thread':
        sheet(
          'thread',
          'Starší konverzace',
          threads[i]
            ? `<div class="chatlog">${threads[i].map((m) => `<div class="bubble mine">${esc(m.message)}</div><div class="bubble">${esc(m.reply)}</div>`).join('')}</div>` +
                secondary('Otevřít aktuální chat', 'chat')
            : empty('Zatím nemáte starší zprávy.') + action('Otevřít chat', 'chat'),
          'conversations',
        )
        break
      case 'cart':
        food(true)
        break
      case 'less':
      case 'more': {
        const cart = modal === 'cart',
          y = $('.sheet').scrollTop
        bag[i] = Math.max(0, Math.min(20, (bag[i] || 0) + (op === 'more' ? 1 : -1)))
        state.basket = bag
        save()
        food(cart)
        $('.sheet').scrollTop = y
        $(`[data-do="${op}:${i}"]:not(:disabled)`)?.focus({ preventScroll: true })
        break
      }
      case 'checkout': {
        const items = orders.flatMap(([name], n) => (bag[n] ? [`${bag[n]}× ${name}`] : []))
        if (!items.length) {
          food(true)
          break
        }
        editCache = {
          id: 'order',
          name: 'Jídlo na pokoj',
          detail: items.join(', '),
          form: { basket: { ...bag }, note: state.foodNote },
          price: orders.reduce((s, [, p], n) => s + p * (bag[n] || 0), 0),
        }
        sheet(
          'review',
          'Kontrola objednávky',
          summary(editCache) + demo + action('Potvrdit ukázku', 'confirm'),
          'cart',
        )
        break
      }
      case 'latest':
        if (state.records.length) result(0)
        else
          sheet(
            'result',
            'Detail požadavku',
            empty('Po potvrzení požadavku tu uvidíte jeho souhrn.') +
              action('Vybrat službu', 'tab:1'),
            'records',
          )
        break
      default:
        return false
    }
    return true
  }
  app.addEventListener('input', (e) => {
    if (e.target.id === 'food-note') {
      state.foodNote = e.target.value
      save()
    }
  })
  render()
  syncPreferences()
  if (app.dataset.route) handle(...app.dataset.route.split(':'))

  const steps = {
    chat: [0, 'chat'],
    order: [1, 'svc:order'],
    massage: [1, 'svc:massage'],
    clean: [1, 'svc:clean'],
    trip: [2, 'trip'],
  }
  // Gestures inside an iframe don't bubble to the rest of the page.
  function scrollRoom(target) {
    const view = target.closest('.view')
    return {
      up: view && view.scrollTop > 1,
      down: view && view.scrollTop + view.clientHeight < view.scrollHeight - 1,
    }
  }
  function scrollPage(dy, insidePhone = false) {
    if (reduce.matches || dialog.open) return
    frame.dispatchEvent(
      new CustomEvent('otelapps-demo:scroll', {
        bubbles: true,
        detail: { deltaY: dy, insidePhone },
      }),
    )
  }
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
    const room = scrollRoom(e.target)
    scrollPage(e.deltaY, e.deltaY > 0 ? room.down : room.up)
  })
  let touchStart
  window.addEventListener('touchstart', (e) => {
    touchStart =
      e.touches.length === 1 && !dialog.open
        ? { point: e.touches[0], room: scrollRoom(e.target) }
        : null
  })
  window.addEventListener('touchend', (e) => {
    if (!touchStart) return
    const { point, room } = touchStart
    touchStart = null
    const end = e.changedTouches[0]
    const dy = point.clientY - end.clientY
    if (Math.abs(dy) < 24 || Math.abs(dy) <= Math.abs(point.clientX - end.clientX)) return
    // A swipe that reached the edge still belongs to the phone.
    if (!(dy > 0 ? room.down : room.up)) scrollPage(dy)
  })

  function reflectPanel() {
    const panel = dialog.open ? modal : ''
    const area = workingId === 'massage' || workingId === 'clean' ? workingId : ''
    const scene = {
      chat: 'chat',
      menu: 'order',
      cart: 'order',
      vylet: 'trip',
      plan: 'trip',
      review: editCache?.id,
      result: shownRecord,
    }[panel]
    const active = scene || (dialog.open && dialog.querySelector('#request') ? area : '')
    onState(active, panel)
  }
  new window.MutationObserver(reflectPanel).observe(dialog, {
    attributes: true,
    attributeFilter: ['open'],
    childList: true,
    subtree: true,
  })

  return (id) => {
    if (!Object.hasOwn(steps, id)) return
    const [section, task] = steps[id]
    go(section)
    handle(...task.split(':'))
  }
}
