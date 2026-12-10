// lualine state and tmux window tracking. No dependencies.
const root = document.documentElement;
const body = document.body;
const sections = [...document.querySelectorAll('main > section')];
const wins = [...document.querySelectorAll('.win')];
const fileEl = document.getElementById('sl-file');
const progEl = document.getElementById('sl-prog');
const modeEl = document.getElementById('sl-mode');
const clockEl = document.getElementById('sl-clock');

// The LazyVim dashboard footer reports startup time, so this one does too
document.getElementById('startup-ms').textContent = ` in ${performance.now().toFixed(2)}ms`;

let current = null;
let queued = false;

function setMode() {
  const visual = !document.getSelection().isCollapsed;
  const mode = visual ? 'visual' : current?.dataset.mode ?? 'normal';
  body.dataset.mode = mode;
  modeEl.textContent = mode.toUpperCase();
}

function update() {
  queued = false;
  const max = root.scrollHeight - innerHeight;
  const y = scrollY;
  const atEnd = max > 0 && y >= max - 2;
  progEl.textContent = y <= 0 ? 'Top' : atEnd ? 'Bot' : `${Math.round((y / max) * 100)}%`;

  // Active window: the last section whose top is above the probe line. Capped so a short
  // pane scrolled to the top still wins over the pane below it.
  const probe = Math.min(innerHeight * 0.3, 240);
  let active = sections[0];
  if (atEnd) active = sections[sections.length - 1];
  else for (const s of sections) if (s.getBoundingClientRect().top <= probe) active = s;
  if (active === current) return;
  current = active;
  sections.forEach((s, i) => {
    s.classList.toggle('active', s === active);
    if (s === active) wins[i].setAttribute('aria-current', 'true');
    else wins[i].removeAttribute('aria-current');
  });
  fileEl.textContent = active.dataset.file;
  body.classList.toggle('on-home', active === sections[0]);
  setMode();
}

addEventListener('scroll', () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(update);
  }
}, { passive: true });
addEventListener('resize', update);
document.addEventListener('selectionchange', setMode);
update();

// lualine_z clock, %R like LazyVim's
const tick = () => {
  const d = new Date();
  clockEl.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};
tick();
setInterval(tick, 10_000);
