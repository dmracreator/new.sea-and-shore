const ports = [
  ['Europe', 'Rotterdam, NL'], ['Europe', 'Antwerp-Bruges, BE'], ['Europe', 'Hamburg, DE'], ['Europe', 'Felixstowe, GB'], ['Europe', 'Piraeus, GR'],
  ['Asia', 'Shanghai, CN'], ['Asia', 'Ningbo-Zhoushan, CN'], ['Asia', 'Yantian, CN'], ['Asia', 'Singapore, SG'], ['Asia', 'Busan, KR'], ['Asia', 'Hong Kong, HK'], ['Asia', 'Jebel Ali, AE'], ['Asia', 'Mumbai (Nhava Sheva), IN'],
  ['Africa', 'Tanger Med, MA'], ['Africa', 'Durban, ZA'], ['Africa', 'Mombasa, KE'], ['Africa', 'Lagos (Apapa), NG'],
  ['North America', 'Los Angeles / Long Beach, US'], ['North America', 'New York / New Jersey, US'], ['North America', 'Savannah, US'], ['North America', 'Houston, US'], ['North America', 'Vancouver, CA'], ['North America', 'Manzanillo, MX'],
  ['South America', 'Santos, BR'], ['South America', 'Buenos Aires, AR'], ['South America', 'Cartagena, CO'], ['South America', 'Callao, PE'], ['South America', 'Valparaíso, CL'],
  ['Oceania', 'Sydney, AU'], ['Oceania', 'Melbourne, AU'], ['Oceania', 'Brisbane, AU'], ['Oceania', 'Auckland, NZ']
];
const profiles = { 'Europe-Asia':[28,38,2500,4100], 'Europe-Africa':[14,25,1800,3100], 'Europe-North America':[11,20,1700,2900], 'Europe-South America':[18,29,2100,3400], 'Europe-Oceania':[38,50,3500,5300], 'Asia-Africa':[19,31,2200,3600], 'Asia-North America':[14,26,2100,3800], 'Asia-South America':[30,44,3000,4800], 'Asia-Oceania':[12,22,1800,3000], 'Africa-North America':[25,37,2700,4200], 'Africa-South America':[17,29,2300,3600], 'Africa-Oceania':[28,42,3200,5000], 'North America-South America':[14,27,1900,3300], 'North America-Oceania':[24,38,3000,4700], 'South America-Oceania':[30,45,3400,5200] };
const $ = id => document.getElementById(id);
const form = $('heroQuoteForm');
const agentUrl = window.LEAD_AGENT_URL || 'https://sea-and-shore-lead-agent.onrender.com';
const language = document.documentElement.lang;
const copy = language === 'nl' ? { select: 'Kies twee verschillende havens voor een planningsinschatting.', transit: 'Transittijd over zee', estimate: 'Haven-tot-haven-inschatting', days: 'dagen', first: 'Kies eerst twee verschillende havens.', sending: 'Uw aanvraag wordt verstuurd…', sent: 'Dank u — uw inschatting is naar ons team gestuurd.', failed: 'Uw aanvraag kan nu niet worden verstuurd. E-mail alstublieft' } : language === 'de' ? { select: 'Wählen Sie zwei verschiedene Häfen für eine Planungsschätzung.', transit: 'Seetransitzeit', estimate: 'Hafen-zu-Hafen-Schätzung', days: 'Tage', first: 'Wählen Sie zuerst zwei verschiedene Häfen.', sending: 'Ihre Anfrage wird gesendet…', sent: 'Vielen Dank — Ihre Schätzung wurde an unser Team gesendet.', failed: 'Diese Anfrage konnte gerade nicht gesendet werden. Bitte schreiben Sie an' } : { select: 'Select two different ports for a planning estimate.', transit: 'Ocean transit', estimate: 'Port-to-port estimate', days: 'days', first: 'Please choose two different ports first.', sending: 'Sending your request…', sent: 'Thank you — your estimate has been sent to our team.', failed: 'We could not send this request right now. Please email' };
const money = amount => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);
const continentFor = port => ports.find(([, name]) => name === port)?.[0];
function populate(select) { if (select.querySelector('optgroup')) return; let current = ''; ports.forEach(([continent, name]) => { if (continent !== current) { current = continent; const group = document.createElement('optgroup'); group.label = continent; select.append(group); } const option = document.createElement('option'); option.value = name; option.textContent = name; select.lastElementChild.append(option); }); }
function routeEstimate() { const origin = $('heroOrigin').value, destination = $('heroDestination').value, equipment = $('heroContainer').value; if (!origin || !destination || origin === destination) return null; const from = continentFor(origin), to = continentFor(destination); const key = [from, to].sort().join('-'); let [daysLow, daysHigh, low, high] = profiles[key] || [5,11,900,1600]; if (from === to) { [daysLow, daysHigh, low, high] = from === 'Europe' ? [4,10,750,1350] : [6,15,1050,1900]; } const multiplier = equipment.includes('Reefer') ? 1.3 : equipment.includes('High Cube') ? 1.08 : equipment.includes("20'") ? .78 : 1; return { daysLow, daysHigh, low: Math.round(low * multiplier / 50) * 50, high: Math.round(high * multiplier / 50) * 50 }; }
function update() {
  const estimate = routeEstimate(), result = $('heroQuoteResult');
  let quote = $('heroLiveQuote');
  if (!quote) {
    quote = document.createElement('a'); quote.id = 'heroLiveQuote'; quote.className = 'button light is-disabled';
    quote.textContent = language === 'nl' ? 'Offerte aanvragen voor deze route →' : 'Request a quote for this route →';
    form.querySelector('button[type="submit"]').before(quote);
    const alternative = document.createElement('p'); alternative.className = 'hero-quote-alternative';
    alternative.innerHTML = language === 'nl' ? '<a href="quote.html?type=lcl&amp;source=homepage">Deellading of ander transport?</a>' : '<a href="quote.html?type=lcl&amp;source=homepage">Part load or another transport?</a>';
    result.after(alternative);
  }
  if (!estimate) {
    result.innerHTML = `<span>${copy.select}</span>`;
    quote.href = 'quote.html?source=homepage'; quote.setAttribute('aria-disabled', 'true'); quote.classList.add('is-disabled');
    return;
  }
  result.innerHTML = `<div><span>${copy.transit}</span><b>${estimate.daysLow}–${estimate.daysHigh} ${copy.days}</b></div><div><span>${copy.estimate}</span><b>${money(estimate.low)}–${money(estimate.high)}</b></div>`;
  quote.href = `quote.html?type=fcl&source=homepage&origin=${encodeURIComponent($('heroOrigin').value)}&destination=${encodeURIComponent($('heroDestination').value)}&container=${encodeURIComponent($('heroContainer').value)}`;
  quote.removeAttribute('aria-disabled'); quote.classList.remove('is-disabled');
}
populate($('heroOrigin')); populate($('heroDestination'));
['heroOrigin', 'heroDestination', 'heroContainer'].forEach(id => $(id).addEventListener('change', update));
form.addEventListener('submit', async event => { event.preventDefault(); const estimate = routeEstimate(); const status = $('heroQuoteStatus'); if (!estimate) { status.textContent = copy.first; return; } const data = new FormData(form); const payload = { name: data.get('Contact name'), email: data.get('Email'), company: data.get('Company'), website: data.get('website'), details: { origin: data.get('Origin'), destination: data.get('Destination'), container: data.get('Container'), planningEstimate: `${estimate.daysLow}–${estimate.daysHigh} ${copy.days}; ${money(estimate.low)}–${money(estimate.high)}`, 'Originating page': 'Homepage estimate', 'Request intent': 'Email estimate only' } }; status.textContent = copy.sending; try { const response = await fetch(`${agentUrl}/api/quote`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }); if (!response.ok) throw new Error('Request failed'); status.textContent = copy.sent; window.dataLayer?.push({ event: 'estimate_emailed' }); } catch { status.innerHTML = `${copy.failed} <a href="mailto:pr@sea-and-shore.com">pr@sea-and-shore.com</a>.`; } });
