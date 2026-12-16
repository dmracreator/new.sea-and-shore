const translations = {
  'news-december-asia-europe.html': {
    title: 'Azië–Europa-tarieven stijgen wanneer capaciteit krapper wordt.',
    intro: 'Wanneer ruimte en materieel strakker worden, zegt een laag basistarief minder dan de afvaart, geldigheid en voorwaarden die erachter zitten.',
    body: `<p class="intro-line">Een stijging op de Azië–Europa-markt is vooral een planningssignaal. De relevante vraag is niet alleen wat de markt doet, maar welke afvaart, ruimte en vrije tijd voor uw container bevestigd kunnen worden.</p><h2>Wat dit voor uw boeking betekent</h2><p>Vraag om de geldigheidsdatum van het tarief, de naam van de afvaart en de beschikbare equipment. Bij krappe capaciteit kan een offerte die vandaag goedkoop lijkt morgen niet meer uitvoerbaar zijn.</p><p>Vergelijk ook de route. Een indirecte service kan aantrekkelijk geprijsd zijn, maar de extra overslag vergroot de kans op vertraging en verschuift de datum waarop uw magazijn de goederen werkelijk kan ontvangen.</p><h2>Wat u nu kunt doen</h2><p>Bevestig uw cargo-ready datum vroeg, stuur documenten vóór de cut-off en vraag naar een realistisch alternatief als de eerste afvaart niet haalbaar is. Een bevestigde latere afvaart is vaak goedkoper dan een rollover met spoedkosten aan bestemming.</p>`
  },
  'news-december-transpacific.html': {
    title: 'Azië–VS-tarieven bewegen per kust verschillend.',
    intro: 'Capaciteit en vraag kunnen aan de west- en oostkust een ander effect hebben. Vergelijk daarom uw eigen havencombinatie, niet een gemiddeld marktcijfer.',
    body: `<p class="intro-line">Een Transpacific-tarief is alleen bruikbaar wanneer het past bij de laad- en loshaven, de gewenste aankomstdatum en de beschikbare afvaart.</p><h2>Waarom een gemiddelde prijs niet genoeg is</h2><p>Westkust- en oostkustdiensten hebben verschillende rotaties, capaciteit en inland vervolgtrajecten. Ook een ogenschijnlijk gelijk tarief kan daardoor verschillen in transittijd, vrije tijd en lokale kosten.</p><p>Voor zendingen met een vaste afleverweek is de feitelijke ETA pas het begin. Douanevrijgave, terminalbeschikbaarheid en trucking bepalen wanneer de container echt kan worden ontvangen.</p><h2>Wat u nu kunt doen</h2><p>Laat de route, carrier, afvaart en bestemmingstarieven naast elkaar zetten. Geef ook uw uiterste afleverdatum door, zodat een alternatief niet alleen op zeevracht maar op totale uitvoerbaarheid wordt beoordeeld.</p>`
  },
  'news-red-sea-services.html': {
    title: 'Rode Zee-routering blijft een keuze per service.',
    intro: 'Een terugkeer via Suez kan tijd besparen, maar de gevolgen verschillen per carrier, afvaart en aansluitende haven.',
    body: `<p class="intro-line">Routering via de Rode Zee is geen algemene belofte voor iedere zending. De route die op papier korter is, moet nog steeds passen bij de rotatie, havenaanlopen en operationele omstandigheden van de gekozen service.</p><h2>Waar u op moet letten</h2><p>Vraag bij het boeken welke route de specifieke afvaart volgt en of er overslag of een aangepaste rotatie gepland staat. De public transit time van een carrier is niet hetzelfde als een bevestigde afleverdatum.</p><p>Houd rekening met het effect op aansluitende planning: documentcut-offs, beschikbaarheid van materieel en inland transport kunnen de operationele uitkomst meer beïnvloeden dan de route op zichzelf.</p><h2>Wat u nu kunt doen</h2><p>Werk achteruit vanaf uw afleverdatum en vraag bij een kritische zending om ten minste één reëel alternatief. Ons team beoordeelt daarbij route, beschikbare ruimte en de vervolgstappen na aankomst.</p>`
  }
};
const pageKey = location.pathname.split('/').pop();
const translation = translations[pageKey];
if (translation) {
  document.documentElement.lang = 'nl';
  document.title = `${translation.title} | Sea and Shore Services`;
  document.querySelector('.news-article-head .mono').textContent = 'Marktbriefing · December 2026';
  document.querySelector('.news-article-head h1').textContent = translation.title;
  document.querySelector('.news-article-head p').textContent = translation.intro;
  document.querySelector('.news-date').textContent = 'December 2026 · Marktbriefing';
  document.querySelector('.news-aside').innerHTML = 'Wat dit betekent<br>voor uw zending';
  document.querySelector('.news-body').innerHTML = `${translation.body}<div class="article-actions"><a class="button" href="quote.html?source=dutch-news">Bespreek uw route →</a><a class="button outline" href="nieuws.html">Terug naar nieuws →</a></div>`;
  document.querySelectorAll('.nav a').forEach(link => {
    const labels = { 'services.html': 'Diensten', 'insights.html': 'Kennisbank', 'contact.html': 'Contact', 'quote.html': 'Offerte aanvragen →' };
    if (labels[link.getAttribute('href')]) link.textContent = labels[link.getAttribute('href')];
    if (link.getAttribute('href') === 'insights.html') link.href = 'kennisbank.html';
  });
}
