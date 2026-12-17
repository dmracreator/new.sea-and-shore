const form = document.getElementById('quoteForm');
const trackedSections = new Set();
let started = false;
let completed = false;

const track = (event, details = {}) => window.seaAndShoreTrack?.(event, { form_name: 'quote_request', ...details });
const sectionFor = field => {
  if (['company', 'name', 'email', 'phone'].includes(field.id)) return 'contact';
  if (['origin', 'destination', 'ready-date'].includes(field.id)) return 'route';
  if (['load', 'container', 'quantity'].includes(field.id)) return 'shipment';
  if (['customs', 'delivery', 'warehouse'].includes(field.id)) return 'services';
  return 'cargo_details';
};

if (form) {
  track('quote_form_viewed');
  form.addEventListener('focusin', () => {
    if (!started) { started = true; track('quote_form_started'); }
  });
  form.addEventListener('change', ({ target }) => {
    if (!target.matches('input, select, textarea') || !target.value) return;
    const section = sectionFor(target);
    if (!trackedSections.has(section)) {
      trackedSections.add(section);
      track('quote_form_section_completed', { section });
    }
    if (target.id === 'load') track('quote_transport_type_selected', { transport_type: target.value });
  });
  form.addEventListener('invalid', ({ target }) => {
    track('quote_form_validation_error', { section: sectionFor(target) });
  }, true);
  form.addEventListener('submit', () => track('quote_form_submit_attempt', { sections_completed: trackedSections.size }), true);
  addEventListener('pagehide', () => {
    if (started && !completed) track('quote_form_abandoned', { sections_completed: trackedSections.size });
  });
}

export function trackQuoteSubmitted(requestType) {
  completed = true;
  track('quote_form_submitted', { request_type: requestType || 'unknown', sections_completed: trackedSections.size });
}

export function trackQuoteFailed() {
  track('quote_form_submit_failed', { sections_completed: trackedSections.size });
}
