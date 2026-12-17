const fallbackNews = [{ title: 'Sea freight market briefings and company updates from Sea and Shore', url: 'news.html' }];
if (location.pathname.endsWith('index.html') && !new URLSearchParams(location.search).has('lang')) location.replace('nl.html');
if (new URLSearchParams(location.search).get('lang') === 'nl') document.documentElement.lang = 'nl';
const cacheKey = 'sea-and-shore-container-news-v1';
const cacheAge = 60 * 60 * 1000;
const newsAgentUrl = window.LEAD_AGENT_URL || 'https://sea-and-shore-lead-agent.onrender.com';
const isDutchPage = document.documentElement.lang === 'nl';
const loadScript = src => { const script = document.createElement('script'); script.src = src; script.defer = true; document.head.append(script); };
// Events stay in memory until a visitor chooses analytics; no data is sent before that choice.
window.seaAndShoreTrack = window.seaAndShoreTrack || ((event, details = {}) => (window.seaAndShoreTrackingQueue = window.seaAndShoreTrackingQueue || []).push([event, details]));
loadScript('analytics.js');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="enhancements.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="insights-extras.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="motion.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="news.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="ticker.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="news-article.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="mobile-safety.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="rhythm.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="mobile-nav.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="form-privacy.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="services-layout.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="hero-video.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="launch.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="funnel.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="language-and-hub.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="hero-placement.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="content-hub.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="insights-search.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="contact-order.css">');
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="analytics.css">');
document.querySelector('.native-video video')?.setAttribute('poster', 'assets/sea-and-shore-office.jpg');
if (location.pathname.endsWith('insights.html')) loadScript('insights-hub.js');
if (location.pathname.endsWith('news.html')) loadScript('news-december.js');
if (location.pathname.endsWith('kennisbank.html')) loadScript('kennisbank.js');
if ((location.pathname.split('/').pop() || '').startsWith('news-') && new URLSearchParams(location.search).get('lang') === 'nl') loadScript('news-localize.js');
// Local file previews can block module scripts; the route planner has no imports, so load it as a classic fallback.
if (location.protocol === 'file:' && document.querySelector('#heroQuoteForm')) loadScript('hero-quote.js');
document.head.insertAdjacentHTML('beforeend', '<link rel="icon" href="assets/favicon-logo.png" type="image/png">');
const footer = isDutchPage
  ? `<div class="wrap footer-grid"><div><div class="footer-logo">SEA AND SHORE</div><p class="footer-copy">Internationale vrachtcoördinatie, douaneondersteuning en opslag vanuit Rotterdam — wereldwijd verbonden.</p></div><div><div class="mono">Ontdek</div><a href="services.html">Diensten</a><a href="kennisbank.html">Kennisbank</a><a href="nieuws.html">Nieuws</a><a href="quote.html">Offerte aanvragen</a><a href="contact.html#contact-form">Stuur een bericht</a></div><div><div class="mono">Contact</div><p>Westfrankelandsedijk 1<br>3115 HG Schiedam</p><a href="tel:+31104090130">+31 (0)10 409 01 30</a><a href="mailto:info@sea-and-shore.com">info@sea-and-shore.com</a></div><div><div class="mono">Partners</div><a href="https://sea-and-shore-group.com" target="_blank" rel="noreferrer">Sea and Shore Group ↗</a><a href="https://containerbooking.com" target="_blank" rel="noreferrer">Containerbooking.com ↗</a><a href="privacy.html">Privacyverklaring</a></div></div><div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} Sea and Shore Services B.V. · KvK 50625101</span><span><a href="privacy.html">Privacy & cookies</a> · AEO-gecertificeerd · 24/7 bereikbaar</span></div>`
  : `<div class="wrap footer-grid"><div><div class="footer-logo">SEA AND SHORE</div><p class="footer-copy">International freight coordination, customs support and warehousing from Rotterdam — connected worldwide.</p></div><div><div class="mono">Explore</div><a href="services.html">Services</a><a href="insights.html">Insights</a><a href="news.html">News</a><a href="quote.html">Request a quote</a><a href="contact.html#contact-form">Send a message</a></div><div><div class="mono">Contact</div><p>Westfrankelandsedijk 1<br>3115 HG Schiedam</p><a href="tel:+31104090130">+31 (0)10 409 01 30</a><a href="mailto:info@sea-and-shore.com">info@sea-and-shore.com</a></div><div><div class="mono">Partners</div><a href="https://sea-and-shore-group.com" target="_blank" rel="noreferrer">Sea and Shore Group ↗</a><a href="https://containerbooking.com" target="_blank" rel="noreferrer">Containerbooking.com ↗</a><a href="privacy.html">Privacy statement</a></div></div><div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} Sea and Shore Services B.V. · KvK 50625101</span><span><a href="privacy.html">Privacy & cookies</a> · AEO certified · Available 24/7</span></div>`;

function cachedNews() {
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    return cached?.at > Date.now() - cacheAge ? cached.items : null;
  } catch { return null; }
}
function saveNews(items) {
  try { localStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), items })); } catch { /* storage may be unavailable */ }
}
function makeNewsBar(items) {
  const bar = document.createElement('aside');
  bar.className = 'news-bar';
  bar.setAttribute('aria-label', isDutchPage ? 'Internationaal containernieuws' : 'International container news');
  bar.innerHTML = `<div class="wrap news-inner"><span class="news-label">${isDutchPage ? 'Zeevrachtupdate' : 'Sea freight update'}</span><div class="news-track" tabindex="0" aria-label="${isDutchPage ? 'Laatste zeevrachtnieuws' : 'Latest sea freight news'}"><div class="news-stream"></div></div><a class="news-more" href="${isDutchPage ? 'nieuws.html' : 'news.html'}">${isDutchPage ? 'Alle nieuws →' : 'All news →'}</a></div>`;
  document.body.prepend(bar);
  const stream = bar.querySelector('.news-stream');
  [...items, ...items].forEach(item => {
    const link = document.createElement('a');
    link.href = item.url;
    link.target = item.url.startsWith('http') ? '_blank' : '';
    link.rel = item.url.startsWith('http') ? 'noreferrer' : '';
    link.textContent = item.title;
    stream.append(link, Object.assign(document.createElement('span'), { textContent: '•', ariaHidden: 'true' }));
  });
}
function makeNewsPage(items) {
  const bulletin = document.querySelector('.bulletin');
  if (!bulletin || document.querySelector('.live-news')) return;
  const liveItems = items.filter(item => item.url !== 'news.html');
  if (!liveItems.length) return;
  const section = document.createElement('section');
  section.className = 'live-news';
  section.innerHTML = '<div class="section-head"><div><div class="mono">Live freight headlines</div><h2>What the market is<br>talking about now.</h2></div><p>Independent container, port and logistics reporting. External links open in a new tab.</p></div><div class="news-list"></div>';
  const list = section.querySelector('.news-list');
  liveItems.forEach(item => {
    const card = document.createElement('article');
    const source = document.createElement('div'); source.className = 'mono'; source.textContent = new URL(item.url).hostname.replace(/^www\./, '');
    const title = document.createElement('h3'); title.textContent = item.title;
    const link = document.createElement('a'); link.href = item.url; link.target = '_blank'; link.rel = 'noreferrer'; link.textContent = 'Read source →';
    card.append(source, title, link); list.append(card);
  });
  bulletin.after(section);
}
async function loadNews() {
  const cached = cachedNews();
  if (cached) return cached;
  try {
    const response = await fetch(`${newsAgentUrl}/api/news`, { signal: AbortSignal.timeout(8000) });
    const data = await response.json();
    const items = (data.items || []).filter(item => item.title && item.url).slice(0, 6);
    if (items.length) { saveNews(items); return items; }
  } catch { /* Use a neutral local message rather than a stale external headline. */ }
  return fallbackNews;
}
document.querySelectorAll('.site-footer').forEach(element => { element.innerHTML = footer; });
document.querySelectorAll('#heroQuoteForm, #quoteForm, #contactForm').forEach(form => {
  if (form.querySelector('[name="website"]')) return;
  const trap = document.createElement('input');
  trap.type = 'text'; trap.name = 'website'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true'); trap.className = 'sr-only';
  form.append(trap);
});
document.querySelectorAll('.footer-grid > div:last-child').forEach(column => {
  if (!column.querySelector('[href="terms.html"]')) column.insertAdjacentHTML('beforeend', `<a href="terms.html">${isDutchPage ? 'Algemene voorwaarden' : 'Terms &amp; conditions'}</a>`);
});
document.querySelectorAll('.footer-bottom span:last-child').forEach(line => {
  if (!line.querySelector('[href="terms.html"]')) line.insertAdjacentHTML('afterbegin', `<a href="terms.html">${isDutchPage ? 'Voorwaarden' : 'Terms'}</a> · `);
});
document.querySelectorAll('.nav').forEach(nav => {
  if (nav.querySelector('[href="news.html"], [href="nieuws.html"]')) return;
  const link = document.createElement('a');
  link.href = isDutchPage ? 'nieuws.html' : 'news.html';
  link.textContent = isDutchPage ? 'Nieuws' : 'News';
  nav.querySelector('a[href="contact.html"]')?.before(link);
});
document.querySelectorAll('.site-header').forEach(header => {
  if (header.querySelector('.language-switch')) return;
  const pageMap = { 'services.html': ['services.html?lang=nl', 'services.html?lang=en'], 'insights.html': ['kennisbank.html', 'insights.html'], 'news.html': ['nieuws.html', 'news.html'], 'kennisbank.html': ['kennisbank.html', 'insights.html'], 'nieuws.html': ['nieuws.html', 'news.html'] };
  const current = location.pathname.split('/').pop() || 'index.html';
  const [nlPath, enPath] = pageMap[current] || (current.startsWith('news-') ? ['nieuws.html', current] : ['nl.html', 'index.html?lang=en']);
  const switcher = document.createElement('div');
  switcher.className = 'language-switch';
  switcher.setAttribute('aria-label', 'Language');
  switcher.innerHTML = `<a href="${nlPath}"${isDutchPage ? ' aria-current="page"' : ''}>NL</a><a href="${enPath}"${!isDutchPage ? ' aria-current="page"' : ''}>EN</a>`;
  header.querySelector('.nav')?.after(switcher);
});
document.querySelectorAll('.brand').forEach(brand => {
  brand.href = isDutchPage ? 'nl.html' : 'index.html?lang=en';
  brand.setAttribute('aria-label', isDutchPage ? 'Naar de Nederlandse homepage' : 'Go to the English homepage');
});
if (location.pathname.endsWith('contact.html')) {
  const contactMain = document.querySelector('.page-main');
  const contactLinks = contactMain?.querySelector('.contact-grid');
  const companyIntro = contactMain?.querySelector('.company-intro');
  if (contactLinks && companyIntro) contactMain.insertBefore(contactLinks, companyIntro);
}
if (isDutchPage) {
  document.querySelectorAll('.nav a[href="insights.html"]').forEach(link => { link.href = 'kennisbank.html'; link.textContent = 'Kennisbank'; });
  document.querySelectorAll('.nav a[href="news.html"]').forEach(link => { link.href = 'nieuws.html'; link.textContent = 'Nieuws'; });
  document.querySelectorAll('a[href="services.html"]').forEach(link => { link.href = 'services.html?lang=nl'; });
}
const page = location.pathname.split('/').pop() || 'index.html';
if (page === 'index.html') {
  document.querySelector('a[href="services.html#freight"]')?.insertAdjacentHTML('afterend', '<a href="zeevracht.html">FCL &amp; LCL explained →</a>');
  document.querySelector('a[href="services.html#customs"]')?.insertAdjacentHTML('afterend', '<a href="import-via-rotterdam.html">Import via Rotterdam →</a>');
}
if (page === 'services.html') {
  if (isDutchPage) {
    const copy = {
      eyebrow: 'Markten die wij bedienen', title: 'Gemaakt voor de goederen<br>die u elke dag verplaatst.',
      intro: 'Van terugkerende containerstromen tot specialistische projectladingen: wij coördineren route, materieel, documenten en overdrachten rond de praktijk van uw sector.',
      cards: [
        ['01 · Consument', 'Retail & consumentengoederen', 'Terugkerende importstromen, seizoensvolumes en distributieklare levering door Europa.'],
        ['02 · Industrie', 'Machines & onderdelen', 'Materieel, reserveonderdelen en productielading met het juiste container- of breakbulkplan.'],
        ['03 · Landbouw', 'Agrarische producten', 'Zorgvuldige planning rond oogstmomenten, productconditie en documentvereisten.'],
        ['04 · Grondstoffen', 'Grondstoffen & meststoffen', 'Bulk- en containerlading, gecoördineerd met de juiste classificatie en behandeling.'],
        ['05 · Circulair', 'Recyclebare materialen', 'Import en export gepland rond vergunningen, documentatie en veilige behandeling.'],
        ['06 · Project', 'Project- & bijzondere lading', 'Out-of-gauge, reefer- en geclassificeerde lading gepland vóór de boeking wordt geplaatst.']
      ]
    };
    const sector = document.querySelector('[data-market-sectors]');
    if (sector) {
      sector.querySelector('[data-sector-eyebrow]').textContent = copy.eyebrow;
      sector.querySelector('[data-sector-title]').innerHTML = copy.title;
      sector.querySelector('[data-sector-intro]').textContent = copy.intro;
      sector.querySelectorAll('.market-card').forEach((card, index) => {
        const [number, name, detail] = copy.cards[index];
        card.querySelector('[data-sector-number]').textContent = number;
        card.querySelector('[data-sector-name]').textContent = name;
        card.querySelector('[data-sector-copy]').textContent = detail;
      });
    }
  }
  const actions = { freight: ['quote.html?type=fcl&source=services-sea-freight', 'Request an FCL quote →'], 'air-road-rail': ['quote.html?type=air&source=services-time-sensitive', 'Make a transport enquiry →'], 'special-cargo': ['quote.html?type=other&source=services-special-cargo', 'Describe your cargo →'], customs: ['contact.html?topic=customs&source=services-customs', 'Ask a customs question →'], documentation: ['contact.html?topic=customs&source=services-documents', 'Get help with transport documents →'], warehousing: ['quote.html?type=warehouse&source=services-warehousing', 'Request storage space →'] };
  Object.entries(actions).forEach(([id, [href, label]]) => {
    const block = document.getElementById(id); const foot = block?.querySelector('.service-foot');
    if (foot && !foot.querySelector('[data-funnel-action]')) foot.insertAdjacentHTML('beforeend', `<a data-funnel-action href="${href}">${label}</a>`);
  });
}
document.querySelectorAll('.footer-grid').forEach(grid => {
  const insights = grid.querySelector('a[href="insights.html"]');
  if (!insights || grid.querySelector('a[href="news.html"]')) return;
  const link = document.createElement('a');
  link.href = 'news.html';
  link.textContent = 'News';
  insights.after(link);
});
loadNews().then(items => { makeNewsBar(items); makeNewsPage(items); });
// Mobile navigation: an app-style bar fixed to the bottom of the viewport.
const tabs = [
  { href: 'index.html', label: 'Home', icon: '<path d="M3 10.4 12 3.2l9 7.2"/><path d="M5.6 9.4V20.8h12.8V9.4"/>' },
  { href: 'services.html', label: 'Services', icon: '<path d="M3 8.4 12 4l9 4.4-9 4.4z"/><path d="M3 12.6 12 17l9-4.4"/><path d="M3 16.4 12 20.8l9-4.4"/>' },
  { href: 'insights.html', label: 'Insights', icon: '<path d="M4 4.6h6.2A1.8 1.8 0 0 1 12 6.4v13a1.8 1.8 0 0 0-1.8-1.8H4z"/><path d="M20 4.6h-6.2A1.8 1.8 0 0 0 12 6.4v13a1.8 1.8 0 0 1 1.8-1.8H20z"/>' },
  { href: 'news.html', label: 'News', icon: '<path d="M4 5.2h13v14.2H4z"/><path d="M17 7.8h3v11.6H7"/><path d="M7 8.5h7M7 12h7M7 15.5h4.5"/>' },
  { href: 'contact.html', label: 'Contact', icon: '<path d="M6.2 3.6h2.9l1.5 3.9-2 1.5a12.2 12.2 0 0 0 6.4 6.4l1.5-2 3.9 1.5v2.9a1.8 1.8 0 0 1-1.9 1.8A15.8 15.8 0 0 1 4.4 5.5a1.8 1.8 0 0 1 1.8-1.9z"/>' },
  { href: 'quote.html', label: 'Quote', cta: true, icon: '<path d="M7 3.6h6.8L18.6 8.4V20.4H7z"/><path d="M13.6 3.6v5h5"/><path d="M9.6 13.2h6.4"/><path d="M9.6 16.4h4.2"/>' }
];
if (isDutchPage) {
  const dutchTabs = { 'index.html': ['nl.html', 'Home'], 'services.html': ['services.html', 'Diensten'], 'insights.html': ['kennisbank.html', 'Kennisbank'], 'news.html': ['nieuws.html', 'Nieuws'], 'contact.html': ['contact.html', 'Contact'], 'quote.html': ['quote.html', 'Offerte'] };
  tabs.forEach(tab => { const [href, label] = dutchTabs[tab.href]; tab.href = href; tab.label = label; });
}
const currentPage = location.pathname.split('/').pop() || 'index.html';
const tabbar = document.createElement('nav');
tabbar.className = 'tabbar';
tabbar.setAttribute('aria-label', 'Main');
tabbar.innerHTML = tabs.map(tab => {
  const current = tab.href === currentPage ? ' aria-current="page"' : '';
  const cta = tab.cta ? ' class="tab-cta"' : '';
  return `<a href="${tab.href}"${cta}${current}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${tab.icon}</svg>${tab.label}</a>`;
}).join('');
document.body.appendChild(tabbar);
document.body.classList.add('has-tabbar');

const formPrivacy = [
  ['#quoteForm', 'I understand Sea and Shore will use these details to prepare and respond to this request.'],
  ['#contactForm', 'I understand Sea and Shore will use these details to respond to my request.']
];
formPrivacy.forEach(([selector, copy]) => {
  const form = document.querySelector(selector);
  if (!form || form.querySelector('.form-privacy')) return;
  const field = document.createElement('div');
  field.className = 'field full form-privacy';
  field.innerHTML = `<label class="privacy-check"><input name="Privacy acknowledgement" type="checkbox" required> <span>${copy} Read our <a href="privacy.html">privacy statement</a>.</span></label>`;
  form.querySelector('button[type="submit"]')?.closest('p')?.before(field);
  const status = form.querySelector('.success');
  status?.setAttribute('role', 'status');
  status?.setAttribute('aria-live', 'polite');
});

// Click-to-play video: the YouTube player is only requested once the visitor asks for it.
document.querySelectorAll('[data-video]').forEach(frame => {
  const facade = frame.querySelector('.video-facade');
  if (!facade) return;
  facade.addEventListener('click', event => {
    event.preventDefault();
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${frame.dataset.video}?autoplay=1&rel=0&modestbranding=1`;
    player.title = 'Sea and Shore Services company video';
    player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.allowFullscreen = true;
    frame.replaceChildren(player);
    player.focus();
  });
});

const revealTargets = document.querySelectorAll('main > section, .mosaic > *, .cards .card, .insights .insight, .feature, .service-block, .support, .trigger, .step, .article, .feature-story, .group-head, .group-strip, .inline-cta');

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach(element => element.classList.add('is-visible'));
} else {
  revealTargets.forEach(element => element.classList.add('reveal'));

  // Reveal anything that is in view. Driven by scroll rather than only by
  // IntersectionObserver: observer entries are delivered asynchronously, so a fast
  // scroll or a jump to an anchor can pass an element before its entry is reported.
  const reveal = () => {
    const pending = document.querySelectorAll('.reveal:not(.is-visible)');
    pending.forEach(element => {
      const box = element.getBoundingClientRect();
      if (box.top < innerHeight - 40 && box.bottom > 0) element.classList.add('is-visible');
    });
    return pending.length;
  };

  let queued = false;
  const queueReveal = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (reveal() === 0) {
        removeEventListener('scroll', queueReveal);
        removeEventListener('resize', queueReveal);
      }
    });
  };

  addEventListener('scroll', queueReveal, { passive: true });
  addEventListener('resize', queueReveal, { passive: true });
  addEventListener('load', queueReveal);
  queueReveal();
}
requestAnimationFrame(() => document.body.classList.add('is-ready'));
