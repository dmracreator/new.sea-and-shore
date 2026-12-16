const field = document.querySelector('#knowledge-search');
const guides = [...document.querySelectorAll('[data-guide]')];
const status = document.querySelector('.hub-status');
if (field && status) {
  const filter = () => {
    const query = field.value.trim().toLocaleLowerCase('nl-NL');
    let count = 0;
    guides.forEach(guide => {
      const matches = !query || guide.textContent.toLocaleLowerCase('nl-NL').includes(query);
      guide.classList.toggle('is-hidden', !matches);
      if (matches) count += 1;
    });
    status.textContent = query ? `${count} ${count === 1 ? 'onderwerp gevonden' : 'onderwerpen gevonden'}` : 'Zoek in de kennisbank';
  };
  field.addEventListener('input', filter);
}
