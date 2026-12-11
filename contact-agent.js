const form = document.getElementById('contactForm');
const status = document.getElementById('contactStatus');
const agentUrl = window.LEAD_AGENT_URL || 'https://sea-and-shore-lead-agent.onrender.com';
const params = new URLSearchParams(location.search);

if (form) {
  const topic = document.getElementById('contact-topic');
  const labels = { import: 'New quote or shipment', customs: 'Customs or documentation', 'existing-shipment': 'Existing shipment or booking', warehouse: 'Warehousing or distribution' };
  if (labels[params.get('topic')]) topic.value = labels[params.get('topic')];
  const reference = document.createElement('div');
  reference.className = 'field booking-reference';
  reference.innerHTML = '<label for="booking-reference">Booking reference <span>(if applicable)</span></label><input id="booking-reference" name="Booking reference" autocomplete="off" placeholder="e.g. SASO...">';
  topic.closest('.field').after(reference);
  const source = document.createElement('input');
  source.type = 'hidden'; source.name = 'Originating page'; source.value = params.get('source') || document.referrer || 'Contact page'; form.append(source);
  const campaign = document.createElement('input');
  campaign.type = 'hidden'; campaign.name = 'Campaign source'; campaign.value = params.get('utm_source') || ''; form.append(campaign);
}

form?.addEventListener('submit', async event => {
  event.preventDefault();
  const values = new FormData(form);
  status.hidden = false; status.textContent = 'Sending your message…';
  try {
    const response = await fetch(`${agentUrl}/api/contact`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: values.get('name'), email: values.get('email'), company: values.get('company'), phone: values.get('phone'), website: values.get('website'), details: Object.fromEntries(values.entries()) }) });
    if (!response.ok) throw new Error('request failed');
    form.reset(); status.textContent = 'Thank you. We received your message and will respond shortly.';
    window.dataLayer?.push({ event: 'contact_request_submitted', enquiry_type: values.get('Enquiry type') });
  } catch {
    status.innerHTML = 'We could not send your message. Your details remain in this form: please try again or <a href="mailto:info@sea-and-shore.com">email our team</a>. For urgent support, call <a href="tel:+31104090130">+31 (0)10 409 01 30</a>.';
  }
});
