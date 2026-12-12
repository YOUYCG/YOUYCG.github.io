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
const buttons = choices.querySelectorAll('button');
const items = document.querySelectorAll('[data-group]');
choices.hidden = false;
buttons.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let shown = 0;
  items.forEach(item => {
    item.hidden = selected !== 'all' && selected !== item.dataset.group;
    if (!item.hidden) shown++;
  });
  document.getElementById('result').textContent = button.textContent + '，共 ' + shown + ' 个项目';
}));
