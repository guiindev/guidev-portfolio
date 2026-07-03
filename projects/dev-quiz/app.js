const QUESTIONS = {
  html: [
    {q:"Qual tag define o título de um documento HTML?",opts:["<title>","<head>","<h1>","<meta>"],a:0,exp:"A tag <title> define o título exibido na aba do navegador.",diff:"easy"},
    {q:"Qual atributo torna um campo de formulário obrigatório?",opts:["required","mandatory","validate","must"],a:0,exp:"O atributo 'required' impede o envio do formulário se o campo estiver vazio.",diff:"easy"},
    {q:"O que significa a sigla HTML?",opts:["HyperText Markup Language","HighText Machine Language","Hyper Transfer Markup Language","HyperText Multiple Language"],a:0,exp:"HTML = HyperText Markup Language — linguagem de marcação de hipertexto.",diff:"easy"},
    {q:"Qual tag é usada para criar um link?",opts:["<a>","<link>","<href>","<url>"],a:0,exp:"A tag <a> com o atributo href cria hiperlinks.",diff:"easy"},
    {q:"Qual atributo define o destino de um link em nova aba?",opts:['target="_blank"','target="_new"','open="new"','href="blank"'],a:0,exp:'target="_blank" abre o link em uma nova aba do navegador.',diff:"medium"},
    {q:"Qual elemento HTML5 é semântico para navegação?",opts:["<nav>","<div>","<section>","<menu>"],a:0,exp:"<nav> é um elemento semântico do HTML5 para áreas de navegação.",diff:"medium"},
    {q:"O que faz o atributo 'defer' numa tag <script>?",opts:["Executa o script após o HTML ser carregado","Cancela o script","Executa o script imediatamente","Comprime o script"],a:0,exp:"'defer' adia a execução do script até o DOM estar totalmente carregado.",diff:"hard"},
    {q:"Qual meta tag configura o viewport para responsividade?",opts:['<meta name="viewport" content="width=device-width">','<meta name="mobile" content="responsive">','<meta charset="responsive">','<meta name="scale" content="1">'],a:0,exp:"Essa meta tag instrui o browser a usar a largura real do dispositivo.",diff:"hard"},
  ],
  css: [
    {q:"Qual propriedade CSS muda a cor do texto?",opts:["color","text-color","font-color","foreground"],a:0,exp:"A propriedade 'color' define a cor do texto de um elemento.",diff:"easy"},
    {q:"Como centralizar um elemento com Flexbox?",opts:["justify-content: center; align-items: center","margin: 0 auto","text-align: center","position: center"],a:0,exp:"Flexbox permite centralizar horizontal e verticalmente com justify-content e align-items.",diff:"easy"},
    {q:"O que significa 'cascading' em CSS?",opts:["Estilos em cascata, do mais amplo ao mais específico","Animações em cascata","Herança automática de fontes","Importação de arquivos"],a:0,exp:"CSS aplica regras em cascata: estilos mais específicos sobrepõem os mais gerais.",diff:"medium"},
    {q:"Qual unidade CSS é relativa ao tamanho da fonte do elemento pai?",opts:["em","px","rem","vh"],a:0,exp:"'em' é relativa ao tamanho da fonte do elemento pai. 'rem' é relativa ao root.",diff:"medium"},
    {q:"O que faz 'position: sticky'?",opts:["O elemento fica fixo quando atinge determinado ponto do scroll","O elemento fica sempre no topo","Remove o elemento do fluxo","O elemento segue o cursor"],a:0,exp:"'sticky' combina 'relative' e 'fixed': o elemento rola até atingir um limite e fica fixo.",diff:"hard"},
    {q:"Qual pseudo-classe seleciona o primeiro filho de um pai?",opts:[":first-child","::first",":child(1)","first()"],a:0,exp:":first-child seleciona o elemento quando é o primeiro filho de seu pai.",diff:"medium"},
    {q:"O que é o modelo de caixa (Box Model) no CSS?",opts:["content + padding + border + margin","width + height","display + position","font + color"],a:0,exp:"Todo elemento HTML é uma caixa com: conteúdo, padding, borda e margem.",diff:"easy"},
    {q:"Qual valor de 'display' transforma um elemento em grade?",opts:["grid","flex","block","inline-grid"],a:0,exp:"'display: grid' ativa o CSS Grid Layout para organização em linhas e colunas.",diff:"easy"},
  ],
  js: [
    {q:"O que retorna 'typeof null' em JavaScript?",opts:['"object"','"null"','"undefined"','"boolean"'],a:0,exp:"É um bug histórico do JS — typeof null retorna 'object' desde a versão original.",diff:"hard",code:'console.log(typeof null);'},
    {q:"Qual método remove o último elemento de um array?",opts:["pop()","shift()","splice()","delete()"],a:0,exp:"pop() remove e retorna o último elemento do array.",diff:"easy"},
    {q:"O que é 'hoisting' em JavaScript?",opts:["Declarações são movidas ao topo do escopo","Variáveis são apagadas","Funções são clonadas","O código é minificado"],a:0,exp:"Hoisting: declarações de var e funções são 'içadas' ao topo do escopo durante a compilação.",diff:"hard"},
    {q:"Qual é a diferença entre '==' e '===' em JavaScript?",opts:["=== compara valor e tipo; == apenas valor com coerção","=== é mais lento","Não há diferença","=== só funciona com strings"],a:0,exp:"=== (strict equality) não faz coerção de tipos. Use sempre === para evitar bugs.",diff:"medium"},
    {q:"O que faz o método Array.map()?",opts:["Retorna um novo array transformado","Filtra elementos","Reduz a um valor","Ordena o array"],a:0,exp:"map() itera o array e retorna um novo array com cada elemento transformado pelo callback.",diff:"easy"},
    {q:"O que é uma Promise em JavaScript?",opts:["Objeto que representa uma operação assíncrona","Função síncrona","Variável global","Tipo de loop"],a:0,exp:"Promise representa o eventual resultado (ou falha) de uma operação assíncrona.",diff:"medium"},
    {q:"Qual keyword declara uma variável de escopo de bloco?",opts:["let","var","scope","block"],a:0,exp:"'let' tem escopo de bloco. 'var' tem escopo de função. Use let/const modernamente.",diff:"easy"},
    {q:"O que faz o operador spread (...) neste código?",opts:["Copia os elementos do array","Deleta elementos","Inverte o array","Conta os elementos"],a:0,exp:"O spread operator (...) expande os elementos de um iterável.",diff:"medium",code:'const a=[1,2,3];\nconst b=[...a,4,5];'},
  ],
  git: [
    {q:"Qual comando cria um novo repositório Git?",opts:["git init","git create","git new","git start"],a:0,exp:"'git init' inicializa um repositório Git no diretório atual.",diff:"easy"},
    {q:"O que faz 'git stash'?",opts:["Salva mudanças temporariamente sem commit","Apaga o repositório","Envia para o GitHub","Cria um branch"],a:0,exp:"git stash salva mudanças não commitadas temporariamente para você trocar de branch.",diff:"medium"},
    {q:"Qual comando mostra o histórico de commits?",opts:["git log","git history","git show","git commits"],a:0,exp:"git log exibe o histórico de commits com hash, autor, data e mensagem.",diff:"easy"},
    {q:"O que é um 'merge conflict'?",opts:["Conflito quando dois branches editaram a mesma linha","Erro de sintaxe","Branch deletado","Commit duplicado"],a:0,exp:"Merge conflict ocorre quando dois branches alteram a mesma parte de um arquivo e o Git não consegue resolver automaticamente.",diff:"medium"},
    {q:"Qual comando desfaz o último commit mantendo as alterações?",opts:["git reset --soft HEAD~1","git revert HEAD","git undo","git rollback"],a:0,exp:"git reset --soft HEAD~1 desfaz o commit mas mantém as mudanças em staging.",diff:"hard"},
    {q:"O que é um 'pull request'?",opts:["Pedido para mesclar um branch no código principal","Download do repositório","Criar um novo branch","Deletar commits"],a:0,exp:"Pull Request (ou Merge Request) é uma solicitação para integrar mudanças de um branch ao branch principal.",diff:"easy"},
    {q:"Qual flag lista branches remotos?",opts:["git branch -r","git remote list","git show branches","git fetch --list"],a:0,exp:"'git branch -r' lista todos os branches remotos do repositório.",diff:"medium"},
    {q:"O que faz 'git cherry-pick <hash>'?",opts:["Aplica um commit específico no branch atual","Apaga um commit","Cria um branch","Faz merge de tudo"],a:0,exp:"cherry-pick aplica as mudanças de um commit específico no branch atual.",diff:"hard"},
  ],
};

const CATEGORIES = [
  {id:'html', name:'HTML5', icon:'🌐', color:'#e44d26'},
  {id:'css',  name:'CSS3',  icon:'🎨', color:'#264de4'},
  {id:'js',   name:'JavaScript', icon:'⚡', color:'#f0db4f'},
  {id:'git',  name:'Git & GitHub', icon:'🔧', color:'#f05033'},
];

let state = {
  cat: null, diff: 'easy', questions: [], idx: 0,
  score: 0, xp: 0, streak: 0, maxStreak: 0,
  correct: 0, timer: null, timeLeft: 20,
};

const RANKING_KEY = 'guidev-quiz-ranking';
const TIME_LIMIT = 20;
const CIRCUMFERENCE = 2 * Math.PI * 24;

function getMaxTime(diff) { return diff==='easy'?20:diff==='medium'?15:10; }

function setDiff(d, btn) {
  state.diff = d;
  document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function renderHome() {
  const g = document.getElementById('cat-grid');
  g.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card" onclick="selectCat('${c.id}',this)" data-cat="${c.id}">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${QUESTIONS[c.id].length} perguntas</div>
    </div>`).join('');
}

function selectCat(id, el) {
  state.cat = id;
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  const btn = document.getElementById('start-btn');
  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-play"></i> Iniciar Quiz — ' + CATEGORIES.find(c=>c.id===id).name;
}

function shuffle(arr) { return [...arr].sort(() => Math.random() - .5); }

function startQuiz() {
  if (!state.cat) return;
  const pool = QUESTIONS[state.cat].filter(q => q.diff === state.diff);
  const all  = pool.length >= 8 ? shuffle(pool).slice(0,8) : shuffle(QUESTIONS[state.cat]).slice(0,8);
  state.questions = all;
  state.idx = 0; state.score = 0; state.xp = 0;
  state.streak = 0; state.maxStreak = 0; state.correct = 0;
  show('screen-quiz');
  renderQuestion();
}

function show(id) {
  ['screen-home','screen-quiz','screen-result'].forEach(s => {
    document.getElementById(s).style.display = s===id ? 'block' : 'none';
  });
}

function renderQuestion() {
  const q = state.questions[state.idx];
  const total = state.questions.length;
  const maxTime = getMaxTime(state.diff);

  document.getElementById('badge-cat').textContent = CATEGORIES.find(c=>c.id===state.cat).name;
  document.getElementById('q-progress').textContent = `Pergunta ${state.idx+1} de ${total}`;
  document.getElementById('score-label').textContent = state.score + ' pts';
  document.getElementById('q-bar').style.width = ((state.idx/total)*100) + '%';
  document.getElementById('q-cat-label').textContent = q.diff.toUpperCase();
  document.getElementById('q-text').textContent = q.q;
  const codeEl = document.getElementById('q-code');
  if (q.code) { codeEl.style.display='block'; codeEl.textContent=q.code; }
  else codeEl.style.display='none';

  const letters = ['A','B','C','D'];
  document.getElementById('options').innerHTML = q.opts.map((o,i) => `
    <button class="option-btn" onclick="answer(${i},this)">
      <span class="opt-letter">${letters[i]}</span>${o}
    </button>`).join('');

  document.getElementById('feedback').classList.remove('show','ok','err');
  document.getElementById('feedback').innerHTML='';
  document.getElementById('next-btn').classList.remove('show');
  document.getElementById('streak-label').textContent = state.streak > 1 ? '🔥 Sequência: '+state.streak : '';
  updateXP();
  startTimer(maxTime);
}

function startTimer(max) {
  clearInterval(state.timer);
  state.timeLeft = max;
  const circle = document.getElementById('timer-circle');
  circle.style.stroke = 'var(--blue)';
  circle.style.strokeDasharray = CIRCUMFERENCE;
  updateTimerUI(max, max);
  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerUI(state.timeLeft, max);
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      timeUp();
    }
  }, 1000);
}

function updateTimerUI(t, max) {
  const pct = t / max;
  const offset = CIRCUMFERENCE * (1 - pct);
  const circle = document.getElementById('timer-circle');
  circle.style.strokeDashoffset = offset;
  circle.style.stroke = pct > .5 ? 'var(--blue)' : pct > .25 ? 'var(--yellow)' : 'var(--red)';
  document.getElementById('timer-text').textContent = t;
}

function timeUp() {
  const q = state.questions[state.idx];
  document.querySelectorAll('.option-btn').forEach((b,i) => {
    b.disabled = true;
    if (i === q.a) b.classList.add('correct');
  });
  state.streak = 0;
  showFeedback(false, '⏰ Tempo esgotado! ' + q.exp);
  document.getElementById('next-btn').classList.add('show');
}

function answer(idx, btn) {
  clearInterval(state.timer);
  const q = state.questions[state.idx];
  const correct = idx === q.a;
  const timeBonus = Math.floor(state.timeLeft * 2);
  const diffBonus = state.diff==='easy'?10:state.diff==='medium'?20:30;

  document.querySelectorAll('.option-btn').forEach((b,i) => {
    b.disabled = true;
    if (i === q.a) b.classList.add('correct');
  });

  if (correct) {
    btn.classList.add('correct');
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    state.correct++;
    const pts = diffBonus + timeBonus + (state.streak > 1 ? state.streak * 5 : 0);
    state.score += pts;
    state.xp += pts;
    showFeedback(true, `✅ Correto! +${pts} pts ${state.streak>1?'🔥 x'+state.streak+' combo':''}<br><small>${q.exp}</small>`);
  } else {
    btn.classList.add('wrong');
    state.streak = 0;
    showFeedback(false, '❌ Errado! ' + q.exp);
  }

  document.getElementById('streak-label').textContent = state.streak > 1 ? '🔥 Sequência: '+state.streak : '';
  document.getElementById('score-label').textContent = state.score + ' pts';
  updateXP();
  document.getElementById('next-btn').classList.add('show');
}

function showFeedback(ok, msg) {
  const el = document.getElementById('feedback');
  el.className = 'feedback show ' + (ok?'ok':'err');
  el.innerHTML = msg;
}

function updateXP() {
  const xpCap = 500;
  const pct = Math.min(100, (state.xp / xpCap) * 100);
  document.getElementById('xp-fill').style.width = pct + '%';
  document.getElementById('xp-label').textContent = state.xp + ' / ' + xpCap;
}

function nextQuestion() {
  state.idx++;
  if (state.idx >= state.questions.length) { endQuiz(); return; }
  renderQuestion();
}

function endQuiz() {
  clearInterval(state.timer);
  const total = state.questions.length;
  const pct   = Math.round((state.correct / total) * 100);
  const trophy = pct===100?'🏆':pct>=80?'🥇':pct>=60?'🥈':pct>=40?'🥉':'💪';
  const title  = pct===100?'Perfeito!':pct>=80?'Incrível!':pct>=60?'Muito bom!':pct>=40?'Bom trabalho!':'Continue praticando!';

  document.getElementById('result-trophy').textContent = trophy;
  document.getElementById('result-title').textContent  = title;
  document.getElementById('result-sub').textContent    = `${state.correct} de ${total} corretas • ${pct}% de aproveitamento`;
  document.getElementById('rs-score').textContent  = state.score;
  document.getElementById('rs-acc').textContent    = pct + '%';
  document.getElementById('rs-streak').textContent = state.maxStreak;
  document.getElementById('rs-xp').textContent     = state.xp;
  saveRanking();
  renderRanking();
  show('screen-result');
}

function saveRanking() {
  const list = JSON.parse(localStorage.getItem(RANKING_KEY) || '[]');
  const cat  = CATEGORIES.find(c=>c.id===state.cat);
  list.push({ name: cat.name + ' — ' + state.diff, score: state.score, date: new Date().toLocaleDateString('pt-BR') });
  list.sort((a,b) => b.score - a.score);
  localStorage.setItem(RANKING_KEY, JSON.stringify(list.slice(0, 10)));
}

function renderRanking() {
  const list = JSON.parse(localStorage.getItem(RANKING_KEY) || '[]');
  const medals = ['gold','silver','bronze'];
  document.getElementById('rank-list').innerHTML = list.slice(0,5).map((r,i) => `
    <div class="rank-item">
      <span class="rank-pos ${medals[i]||''}">${i===0?'🥇':i===1?'🥈':i===2?'🥉':'#'+(i+1)}</span>
      <span class="rank-name">${r.name}</span>
      <span class="rank-score">${r.score} pts</span>
    </div>`).join('') || '<p style="color:var(--muted);font-size:.85rem">Nenhuma partida ainda.</p>';
}

function goHome() { show('screen-home'); state.cat=null; document.querySelectorAll('.cat-card').forEach(c=>c.classList.remove('selected')); document.getElementById('start-btn').disabled=true; document.getElementById('start-btn').innerHTML='<i class="fas fa-play"></i> Selecione uma categoria para começar'; }

renderHome();
show('screen-home');
