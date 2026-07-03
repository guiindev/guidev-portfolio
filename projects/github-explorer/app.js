const LANG_COLORS = {
  JavaScript:'#f1e05a',TypeScript:'#3178c6',Python:'#3572A5',HTML:'#e34c26',
  CSS:'#563d7c',Java:'#b07219','C#':'#178600','C++':'#f34b7d',Ruby:'#701516',
  Go:'#00ADD8',Rust:'#dea584',PHP:'#4F5D95',Swift:'#ffac45',Kotlin:'#A97BFF',
  Shell:'#89e051',Vue:'#41b883',Dart:'#00B4AB',Lua:'#000080',Scala:'#c22d40',
};
const RECENT_KEY = 'guidev-gh-recent';
let allRepos = [], currentFilter = 'all', currentUser = null;

function getRecent() { return JSON.parse(localStorage.getItem(RECENT_KEY)||'[]'); }
function saveRecent(u) {
  let r = getRecent().filter(x=>x!==u);
  r.unshift(u); r = r.slice(0,6);
  localStorage.setItem(RECENT_KEY, JSON.stringify(r));
  renderRecent();
}
function renderRecent() {
  const r = getRecent();
  const wrap = document.getElementById('recent-wrap');
  const tags = document.getElementById('recent-tags');
  if (!r.length) { wrap.style.display='none'; return; }
  wrap.style.display='block';
  tags.innerHTML = r.map(u=>`<span class="recent-tag" onclick="quickSearch('${u}')"><i class="fab fa-github"></i> ${u}</span>`).join('');
}
function quickSearch(u) {
  document.getElementById('search-input').value = u;
  searchUser();
}

async function searchUser() {
  const q = document.getElementById('search-input').value.trim();
  if (!q) return;
  setLoading(true); setError(''); showProfile(false);
  try {
    const [uRes, rRes, gRes] = await Promise.all([
      fetch(`https://api.github.com/users/${q}`),
      fetch(`https://api.github.com/users/${q}/repos?per_page=100&sort=updated`),
      fetch(`https://api.github.com/users/${q}/gists?per_page=30`),
    ]);
    if (!uRes.ok) throw new Error(uRes.status===404?`Usuário "${q}" não encontrado.`:'Erro na API do GitHub. Tente novamente.');
    const user  = await uRes.json();
    const repos = rRes.ok ? await rRes.json() : [];
    const gists = gRes.ok ? await gRes.json() : [];
    currentUser = user;
    allRepos    = repos;
    saveRecent(q);
    renderProfile(user, repos, gists);
    showProfile(true);
  } catch(e) { setError(e.message); }
  finally { setLoading(false); }
}

function setLoading(v) {
  document.getElementById('loading-wrap').style.display = v?'block':'none';
  document.getElementById('search-btn').disabled = v;
}
function setError(msg) {
  const el = document.getElementById('error-wrap');
  el.style.display = msg?'block':'none';
  if (msg) document.getElementById('error-msg').textContent = msg;
}
function showProfile(v) { document.getElementById('profile-section').style.display = v?'block':'none'; }

function renderProfile(u, repos, gists) {
  const joined = new Date(u.created_at).getFullYear();
  const topLang = getTopLang(repos);
  document.getElementById('profile-card').innerHTML = `
    <img class="avatar" src="${u.avatar_url}" alt="${u.login}"/>
    <div style="flex:1">
      <div class="profile-name">${u.name||u.login}</div>
      <div class="profile-login">@${u.login}</div>
      ${u.bio?`<div class="profile-bio">${u.bio}</div>`:''}
      <div class="profile-meta">
        ${u.location?`<span class="meta-item"><i class="fas fa-map-marker-alt"></i>${u.location}</span>`:''}
        ${u.company?`<span class="meta-item"><i class="fas fa-building"></i>${u.company}</span>`:''}
        ${u.blog?`<span class="meta-item"><i class="fas fa-link"></i><a href="${u.blog.startsWith('http')?u.blog:'https://'+u.blog}" target="_blank" style="color:var(--blue-l);text-decoration:none">${u.blog}</a></span>`:''}
        <span class="meta-item"><i class="fas fa-calendar"></i>Desde ${joined}</span>
        ${topLang?`<span class="meta-item"><i class="fas fa-code"></i>${topLang}</span>`:''}
      </div>
      <div class="profile-stats">
        <div class="ps"><div class="ps-val">${u.public_repos}</div><div class="ps-label">Repos</div></div>
        <div class="ps"><div class="ps-val">${u.followers}</div><div class="ps-label">Seguidores</div></div>
        <div class="ps"><div class="ps-val">${u.following}</div><div class="ps-label">Seguindo</div></div>
        <div class="ps"><div class="ps-val">${gists.length}</div><div class="ps-label">Gists</div></div>
      </div>
      <div class="profile-actions">
        <a href="${u.html_url}" target="_blank" class="pa-btn pa-primary"><i class="fab fa-github"></i>Ver no GitHub</a>
        ${u.twitter_username?`<a href="https://twitter.com/${u.twitter_username}" target="_blank" class="pa-btn pa-outline"><i class="fab fa-twitter"></i>Twitter</a>`:''}
        ${u.blog?`<a href="${u.blog.startsWith('http')?u.blog:'https://'+u.blog}" target="_blank" class="pa-btn pa-outline"><i class="fas fa-external-link-alt"></i>Website</a>`:''}
      </div>
    </div>`;
  document.getElementById('tab-repo-count').textContent = repos.length;
  document.getElementById('tab-gist-count').textContent = gists.length;
  renderRepos(repos);
  renderGists(gists);
}

function getTopLang(repos) {
  const map = {};
  repos.forEach(r=>{ if(r.language) map[r.language]=(map[r.language]||0)+1; });
  const top = Object.entries(map).sort((a,b)=>b[1]-a[1])[0];
  return top ? top[0] : null;
}

function renderRepos(repos) {
  const langs = [...new Set(repos.map(r=>r.language).filter(Boolean))].slice(0,8);
  const filters = document.getElementById('repo-filters');
  filters.innerHTML = ['all','stars','forks',...langs].map(f=>`
    <button class="repo-filter${f===currentFilter?' active':''}" onclick="filterRepos('${f}',this)">
      ${f==='all'?'Todos':f==='stars'?'⭐ Com estrelas':f==='forks'?'🍴 Forkados':
      `<span class="lang-dot" style="background:${LANG_COLORS[f]||'#555'}"></span>${f}`}
    </button>`).join('');
  applyFilter(repos);
}

function filterRepos(f, btn) {
  currentFilter = f;
  document.querySelectorAll('.repo-filter').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  applyFilter(allRepos);
}

function applyFilter(repos) {
  let filtered = [...repos];
  if (currentFilter === 'stars') filtered = filtered.filter(r=>r.stargazers_count>0).sort((a,b)=>b.stargazers_count-a.stargazers_count);
  else if (currentFilter === 'forks') filtered = filtered.filter(r=>r.forks_count>0).sort((a,b)=>b.forks_count-a.forks_count);
  else if (currentFilter !== 'all') filtered = filtered.filter(r=>r.language===currentFilter);
  else filtered.sort((a,b)=>b.stargazers_count-a.stargazers_count);
  document.getElementById('repos-grid').innerHTML = filtered.slice(0,30).map(repoCard).join('') ||
    '<p style="color:var(--muted);padding:1rem">Nenhum repositório nesta categoria.</p>';
}

function repoCard(r) {
  const color = LANG_COLORS[r.language]||'#555';
  const updated = new Date(r.updated_at).toLocaleDateString('pt-BR');
  return `<div class="repo-card">
    <div class="repo-top">
      <a href="${r.html_url}" target="_blank" class="repo-name"><i class="fas fa-book"></i> ${r.name}</a>
      ${r.fork?'<span class="repo-fork-badge">Fork</span>':''}
    </div>
    ${r.description?`<div class="repo-desc">${r.description}</div>`:'<div class="repo-desc" style="color:#475569">Sem descrição</div>'}
    ${r.topics?.length?`<div class="repo-topics">${r.topics.slice(0,4).map(t=>`<span class="topic">${t}</span>`).join('')}</div>`:''}
    <div class="repo-meta">
      ${r.language?`<span class="repo-meta-item"><span class="lang-dot" style="background:${color}"></span>${r.language}</span>`:''}
      <span class="repo-meta-item"><i class="fas fa-star"></i>${r.stargazers_count}</span>
      <span class="repo-meta-item"><i class="fas fa-code-branch"></i>${r.forks_count}</span>
      <span class="repo-meta-item"><i class="fas fa-eye"></i>${r.watchers_count}</span>
      <span class="repo-meta-item"><i class="fas fa-clock"></i>${updated}</span>
    </div>
  </div>`;
}

function renderGists(gists) {
  const panel = document.getElementById('tab-gists-panel');
  if (!gists.length) { panel.innerHTML='<p style="color:var(--muted)">Nenhum gist público.</p>'; return; }
  panel.innerHTML = gists.map(g=>{
    const files = Object.keys(g.files);
    return `<div class="gist-card">
      <div>
        <a href="${g.html_url}" target="_blank">${g.description||files[0]||'Gist sem título'}</a>
        <div class="gist-files">${files.length} arquivo${files.length>1?'s':''}: ${files.slice(0,3).join(', ')}</div>
      </div>
      <span style="font-size:.75rem;color:var(--muted)">${new Date(g.updated_at).toLocaleDateString('pt-BR')}</span>
    </div>`;
  }).join('');
}

function switchTab(tab, btn) {
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-repos-panel').style.display = tab==='repos'?'block':'none';
  document.getElementById('tab-gists-panel').style.display = tab==='gists'?'block':'none';
}

document.getElementById('search-input').addEventListener('keydown', e => { if(e.key==='Enter') searchUser(); });
renderRecent();
// Auto-search com perfil do GUIDEV
document.getElementById('search-input').value = 'Guisalomone';
searchUser();
