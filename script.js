const sets = [...document.querySelectorAll('.set')];
const brows = document.getElementById('brows');

function formatTime(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

function current() {
  return sets.find((set) => set.getAttribute('aria-pressed') === 'true') || sets[0];
}

function update() {
  const set = current();
  const extra = brows.checked ? 25 : 0;
  const mins = Number(set.dataset.mins) + (brows.checked ? 20 : 0);
  const label = set.dataset.name === 'Fill' ? 'Fill' : `${set.dataset.name} set`;
  document.getElementById('summary').textContent = brows.checked ? `${label}, plus brow shape` : label;
  document.getElementById('total').textContent = `$${Number(set.dataset.price) + extra}`;
  document.getElementById('time').textContent = formatTime(mins);
  document.getElementById('status').textContent = '';
}

sets.forEach((set) => {
  set.addEventListener('click', () => {
    sets.forEach((other) => other.setAttribute('aria-pressed', String(other === set)));
    update();
  });
});
brows.addEventListener('change', update);

const today = new Date();
document.getElementById('day').min = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
  .map((n) => String(n).padStart(2, '0')).join('-');

document.getElementById('bookForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('status').textContent = 'This is a concept site, so nothing was sent. On a real studio site, this request would go to the studio.';
});

update();
