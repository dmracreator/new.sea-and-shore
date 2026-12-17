import { estimate } from './estimate.js';
import { trackQuoteFailed, trackQuoteSubmitted } from './quote-tracking.js';

const $ = id => document.getElementById(id);
const agentUrl = window.LEAD_AGENT_URL || 'https://sea-and-shore-lead-agent.onrender.com';
const form = $('quoteForm');
const params = new URLSearchParams(location.search);
const money = value => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

if (!$('load').querySelector('option[value="warehouse"]')) $('load').insertAdjacentHTML('beforeend', '<option value="warehouse">Warehousing / storage</option>');

function hidden(name, value) {
  const field = document.createElement('input');
  field.type = 'hidden'; field.name = name; field.value = value;
  form.append(field);
}
function extraFields(type) {
  document.querySelector('.quote-extra-fields')?.remove();
  const block = document.createElement('div');
  block.className = 'field-grid quote-extra-fields';
  if (type === 'lcl') block.innerHTML = `<div class="field"><label>Approximate volume (m³) *</label><input name="Approximate volume (m³)" type="number" min="0.1" step="0.1" required></div><div class="field"><label>Gross weight (kg) *</label><input name="Gross weight (kg)" type="number" min="1" required></div>`;
  if (['air', 'road-rail'].includes(type)) block.innerHTML = `<div class="field full"><label>Required arrival date</label><input name="Required arrival date" type="date"></div>`;
  if (type === 'warehouse') block.innerHTML = `<div class="field"><label>Approximate volume *</label><input name="Storage volume" required placeholder="e.g. 10 pallets or 30 m³"></div><div class="field"><label>Storage start date</label><input name="Storage start date" type="date"></div><div class="field full"><label>Expected storage duration</label><input name="Storage duration" placeholder="e.g. 3 weeks"></div>`;
  if (block.innerHTML) $('load').closest('.field-grid').after(block);
}
function updateEstimate() {
  const type = $('load').value;
  const isFcl = type === 'fcl';
  document.querySelectorAll('.fcl-only').forEach(element => {
    element.hidden = !isFcl;
    element.querySelectorAll('input, select').forEach(field => { field.disabled = !isFcl; field.required = isFcl; });
  });
  extraFields(type);
  if (!isFcl) {
    $('estimateValue').textContent = 'Tailored';
    $('estimateRange').textContent = 'We will confirm the right equipment, route and live rate.';
    $('estimateBreakdown').innerHTML = '<div><span>Request type</span><strong>Manual review</strong></div>';
    return;
  }
  const result = estimate({ container: $('container').value, quantity: $('quantity').value, customs: $('customs').checked, delivery: $('delivery').checked, warehouse: $('warehouse').checked });
  $('estimateValue').textContent = money(result.total);
  $('estimateRange').textContent = `Likely range ${money(result.low)} – ${money(result.high)}`;
  $('estimateBreakdown').innerHTML = `<div><span>Transport estimate</span><strong>${money(result.freight)}</strong></div><div><span>Selected services</span><strong>${money(result.extras)}</strong></div>`;
}

['origin', 'destination'].forEach(key => { if (params.get(key)) $(key).value = params.get(key); });
const equipment = { "20' Dry": '20DV', "40' Dry": '40DV', "40' High Cube": '40HC', "40' Reefer": '40RH' };
if (params.get('container')) $('container').value = equipment[params.get('container')] || params.get('container');
if (params.get('type')) $('load').value = params.get('type');
hidden('Originating page', params.get('source') || document.referrer || 'Direct quote page');
hidden('Campaign source', params.get('utm_source') || '');
const readyDate = $('ready-date');
readyDate.required = false;
readyDate.insertAdjacentHTML('afterend', '<small class="field-help">Leave blank when the cargo-ready date is not known yet.</small>');
document.querySelectorAll('#quoteForm input,#quoteForm select').forEach(field => { field.addEventListener('input', updateEstimate); field.addEventListener('change', updateEstimate); });
updateEstimate();

form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = new FormData(form);
  const payload = { name: data.get('Contact name'), email: data.get('Email'), company: data.get('Company'), phone: data.get('Phone'), website: data.get('website'), details: Object.fromEntries(data.entries()) };
  const success = $('success');
  success.style.display = 'block'; success.textContent = 'Sending your request…';
  try {
    const response = await fetch(`${agentUrl}/api/quote`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error('request failed');
    const result = await response.json();
    form.reset(); updateEstimate();
    success.textContent = result.confirmationSent ? 'Thank you. Your request is with Sea and Shore Services and a confirmation email is on its way.' : 'Thank you. Your request is with Sea and Shore Services.';
    trackQuoteSubmitted(payload.details['Shipment type']);
  } catch {
    trackQuoteFailed();
    success.innerHTML = 'We could not send your request. Your details remain in this form: please try again or <a href="mailto:info@sea-and-shore.com">email our team</a>.';
  }
});
