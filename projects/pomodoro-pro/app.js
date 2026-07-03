const STATS_KEY = 'guidev-pomodoro-stats';
const TASKS_KEY = 'guidev-pomodoro-tasks';
const CIRCUMFERENCE = 2 * Math.PI * 104;

let cfg = { pomodoro: 25, short: 5, long: 15 };
let mode = 'pomodoro';
let running = false, soundOn = true, sessionCount = 0, streak = 0;
let totalFocusMin = 0, completedPomos = 0, timer = null;
let timeLeft = cfg.pomodoro * 60;
let tasks = JSON.parse(localStorage.getItem(TASKS_KEY) || '[]');
let stats = JSON.parse(localStorage.getItem(STATS_KEY) || '{"pomos":0,"focus":0,"streak":0,"tasks":0,"log":[]}');

const MODES = {
  pomodoro: { label: 'Tempo de foco',   color: '#ef4444', body: '' },
  short:    { label: 'Pausa curta',     color: '#22c55e', body: 'break-mode' },
  long:     { label: 'Pausa longa',     color: '#a855f7', body: 'long-break-mode' },
};

function getModeTime(m) { return cfg[m === 'short' ? 'short' : m === 'long' ? 'long' : 'pomodoro'] * 60; }

function setMode(m, btn) {
  mode = m;
  running = false;
  clearInterval(timer);
  timeLeft = getModeTime(m);
  document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.body.className = MODES[m].body;
  const pb = document.getElementById('play-btn');
  pb.className = 'ctrl play-ctrl' + (m !== 'pomodoro' ? ' ' + (m === 'short' ? 'break' : 'long') : '');
  document.getElementById('play-icon').className = 'fas fa-play';
  document.getElementById('play-btn').innerHTML = '<i class="fas fa-play" id="play-icon"></i> Iniciar';
  document.getElementById('mode-label').textContent = MODES[m].label;
  document.getElementById('timer-prog').style.stroke = MODES[m].color;
  updateTimerUI();
}

function togglePlay() {
  running = !running;
  const icon = document.getElementById('play-icon');
  const btn  = document.getElementById('play-btn');
  if (running) {
    icon.className = 'fas fa-pause';
    btn.innerHTML = '<i class="fas fa-pause"></i> Pausar';
    startTick();
  } else {
    icon.className = 'fas fa-play';
    btn.innerHTML = '<i class="fas fa-play"></i> Continuar';
    clearInterval(timer);
  }
}

function startTick() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (!running) return;
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      clearInterval(timer);
      running = false;
      onComplete();
    }
  }, 1000);
}

function updateTimerUI() {
  const total = getModeTime(mode);
  const pct   = timeLeft / total;
  const offset = CIRCUMFERENCE * (1 - pct);
  document.getElementById('timer-prog').style.strokeDashoffset = offset;
  document.getElementById('timer-display').textContent = fmt(timeLeft);
  document.getElementById('session-label').textContent = `Sessão #${sessionCount + 1}`;
}

function fmt(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

function onComplete() {
  playSound('complete');
  if (mode === 'pomodoro') {
    sessionCount++;
    completedPomos++;
    totalFocusMin += cfg.pomodoro;
    streak++;
    stats.pomos++;
    stats.focus += cfg.pomodoro;
    stats.streak = Math.max(stats.streak, streak);
    stats.log.unshift({ type: 'pomodoro', duration: cfg.pomodoro, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) });
    stats.log = stats.log.slice(0, 20);
    saveStats();
    // Auto switch to break
    const nextMode = sessionCount % 4 === 0 ? 'long' : 'short';
    setTimeout(() => {
      const tab = document.querySelector(`.mode-tab.${nextMode}`);
      if (tab) setMode(nextMode, tab);
      notifyUser(nextMode === 'long' ? 'Pausa longa merecida! 🎉' : 'Hora da pausa curta ☕');
    }, 1000);
  } else {
    stats.log.unshift({ type: 'break', duration: mode === 'long' ? cfg.long : cfg.short, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) });
    stats.log = stats.log.slice(0, 20);
    saveStats();
    setTimeout(() => {
      const tab = document.querySelector('.mode-tab.pomodoro');
      if (tab) setMode('pomodoro', tab);
      notifyUser('Foco! Bora trabalhar 🍅');
    }, 1000);
  }
  updateStats();
}

function notifyUser(msg) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('🍅 Pomodoro Pro', { body: msg });
  }
  document.title = msg + ' — Pomodoro Pro';
  setTimeout(() => document.title = 'Pomodoro Pro | GUIDEV', 4000);
}

function skipBack() {
  clearInterval(timer); running = false;
  timeLeft = getModeTime(mode);
  document.getElementById('play-btn').innerHTML = '<i class="fas fa-play"></i> Iniciar';
  updateTimerUI();
}

function skipNext() { clearInterval(timer); running = false; timeLeft = 0; onComplete(); }

function toggleSound() {
  soundOn = !soundOn;
  document.getElementById('sound-btn').innerHTML = soundOn
    ? '<i class="fas fa-volume-up"></i>'
    : '<i class="fas fa-volume-mute"></i>';
}

function playSound(type) {
  if (!soundOn) return;
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const freqs = type === 'complete' ? [523, 659, 784, 1047] : [440];
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = f;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.3);
    osc.start(ctx.currentTime + i * 0.15);
    osc.stop(ctx.currentTime + i * 0.15 + 0.3);
  });
}

function addTask() {
  const v = document.getElementById('task-input').value.trim();
  if (!v) return;
  tasks.push({ id: Date.now(), text: v, done: false, pomos: 0 });
  document.getElementById('task-input').value = '';
  saveTasks(); renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  if (tasks.find(t => t.id === id)?.done) { stats.tasks++; saveStats(); updateStats(); }
  saveTasks(); renderTasks();
}

function deleteTask(id) { tasks = tasks.filter(t => t.id !== id); saveTasks(); renderTasks(); }

function renderTasks() {
  const done = tasks.filter(t => t.done).length;
  document.getElementById('tasks-done-label').textContent = `${done}/${tasks.length}`;
  document.getElementById('task-list').innerHTML = tasks.map(t => `
    <div class="task-item${t.done ? ' done' : ''}">
      <div class="t-check" onclick="toggleTask(${t.id})">${t.done ? '<i class="fas fa-check"></i>' : ''}</div>
      <span class="t-text">${t.text}</span>
      ${t.pomos > 0 ? `<span class="t-pomos">🍅×${t.pomos}</span>` : ''}
      <button class="t-del" onclick="deleteTask(${t.id})"><i class="fas fa-times"></i></button>
    </div>`).join('') || '<p style="color:var(--muted);font-size:.82rem;padding:.5rem">Sem tarefas. Adicione uma!</p>';
}

function saveStats() { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); }
function saveTasks() { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)); }

function updateStats() {
  document.getElementById('s-pomos').textContent  = stats.pomos;
  document.getElementById('s-focus').textContent  = stats.focus >= 60 ? Math.floor(stats.focus / 60) + 'h' : stats.focus + 'm';
  document.getElementById('s-streak').textContent = stats.streak;
  document.getElementById('s-tasks').textContent  = stats.tasks;
  const log = document.getElementById('sessions-log');
  if (!stats.log.length) { log.innerHTML = ''; return; }
  const maxDur = Math.max(...stats.log.map(s => s.duration));
  log.innerHTML = `<div class="sessions-title">Histórico recente</div>` +
    stats.log.slice(0, 6).map(s => {
      const color = s.type === 'pomodoro' ? 'var(--red)' : 'var(--green)';
      const label = s.type === 'pomodoro' ? '🍅 Foco' : '☕ Pausa';
      return `<div class="session-bar-wrap">
        <span class="session-bar-label">${label} ${s.time}</span>
        <div class="session-bar"><div class="session-bar-fill" style="width:${(s.duration/maxDur)*100}%;background:${color}"></div></div>
        <span style="font-size:.7rem;color:var(--muted);min-width:30px">${s.duration}m</span>
      </div>`;
    }).join('');
}

function applySettings() {
  cfg.pomodoro = parseInt(document.getElementById('cfg-pomodoro').value) || 25;
  cfg.short    = parseInt(document.getElementById('cfg-short').value) || 5;
  cfg.long     = parseInt(document.getElementById('cfg-long').value) || 15;
  skipBack();
}

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission();
}

// Init
document.getElementById('timer-prog').style.stroke = MODES.pomodoro.color;
document.getElementById('timer-prog').style.strokeDasharray = CIRCUMFERENCE;
document.getElementById('timer-prog').style.strokeDashoffset = 0;
document.getElementById('task-input').addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
renderTasks();
updateStats();
updateTimerUI();
