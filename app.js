/* ---------- Telegram WebApp (безопасно без SDK) ---------- */
const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { try { tg.ready(); tg.expand(); tg.setHeaderColor('#070D1C'); tg.setBackgroundColor('#070D1C'); } catch (e) {} }

const API_URL = 'https://nexora-bot-yuf7.onrender.com';
const BOT_USER = 'NexoraFarmBot';
const CHANNEL_URL = 'https://t.me/nexorafarm_news';

/* ---------- Утилиты ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function notify(t){ if (tg && tg.showAlert) { try { tg.showAlert(t); return; } catch (e) {} } alert(t); }
function openLink(url){
  if (tg && tg.openTelegramLink && url.indexOf('https://t.me/') === 0) { try { tg.openTelegramLink(url); return; } catch (e) {} }
  window.open(url, '_blank');
}
const ERR = {
  not_subscribed: 'Вы ещё не подписаны на канал. Подпишитесь и нажмите «Проверить» снова.',
  no_invites: 'Пока никто не перешёл по вашей ссылке. Пригласите друга (вкладка Network).',
  check_failed: 'Не удалось проверить подписку. Попробуйте позже.',
  not_ready: 'Майнинг ещё не завершён.',
  already: 'Это уже выполнено.'
};
const errText = m => ERR[m] || 'Что-то пошло не так. Попробуйте ещё раз через минуту.';
const refLink = () => 'https://t.me/' + BOT_USER + '?start=ref_' + (state.user ? state.user.id : '');

/* ---------- API-слой: настоящий сервер ---------- */
async function call(path, body){
  const r = await fetch(API_URL + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.assign({ initData: tg ? tg.initData : '' }, body || {}))
  });
  let data = {};
  try { data = await r.json(); } catch (e) {}
  if (!r.ok) throw new Error(data.error || ('api ' + r.status));
  return data;
}
function applyServer(s, minusAmount){
  const u = state.user || {};
  u.name = s.name; u.id = s.id; u.balance = s.balance; u.earned = s.earned; u.streak = s.streak;
  u.boost = s.boost; u.invited = s.invited; u.l1 = s.l1; u.l2 = s.l2; u.refReward = s.refReward; u.joined = s.joined;
  if (minusAmount) { u.balance -= minusAmount; u.earned -= minusAmount; } /* анимация reward() сама добавит сумму */
  state.user = u;
  state.mining.status = s.mining.status;
  state.mining.endsAt = s.mining.endsAt;
  state.lucky = s.lucky;
  state.missions.forEach(m => { if (s.missionsDone.indexOf(m.id) > -1) m.s = 'done'; });
}
const api = {
  async me(){ const s = await call('/api/me'); applyServer(s); return state.user; },
  async startMining(){ const s = await call('/api/mining/start'); applyServer(s); return { endsAt: s.mining.endsAt }; },
  async claimMining(){ const s = await call('/api/mining/claim'); applyServer(s, s.amount); return { amount: s.amount }; },
  async claimLucky(){ const s = await call('/api/lucky'); applyServer(s, s.amount); return { amount: s.amount }; },
  async completeMission(id){ const s = await call('/api/mission', { id: id }); applyServer(s, s.amount); return { ok:true }; },
  async top(){ const s = await call('/api/top'); state.top = s.top; state.rank = s.rank; state.topLoaded = true; return s; }
};

/* ---------- Данные ---------- */
const LEVELS = [['Starter',0],['Explorer',500],['Advanced',2000],['Expert',5000],['Master',12000]];
const state = { tab:'home', user:null, mining:{status:'idle',endsAt:0,total:864e5}, lucky:false, lastTick:0,
  top:[], rank:0, topLoaded:false,
  missions:[
    {id:1,ic:'send',t:'Подписаться на канал',d:'Новости и обновления NEXORA',r:30,s:'new',link:CHANNEL_URL},
    {id:2,ic:'network',t:'Пригласить друга',d:'Друг должен запустить бота по вашей ссылке',r:20,s:'new'}]
};
const I = {
  home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  missions:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
  network:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5l-6 5.5M12 11.5l6 5.5"/>',
  ranking:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>', globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>'
};
const svg = k => `<svg viewBox="0 0 24 24">${I[k]}</svg>`;
const fmt = n => Number(n || 0).toLocaleString('ru-RU',{minimumFractionDigits:1,maximumFractionDigits:1});
const fmt0 = n => Math.round(Number(n || 0)).toLocaleString('ru-RU');
const boostOf = u => u.boost || {pct:0,reward:48,from:0,nextAt:null,nextPct:null};
const $ = s => document.querySelector(s);

/* ---------- Звёзды ---------- */
(function(){const c=$('#stars'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
for(let i=0;i<70;i++){x.fillStyle=`rgba(${i%5?'255,255,255':'245,199,106'},${Math.random()*.7+.1})`;x.beginPath();x.arc(Math.random()*c.width,Math.random()*c.height,Math.random()*1.3+.2,0,7);x.fill();}})();

/* ---------- Компоненты ---------- */
const Core = () => `<svg class="core" viewBox="0 0 200 200"><defs>
<radialGradient id="g1"><stop offset="0" stop-color="#55C8FF" stop-opacity=".55"/><stop offset="1" stop-color="#55C8FF" stop-opacity="0"/></radialGradient>
<linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE4A3"/><stop offset="1" stop-color="#E0A23A"/></linearGradient></defs>
<circle class="halo" cx="100" cy="100" r="96" fill="url(#g1)"/>
<g class="ring"><ellipse cx="100" cy="100" rx="84" ry="30" fill="none" stroke="#55C8FF" stroke-opacity=".5" stroke-dasharray="4 8"/><circle cx="184" cy="100" r="4" fill="#55C8FF"/></g>
<g class="coin"><circle cx="100" cy="100" r="52" fill="url(#g2)"/><circle cx="100" cy="100" r="43" fill="none" stroke="#9a6a14" stroke-opacity=".5" stroke-width="2"/>
<path d="M82 124V76l36 48V76" fill="none" stroke="#7a520e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;

function levelOf(e){let i=0;LEVELS.forEach((l,k)=>{if(e>=l[1])i=k});const nx=LEVELS[i+1];return {name:LEVELS[i][0],pct:nx?Math.round((e-LEVELS[i][1])/(nx[1]-LEVELS[i][1])*100):100,next:nx?Math.ceil(nx[1]-e):0,nn:nx?nx[0]:null}}
const Avatar = n => `<div class="av">${esc(Array.from(String(n || '?'))[0] || '?')}</div>`;

const Views = {
 home(u){const L=levelOf(u.earned),m=state.mining;
  return `<div class="top"><div class="logo"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z" fill="none" stroke="#F5C76A" stroke-width="1.6"/><path d="M9 16V8l6 8V8" fill="none" stroke="#FFE4A3" stroke-width="1.8" stroke-linecap="round"/></svg>NEXORA</div><div class="hello">Привет,<b>${esc(u.name)}</b></div></div>
  <div class="card bal"><small>Ваш баланс</small><div class="num" id="bal">${fmt(u.balance)}</div><small>NEX · внутренние баллы приложения</small>${Core()}</div>
  <div class="card"><div class="h"><h2>Energy Mining</h2><span class="tag ${m.status==='run'?'on':m.status==='ready'?'ok':''}">${{idle:'Остановлено',run:'Добыча идёт',ready:'Готово к сбору'}[m.status]}</span></div>
   <div class="timer" id="tm">24:00:00</div><div class="bar"><i id="pb"></i></div>
   <button class="btn" id="mb"></button></div>
  ${(()=>{const b=boostOf(u);const span=b.nextAt!=null?(b.nextAt-b.from):1;const pr=b.nextAt!=null?Math.max(0,Math.min(100,Math.round((u.balance-b.from)/span*100))):100;
   return `<div class="card"><div class="h"><h2>Бонус к майнингу</h2><span class="tag ok">+${b.pct}%</span></div>
   <div class="muted">${b.nextAt!=null?`Награда за цикл: ${fmt(b.reward)} NEX. Накопите ${fmt0(b.nextAt)} NEX на балансе, и бонус вырастет до +${b.nextPct}% (осталось ${fmt0(Math.max(0,b.nextAt-u.balance))} NEX)`:`Награда за цикл: ${fmt(b.reward)} NEX. Достигнут максимальный бонус`}</div>
   <div class="bar" style="margin:10px 0 0"><i style="width:${pr}%"></i></div></div>`})()}
  <div class="card"><div class="h"><h2>Lucky Reward</h2><span class="tag ok">Серия: ${u.streak} дн.</span></div>
   <div class="m"><div class="ico">${svg('bolt')}</div><div class="t"><b>Ежедневная награда</b><span class="muted">${state.lucky?'Возвращайтесь завтра':'Случайная награда от 5 до 50 NEX'}</span></div><button class="btn sm" id="lk" ${state.lucky?'disabled':''}>Забрать</button></div></div>
  <div class="card"><div class="h"><h2>Уровень ${L.name}</h2><span class="muted">${L.nn?'до '+L.nn+': '+L.next+' NEX':'Максимум'}</span></div><div class="bar" style="margin:0"><i style="width:${L.pct}%"></i></div></div>
  <div class="row"><div class="card stat"><b>${fmt(u.earned)}</b><span>Всего заработано</span></div><div class="card stat"><b>${fmt0(boostOf(u).reward)}</b><span>За цикл</span></div><div class="card stat"><b>${fmt(u.refReward)}</b><span>От сети</span></div></div>`},
 missions(){
  const btn = m => m.s==='done' ? 'Готово' : (m.link && !m.opened ? 'Открыть' : (m.link ? 'Проверить' : 'Проверить'));
  const row=m=>`<div class="card m"><div class="ico">${svg(m.ic)}</div><div class="t"><b>${m.t}</b><span class="muted">${m.d}</span><div style="margin-top:6px"><span class="rw">+${m.r} NEX</span> <span class="tag ${m.s==='done'?'ok':''}">${{new:'Новое',check:'Проверка…',done:'Выполнено'}[m.s]}</span></div></div>
  <button class="btn sm" data-m="${m.id}" ${m.s!=='new'?'disabled':''}>${btn(m)}</button></div>`;
  return `<div class="top"><h1 style="font-size:20px">Задания</h1></div>${state.missions.map(row).join('')}<div class="note">Новые задания появятся скоро. Награда начисляется один раз, проверка выполняется сервером.</div>`},
 network(u){return `<div class="top"><h1 style="font-size:20px">Network</h1></div>
  <div class="card"><b>Приглашайте друзей — это бонус, а не условие</b><div class="muted">Вы зарабатываете и самостоятельно. Бонус начисляется с наград ваших друзей и их друзей, а не за регистрацию.</div>
  <div class="link"><span id="ref">t.me/${BOT_USER}?start=ref_${u.id}</span><button class="btn sm" id="cp">Copy Link</button></div>
  <button class="btn" id="sh" style="margin-top:10px">Поделиться ссылкой</button></div>
  <div class="row"><div class="card stat"><b>${u.invited}</b><span>Приглашено</span></div><div class="card stat"><b>${fmt(u.refReward)}</b><span>Награды, NEX</span></div></div>
  <div class="card"><div class="h"><h2>Уровни сети</h2></div>
  <div class="m" style="margin-bottom:12px"><div class="ico num" style="font-size:14px;color:var(--gold)">10%</div><div class="t"><b>Первый уровень</b><span class="muted">${u.l1} пользователей</span></div></div>
  <div class="m"><div class="ico num" style="font-size:14px;color:var(--gold)">3%</div><div class="t"><b>Второй уровень</b><span class="muted">${u.l2} пользователей</span></div></div></div>
  <div class="card"><div class="h"><h2>Кошелёк и токен</h2><span class="tag">Скоро</span></div>
  <div class="muted">Сейчас NEX — внутренние баллы приложения. Подключение кошелька и бонус к майнингу за хранение токена появятся только после запуска самого токена. Сроков пока нет, как только они будут известны, объявим в канале.</div>
  <button class="btn" style="margin-top:10px" disabled>Подключить кошелёк</button>
  <div style="margin-top:10px"><a id="nl" style="color:var(--cyan)">Следить за новостями в канале</a></div></div>`},
 ranking(u){
  const t=state.top.slice();
  while(t.length<3) t.push({name:'—',earned:0,me:false,empty:true});
  const p=i=>`<div class="p${i+1}">${Avatar(t[i].name)}<b>${esc(t[i].name)}</b><small>${t[i].empty?'':fmt(t[i].earned)}</small></div>`;
  const rest=t.slice(3).filter(r=>!r.empty);
  return `<div class="top"><h1 style="font-size:20px">Рейтинг</h1></div>
  ${state.topLoaded?'':'<div class="note">Загрузка…</div>'}
  <div class="pod">${p(1)}${p(0)}${p(2)}</div>
  ${rest.length?`<div class="card">${rest.map((r,i)=>`<div class="rk ${r.me?'me':''}"><span class="n">${i+4}</span>${Avatar(r.name)}<b style="flex:1">${esc(r.name)}</b><span class="rw">${fmt(r.earned)} NEX</span></div>`).join('')}</div>`:''}
  <div class="card me-bar m"><span class="n num" style="color:var(--gold)">${state.rank||'—'}</span>${Avatar(u.name)}<b style="flex:1">Вы</b><span class="rw">${fmt(u.earned)} NEX</span></div>`},
 profile(u){const L=levelOf(u.earned);
  return `<div class="top"><h1 style="font-size:20px">Профиль</h1></div>
  <div class="card" style="text-align:center">${Avatar(u.name).replace('class="av"','class="av" style="width:72px;height:72px;font-size:28px"')}<h2 style="font-size:18px">${esc(u.name)}</h2><div class="muted">Telegram ID: ${u.id}</div><div class="muted">В NEXORA с ${u.joined}</div></div>
  <div class="card"><div class="h"><h2>${L.name}</h2><span class="muted">${L.nn?'до '+L.nn+': '+L.next+' NEX':''}</span></div><div class="bar"><i style="width:${L.pct}%"></i></div>
  <div class="muted">${LEVELS.map(l=>l[0]).join(' → ')}</div></div>
  <div class="row"><div class="card stat"><b>${fmt(u.earned)}</b><span>Заработано</span></div><div class="card stat"><b>${u.invited}</b><span>Приглашено</span></div><div class="card stat"><b>${u.streak}</b><span>Дней подряд</span></div></div>`}
};

/* ---------- Анимации наград ---------- */
function reward(amount){
  for(let i=0;i<22;i++){const s=document.createElement('i');s.className='spark';const a=Math.random()*6.28,d=80+Math.random()*120;
   s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',Math.sin(a)*d+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),1000);}
  const p=document.createElement('div');p.className='pop';p.innerHTML=`<div class="box"><div class="muted">Награда получена</div><div class="num">+${amount} NEX</div></div>`;
  p.onclick=()=>p.remove();document.body.appendChild(p);setTimeout(()=>p.remove(),1800);
  if(tg&&tg.HapticFeedback)try{tg.HapticFeedback.notificationOccurred('success')}catch(e){}
  addBalance(amount);
}
function addBalance(a){const u=state.user,from=u.balance;u.balance+=a;u.earned+=a;const t0=performance.now();
  (function f(t){const k=Math.min((t-t0)/900,1),el=$('#bal');if(el)el.textContent=fmt(from+(u.balance-from)*k);if(k<1)requestAnimationFrame(f)})(t0);}

/* ---------- Рендер и события ---------- */
function resync(){ api.me().then(()=>render()).catch(()=>{}); }
function render(){
  $('#app').innerHTML=Views[state.tab](state.user);
  $('#nav').innerHTML=['home','missions','network','ranking','profile'].map(k=>`<button data-t="${k}" class="${state.tab===k?'on':''}">${svg(k)}${{home:'Home',missions:'Missions',network:'Network',ranking:'Ranking',profile:'Profile'}[k]}</button>`).join('');
  $('#nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    state.tab=b.dataset.t;render();scrollTo(0,0);
    if(state.tab==='ranking') api.top().then(()=>{ if(state.tab==='ranking') render(); }).catch(()=>{});
  });
  if(state.tab==='home')bindHome();
  if(state.tab==='missions')document.querySelectorAll('[data-m]').forEach(b=>b.onclick=async()=>{
    const m=state.missions.find(x=>x.id==b.dataset.m);
    if(m.link&&!m.opened){ openLink(m.link); m.opened=true; render(); return; }
    m.s='check';render();
    try{ await api.completeMission(m.id); render(); reward(m.r); }
    catch(e){
      m.s='new';render();
      if(e.message==='already') resync(); else notify(errText(e.message));
    }
  });
  if(state.tab==='network'){
    $('#nl').onclick=()=>openLink(CHANNEL_URL);
    $('#cp').onclick=e=>{try{navigator.clipboard.writeText(refLink())}catch(x){}e.target.textContent='Скопировано'};
    $('#sh').onclick=()=>{
      const url='https://t.me/share/url?url='+encodeURIComponent(refLink())+'&text='+encodeURIComponent('Фарми NEX в NEXORA 🚀');
      openLink(url);
    };
  }
}
function bindHome(){
  const m=state.mining,mb=$('#mb');
  mb.textContent={idle:'Start Mining',run:'Добыча идёт…',ready:'Claim '+fmt0(boostOf(state.user).reward)+' NEX'}[m.status];mb.disabled=m.status==='run';
  mb.onclick=async()=>{try{if(m.status==='idle'){await api.startMining();render()}
    else if(m.status==='ready'){const r=await api.claimMining();render();reward(r.amount)}}catch(e){resync()}};
  $('#lk').onclick=async()=>{try{const r=await api.claimLucky();render();reward(r.amount)}catch(e){resync()}};
  tick();
}
function tick(){
  const m=state.mining,tm=$('#tm'),pb=$('#pb');if(!tm)return;
  let left=m.status==='run'?Math.max(m.endsAt-Date.now(),0):m.status==='ready'?0:m.total;
  if(m.status==='run'&&left===0){m.status='ready';render();return}
  const s=Math.ceil(left/1000),p=n=>String(n).padStart(2,'0');
  tm.textContent=`${p(s/3600|0)}:${p(s%3600/60|0)}:${p(s%60)}`;
  pb.style.width=(m.status==='idle'?0:(1-left/m.total)*100)+'%';
}
setInterval(tick,1000);

api.me().then(()=>render()).catch(()=>{
  $('#app').innerHTML='<div class="card" style="margin:40px 16px;text-align:center"><b>Не удалось загрузить данные</b><div class="muted">Откройте приложение через бота в Telegram или подождите минуту и обновите.</div></div>';
});
