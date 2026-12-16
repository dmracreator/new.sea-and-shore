const main = document.querySelector('main');
if (document.documentElement.lang === 'en' && main && location.pathname.endsWith('insights.html')) {
  const topics = [...document.querySelectorAll('.article')];
  const first = topics[0];
  const hub = document.createElement('section');
  hub.className = 'insight-quickstart';
  hub.innerHTML = '<div><div class="mono">Start here</div><h2>What do you need to decide today?</h2><p>Use this as a quick reference. Search a term or open only the guide relevant to your shipment.</p></div><a href="#request"><div class="mono">New shipment</div><h3>Prepare a quote</h3><p>Route, cargo, dates and the detail that changes a price.</p></a><a href="#customs"><div class="mono">Importing now</div><h3>Clear customs</h3><p>Documents, release and the questions to answer before arrival.</p></a><a href="#planning"><div class="mono">Existing shipment</div><h3>Protect the plan</h3><p>Cut-offs, free time, delays and where to ask for support.</p></a>';
  first.before(hub);
  const search = document.createElement('div');
  search.className = 'insight-search';
  search.innerHTML = '<label for="insight-search-input">Find a term</label><input id="insight-search-input" type="search" placeholder="Try: Incoterms, demurrage, customs, LCL, free time"><span class="insight-search-status">Search the guides below</span>';
  hub.after(search);
  const input = search.querySelector('input');
  topics.forEach(article => {
    const body = article.querySelector('.article-body');
    if (!body) return;
    const details = document.createElement('details'); details.className = 'article-expand';
    const summary = document.createElement('summary'); summary.textContent = 'Open full guide';
    details.append(summary, ...[...body.childNodes]); body.append(details);
  });
  const status = search.querySelector('.insight-search-status');
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let matches = 0;
    topics.forEach(article => {
      const match = !query || article.textContent.toLowerCase().includes(query);
      article.classList.toggle('is-filtered', !match);
      if (match) matches += 1;
    });
    status.textContent = query ? `${matches} ${matches === 1 ? 'guide found' : 'guides found'}` : 'Search the guides below';
  });
  addEventListener('hashchange', () => document.querySelector(location.hash + ' details')?.setAttribute('open', ''));
  document.querySelector(location.hash + ' details')?.setAttribute('open', '');
}
