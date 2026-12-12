const theme = document.querySelector('#theme');
function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
}
let preferred;
try { preferred = localStorage.getItem('youycg-theme'); } catch {}
applyTheme(preferred ? preferred === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
theme.hidden = false;
theme.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('youycg-theme', document.documentElement.dataset.theme); } catch {}
});

const choices = document.getElementById('choices');
if (choices) {
  const buttons = [...choices.querySelectorAll('button')];
  const items = [...document.querySelectorAll('[data-group]')];
  const query = document.getElementById('query');
  const empty = document.getElementById('empty');
  const result = document.getElementById('result');
  const normalize = text => text.normalize('NFKC').toLowerCase();
  const index = items.map(item => normalize(item.textContent));
  let group = 'all';

  function render() {
    const terms = normalize(query.value).trim().split(/\s+/);
    let count = 0;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === group));
    }
    items.forEach((item, i) => {
      const matches = group === 'all' || group === item.dataset.group;
      item.hidden = !matches || !terms.every(term => index[i].includes(term));
      if (!item.hidden) count++;
    });
    empty.hidden = count !== 0;
    result.textContent = count + ' 个项目';
  }

  function select(value) {
    group = value;
    render();
    // Share the selected category only. Keep typed search terms on the device.
    const url = new URL(window.location.href);
    if (value === 'all') url.searchParams.delete('group');
    else url.searchParams.set('group', value);
    url.hash = 'projects';
    try { window.history.replaceState(window.history.state, '', url); } catch {}
  }

  function restore() {
    const value = new URL(window.location.href).searchParams.get('group');
    group = buttons.some(button => button.dataset.filter === value) ? value : 'all';
    render();
  }

  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.filter)));
  query.addEventListener('input', render);
  query.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.isComposing) {
      query.value = '';
      render();
    }
  });
  document.getElementById('reset').addEventListener('click', () => {
    query.value = '';
    select('all');
    query.focus();
  });
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', restore);
  restore();
  document.getElementById('finder').hidden = false;
  choices.hidden = false;
}
