(() => {
  const containerId = 'GTM-WCD22ZH';
  const consentKey = 'sea-and-shore-analytics-consent';
  const queue = window.seaAndShoreTrackingQueue || [];
  let started = false;

  function send(event, details = {}) {
    const consent = localStorage.getItem(consentKey);
    if (consent === 'denied') return;
    if (consent !== 'granted') { queue.push([event, details]); return; }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...details });
  }

  function startGtm() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
    document.head.append(script);
  }

  function enableAnalytics() {
    localStorage.setItem(consentKey, 'granted');
    startGtm();
    queue.splice(0).forEach(([event, details]) => send(event, details));
    send('analytics_consent_granted');
  }

  window.seaAndShoreTrack = send;
  if (localStorage.getItem(consentKey) === 'granted') {
    enableAnalytics();
  } else if (!localStorage.getItem(consentKey)) {
    const nl = document.documentElement.lang === 'nl';
    const banner = document.createElement('aside');
    banner.className = 'analytics-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', nl ? 'Analytische cookies' : 'Analytics cookies');
    banner.innerHTML = `<p>${nl ? 'Met uw toestemming gebruiken we analytics om de offerteaanvraag te verbeteren. We meten nooit uw formulierantwoorden.' : 'With your permission, we use analytics to improve the quote-request journey. We never measure your form answers.'} <a href="privacy.html">${nl ? 'Privacy & cookies' : 'Privacy & cookies'}</a></p><div><button type="button" data-analytics-reject>${nl ? 'Alleen noodzakelijk' : 'Necessary only'}</button><button type="button" data-analytics-accept>${nl ? 'Analytics accepteren' : 'Accept analytics'}</button></div>`;
    document.body.append(banner);
    banner.querySelector('[data-analytics-reject]').addEventListener('click', () => { localStorage.setItem(consentKey, 'denied'); queue.splice(0); banner.remove(); });
    banner.querySelector('[data-analytics-accept]').addEventListener('click', () => { enableAnalytics(); banner.remove(); });
  }

  document.querySelectorAll('[data-analytics-preferences]').forEach(button => button.addEventListener('click', () => {
    localStorage.removeItem(consentKey);
    location.reload();
  }));
})();
