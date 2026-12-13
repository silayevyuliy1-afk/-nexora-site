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
  few_invites: 'Пока приглашено меньше друзей, чем нужно. Поделитесь ссылкой во вкладке Network.',
  low_streak: 'Серия дней пока короче нужной. Забирайте Lucky Reward каждый день.',
  low_earned: 'Пока заработано меньше нужного. Продолжайте майнить и выполнять задания.',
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
  async levels(){ const s = await call('/api/levels'); state.levels = s.levels; return s; },
  async top(){ const s = await call('/api/top'); state.top = s.top; state.rank = s.rank; state.topLoaded = true; return s; }
};

/* ---------- Данные ---------- */
const LEVELS = [['Starter',0],['Explorer',500],['Advanced',2000],['Expert',5000],['Master',12000]];
const state = { tab:'home', user:null, mining:{status:'idle',endsAt:0,total:864e5}, lucky:false, lastTick:0,
  top:[], rank:0, topLoaded:false, levels:null, lvPage:null,
  missions:[
    {id:1,ic:'send',t:'Подписаться на канал',d:'Новости и обновления NEXORA',r:30,s:'new',link:CHANNEL_URL,group:'Основные'},
    {id:2,ic:'network',t:'Пригласить друга',d:'Друг запустил бота по вашей ссылке',r:20,s:'new',kind:'invites',param:1,group:'Друзья'},
    {id:3,ic:'network',t:'Пригласить 3 друзей',d:'Растите свою сеть',r:60,s:'new',kind:'invites',param:3,group:'Друзья'},
    {id:4,ic:'network',t:'Пригласить 10 друзей',d:'Большая команда',r:200,s:'new',kind:'invites',param:10,group:'Друзья'},
    {id:5,ic:'cal',t:'Серия 3 дня',d:'Забирайте Lucky Reward 3 дня подряд',r:25,s:'new',kind:'streak',param:3,group:'Активность'},
    {id:6,ic:'cal',t:'Серия 7 дней',d:'Неделя без пропусков',r:60,s:'new',kind:'streak',param:7,group:'Активность'},
    {id:7,ic:'bolt',t:'Заработать 100 NEX',d:'Майнинг и задания',r:10,s:'new',kind:'earned',param:100,group:'Заработок'},
    {id:8,ic:'bolt',t:'Заработать 1 000 NEX',d:'Для настоящих майнеров',r:50,s:'new',kind:'earned',param:1000,group:'Заработок'}]
};
const I = {
  home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  missions:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
  network:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5l-6 5.5M12 11.5l6 5.5"/>',
  ranking:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3"/><path d="M21 9h-5a2 2 0 0 0 0 4h5z"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>', globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>'
};
const svg = k => `<svg viewBox="0 0 24 24">${I[k]}</svg>`;
const fmt = n => Number(n || 0).toLocaleString('ru-RU',{minimumFractionDigits:1,maximumFractionDigits:1});
const fmt0 = n => Math.round(Number(n || 0)).toLocaleString('ru-RU');
const boostOf = u => u.boost || {level:1,levels:1000,pct:0,reward:48,from:0,nextAt:100,nextReward:48.1};
const ZONES = ['Спутник','Астероид','Комета','Планета','Звезда','Пульсар','Туманность','Галактика','Сверхновая','Квазар'];
const zoneOf = n => ZONES[Math.min(ZONES.length-1,Math.floor((n-1)/100))];
const zoneIdx = n => Math.min(ZONES.length-1,Math.floor((n-1)/100));
const ZCOL=['#9AA7C2','#C98B5A','#55C8FF','#4FD6A5','#F5C76A','#7FD9FF','#FF7BC0','#9B7BFF','#FF8A4C','#C58CFF'];
function starPts(cx,cy,r1,r2,n){const p=[];for(let i=0;i<n*2;i++){const r=i%2?r2:r1,an=Math.PI*i/n-Math.PI/2;p.push((cx+r*Math.cos(an)).toFixed(1)+','+(cy+r*Math.sin(an)).toFixed(1));}return p.join(' ');}
function zoneIcon(z,s){
  z=Math.max(0,Math.min(9,z));const id='zg'+z;
  const D=[
  `<defs><radialGradient id="${id}" cx="35%" cy="30%"><stop offset="0" stop-color="#F4F6FA"/><stop offset="1" stop-color="#8E98AE"/></radialGradient></defs><circle cx="32" cy="32" r="24" fill="url(#${id})"/><circle cx="24" cy="26" r="5" fill="#6F7A92" opacity=".5"/><circle cx="41" cy="38" r="6.5" fill="#6F7A92" opacity=".45"/><circle cx="30" cy="43" r="3" fill="#6F7A92" opacity=".5"/><circle cx="42" cy="22" r="3" fill="#6F7A92" opacity=".4"/>`,
  `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E0B088"/><stop offset="1" stop-color="#7A4A2A"/></linearGradient></defs><polygon points="12,30 20,15 37,10 51,21 53,38 42,51 25,53 13,43" fill="url(#${id})"/><ellipse cx="28" cy="26" rx="6" ry="4" fill="#5B351C" opacity=".45"/><ellipse cx="41" cy="38" rx="5" ry="3.5" fill="#5B351C" opacity=".4"/><circle cx="24" cy="42" r="3" fill="#5B351C" opacity=".4"/>`,
  `<defs><linearGradient id="${id}" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9ED8FF" stop-opacity=".95"/><stop offset="1" stop-color="#55C8FF" stop-opacity="0"/></linearGradient><radialGradient id="${id}h"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#55C8FF"/></radialGradient></defs><polygon points="6,6 50,33 38,47" fill="url(#${id})"/><polygon points="4,22 40,38 34,46" fill="url(#${id})" opacity=".55"/><circle cx="44" cy="40" r="10" fill="url(#${id}h)"/><circle cx="54" cy="12" r="1.6" fill="#fff"/><circle cx="12" cy="52" r="1.3" fill="#fff"/>`,
  `<defs><radialGradient id="${id}" cx="35%" cy="30%"><stop offset="0" stop-color="#9BE7D0"/><stop offset=".55" stop-color="#2E9BD6"/><stop offset="1" stop-color="#14407A"/></radialGradient><clipPath id="${id}c"><circle cx="32" cy="32" r="21"/></clipPath></defs><circle cx="32" cy="32" r="21" fill="url(#${id})"/><g clip-path="url(#${id}c)"><path d="M14 28 C22 20 30 30 38 24 C44 20 50 24 54 28 L54 34 C46 30 40 36 32 34 C24 32 20 38 12 36 Z" fill="#4FD6A5" opacity=".75"/><path d="M20 46 C28 40 36 50 46 42 L50 50 L20 54 Z" fill="#4FD6A5" opacity=".6"/></g><ellipse cx="32" cy="34" rx="30" ry="8" fill="none" stroke="#F5C76A" stroke-width="2.5" stroke-opacity=".85" transform="rotate(-18 32 32)"/>`,
  `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#FFE4A3"/><stop offset="1" stop-color="#F5C76A" stop-opacity="0"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#${id})"/><polygon points="${starPts(32,32,26,5,4)}" fill="#FFF3C4"/><circle cx="32" cy="32" r="8" fill="#FFFFFF"/>`,
  `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#7FD9FF"/><stop offset="1" stop-color="#7FD9FF" stop-opacity="0"/></radialGradient><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7FD9FF" stop-opacity="0"/><stop offset=".5" stop-color="#E8FAFF"/><stop offset="1" stop-color="#7FD9FF" stop-opacity="0"/></linearGradient></defs><ellipse cx="32" cy="32" rx="30" ry="3.6" fill="url(#${id}b)" transform="rotate(-50 32 32)"/><ellipse cx="32" cy="32" rx="30" ry="3.6" fill="url(#${id}b)" transform="rotate(40 32 32)" opacity=".55"/><circle cx="32" cy="32" r="14" fill="url(#${id})"/><circle cx="32" cy="32" r="5" fill="#FFFFFF"/>`,
  `<defs><radialGradient id="${id}a"><stop offset="0" stop-color="#FF7BC0" stop-opacity=".95"/><stop offset="1" stop-color="#FF7BC0" stop-opacity="0"/></radialGradient><radialGradient id="${id}b"><stop offset="0" stop-color="#9B7BFF" stop-opacity=".95"/><stop offset="1" stop-color="#9B7BFF" stop-opacity="0"/></radialGradient><radialGradient id="${id}c"><stop offset="0" stop-color="#55C8FF" stop-opacity=".9"/><stop offset="1" stop-color="#55C8FF" stop-opacity="0"/></radialGradient></defs><circle cx="26" cy="28" r="22" fill="url(#${id}a)"/><circle cx="40" cy="34" r="22" fill="url(#${id}b)"/><circle cx="30" cy="42" r="18" fill="url(#${id}c)"/><circle cx="46" cy="16" r="1.6" fill="#fff"/><circle cx="14" cy="46" r="1.3" fill="#fff"/><circle cx="52" cy="48" r="1.2" fill="#fff"/>`,
  `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#C9B6FF"/><stop offset="1" stop-color="#9B7BFF" stop-opacity="0"/></radialGradient></defs><g fill="none" stroke="#B7A2FF" stroke-width="4.5" stroke-linecap="round"><path d="M32 32 C30 22 42 13 52 21 C61 29 53 46 38 47" opacity=".9"/><path d="M32 32 C34 42 22 51 12 43 C3 35 11 18 26 17" opacity=".9"/></g><circle cx="32" cy="32" r="12" fill="url(#${id})"/>`,
  `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".3" stop-color="#FFD27A"/><stop offset=".7" stop-color="#FF8A4C"/><stop offset="1" stop-color="#D4325A"/></radialGradient></defs><polygon points="${starPts(32,32,30,15,12)}" fill="url(#${id})"/><circle cx="32" cy="32" r="9" fill="#FFFFFF"/>`,
  `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#E6C8FF"/><stop offset="1" stop-color="#C58CFF" stop-opacity="0"/></radialGradient><linearGradient id="${id}j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C58CFF" stop-opacity="0"/><stop offset=".5" stop-color="#F3E6FF"/><stop offset="1" stop-color="#C58CFF" stop-opacity="0"/></linearGradient></defs><polygon points="32,2 38,32 26,32" fill="url(#${id}j)"/><polygon points="32,62 38,32 26,32" fill="url(#${id}j)"/><ellipse cx="32" cy="32" rx="26" ry="7" fill="none" stroke="#C58CFF" stroke-width="2.5" stroke-opacity=".8"/><circle cx="32" cy="32" r="13" fill="url(#${id})"/><circle cx="32" cy="32" r="4.5" fill="#FFFFFF"/>`
  ];
  return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" style="flex:0 0 auto"><g stroke="none">${D[z]}</g></svg>`;
}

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

function levelOf(u){const b=boostOf(u);const span=b.nextAt!=null?(b.nextAt-b.from):1;
 const pct=b.nextAt!=null?Math.max(0,Math.min(100,Math.round((u.balance-b.from)/span*100))):100;
 return {name:b.level+' · '+zoneOf(b.level),pct:pct,next:b.nextAt!=null?Math.ceil(Math.max(0,b.nextAt-u.balance)):0,nn:b.nextAt!=null?'уровня '+(b.level+1):null}}
const Avatar = n => `<div class="av">${esc(Array.from(String(n || '?'))[0] || '?')}</div>`;

const Views = {
 home(u){const L=levelOf(u),m=state.mining;
  return `<div class="top"><div class="logo"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z" fill="none" stroke="#F5C76A" stroke-width="1.6"/><path d="M9 16V8l6 8V8" fill="none" stroke="#FFE4A3" stroke-width="1.8" stroke-linecap="round"/></svg>NEXORA</div><div class="hello">Привет,<b>${esc(u.name)}</b></div></div>
  <div class="card bal"><small>Ваш баланс</small><div class="num" id="bal">${fmt(u.balance)}</div><small>NEX · внутренние баллы приложения</small>${Core()}</div>
  <div class="card"><div class="h"><h2>Energy Mining</h2><span class="tag ${m.status==='run'?'on':m.status==='ready'?'ok':''}">${{idle:'Остановлено',run:'Добыча идёт',ready:'Готово к сбору'}[m.status]}</span></div>
   <div class="timer" id="tm">24:00:00</div><div class="bar"><i id="pb"></i></div>
   <button class="btn" id="mb"></button></div>
  <div class="card"><div class="h"><h2>Lucky Reward</h2><span class="tag ok">Серия: ${u.streak} дн.</span></div>
   <div class="m"><div class="ico">${svg('bolt')}</div><div class="t"><b>Ежедневная награда</b><span class="muted">${state.lucky?'Возвращайтесь завтра':'Случайная награда от 5 до 50 NEX'}</span></div><button class="btn sm" id="lk" ${state.lucky?'disabled':''}>Забрать</button></div></div>
  <div class="card"><div class="h"><h2 style="display:flex;align-items:center;gap:8px">${zoneIcon(zoneIdx(boostOf(u).level),28)}Уровень ${L.name}</h2><span class="muted">${L.nn?'до '+L.nn+': '+L.next+' NEX':'Максимум'}</span></div><div class="bar" style="margin:0"><i style="width:${L.pct}%"></i></div></div>
  <div class="row"><div class="card stat"><b>${fmt(u.earned)}</b><span>Всего заработано</span></div><div class="card stat"><b>${fmt0(boostOf(u).reward)}</b><span>За цикл</span></div><div class="card stat"><b>${fmt(u.refReward)}</b><span>От сети</span></div></div>`},
 missions(u){
  const cur=m=>m.kind==='invites'?u.invited:m.kind==='streak'?u.streak:m.kind==='earned'?u.earned:0;
  const btn=m=>m.s==='done'?'Готово':(m.link?(m.opened?'Проверить':'Открыть'):(cur(m)>=m.param?'Забрать':'Проверить'));
  const prog=m=>{if(!m.param)return '';const c=Math.min(cur(m),m.param);return `<div class="mprog"><i style="width:${Math.round(c/m.param*100)}%"></i></div><span class="muted" style="font-size:12px">${fmt0(c)} / ${fmt0(m.param)}</span>`};
  const row=m=>`<div class="card m"><div class="ico">${svg(m.ic)}</div><div class="t"><b>${m.t}</b><span class="muted">${m.d}</span><div style="margin-top:6px"><span class="rw">+${m.r} NEX</span> <span class="tag ${m.s==='done'?'ok':''}">${{new:'Новое',check:'Проверка…',done:'Выполнено'}[m.s]}</span></div>${m.s==='done'?'':prog(m)}</div>
  <button class="btn sm" data-m="${m.id}" ${m.s!=='new'?'disabled':''}>${btn(m)}</button></div>`;
  let out='<div class="top"><h1 style="font-size:20px">Задания</h1></div>',g='';
  state.missions.forEach(m=>{ if(m.group!==g){g=m.group;out+=`<div class="h"><h2>${g}</h2></div>`} out+=row(m); });
  return out+'<div class="note">Награда начисляется один раз, условия проверяет сервер. Новые задания появятся скоро.</div>'},
 network(u){return `<div class="top"><h1 style="font-size:20px">Network</h1></div>
  <div class="card"><b>Приглашайте друзей — это бонус, а не условие</b><div class="muted">Когда друг запустит бота по вашей ссылке и сделает первый сбор майнинга, вы получите +25 NEX, а он +10 NEX. Дальше вы получаете 10% с его наград и 3% с наград его друзей.</div>
  <div class="link"><span id="ref">t.me/${BOT_USER}?start=ref_${u.id}</span><button class="btn sm" id="cp">Copy Link</button></div>
  <button class="btn" id="sh" style="margin-top:10px">Поделиться ссылкой</button></div>
  <div class="row"><div class="card stat"><b>${u.invited}</b><span>Приглашено</span></div><div class="card stat"><b>${fmt(u.refReward)}</b><span>Награды, NEX</span></div></div>
  <div class="card"><div class="h"><h2>Уровни сети</h2></div>
  <div class="m" style="margin-bottom:12px"><div class="ico num" style="font-size:14px;color:var(--gold)">10%</div><div class="t"><b>Первый уровень</b><span class="muted">${u.l1} пользователей</span></div></div>
  <div class="m"><div class="ico num" style="font-size:14px;color:var(--gold)">3%</div><div class="t"><b>Второй уровень</b><span class="muted">${u.l2} пользователей</span></div></div></div>`},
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
 wallet(u){
  const b=boostOf(u),L=levelOf(u),total=b.levels||1000,pages=Math.ceil(total/10),lv=state.levels;
  let page=state.lvPage==null?Math.floor((b.level-1)/10):state.lvPage;
  page=Math.max(0,Math.min(pages-1,page));
  let rows='<div class="note">Загрузка уровней…</div>';
  if(lv){rows='';for(let k=0;k<10;k++){const i=page*10+k;if(i>=lv.length)break;const n=i+1,cur=n===b.level,got=n<b.level;
   rows+=`<div class="lv ${cur?'on':got?'ok':''}"><span class="ln">${n}</span><span class="lz">${zoneIcon(zoneIdx(n),28)}</span><span class="lt">от ${fmt0(lv[i][0])} NEX</span><span class="lr">+${fmt(lv[i][1])}</span></div>`;}}
  return `<div class="top"><h1 style="font-size:20px">Wallet</h1></div>
  <div class="card hero" style="--zc:${ZCOL[zoneIdx(b.level)]}"><div class="emblem">${zoneIcon(zoneIdx(b.level),92)}</div><small class="muted">Ваш баланс</small><div class="num" style="font-size:38px">${fmt(u.balance)}</div><small class="muted">NEX · внутренние баллы приложения</small>
   <div class="chips"><span class="chip">Уровень ${b.level} / ${total}</span><span class="chip">${zoneOf(b.level)}</span><span class="chip gold">+${b.pct}% к майнингу</span></div>
   <div class="muted" style="margin-top:12px">Награда за цикл: <b style="color:#FFE4A3">${fmt(b.reward)} NEX</b></div>
   <div class="bar" style="margin:10px 0 6px"><i style="width:${L.pct}%"></i></div>
   <div class="muted" style="font-size:13px">${b.nextAt!=null?`До уровня ${b.level+1}: осталось ${fmt0(Math.max(0,b.nextAt-u.balance))} NEX (награда вырастет до ${fmt(b.nextReward)})`:'Достигнут максимальный уровень'}</div></div>
  <div class="card"><div class="h"><h2>Путь по галактике</h2><span class="muted">${zoneOf(b.level)}</span></div><div class="zones">${ZONES.map((nm,i)=>`<div class="zn ${i===zoneIdx(b.level)?'on':i<zoneIdx(b.level)?'ok':'lock'}" style="--zc:${ZCOL[i]}">${zoneIcon(i,52)}<b>${nm}</b><span>${i*100+1}–${(i+1)*100}</span></div>`).join('')}</div></div>
  <div class="card"><div class="h"><h2>Уровни</h2><span class="muted">${page*10+1}–${Math.min(total,page*10+10)}</span></div>
   <div class="pager"><button data-lv="prev" ${page<=0?'disabled':''}>‹</button><span class="pill">${page+1} / ${pages}</span><button data-lv="next" ${page>=pages-1?'disabled':''}>›</button></div>
   <div class="muted" style="text-align:center;margin-bottom:10px;font-size:13px">Награда за цикл майнинга растёт вместе с уровнем</div>
   ${rows}
   <button class="btn" data-lv="me" style="margin-top:12px">К моему уровню</button></div>
  <div class="card"><div class="h"><h2>Токен в кошельке</h2><span class="tag">Скоро</span></div>
   <div class="muted">После запуска токена NEX к бонусу за баланс добавится бонус за токены на подключённом кошельке. Подключение кошелька и условия появятся вместе с запуском токена, сроки и детали объявим в канале.</div>
   <button class="btn" style="margin-top:10px" disabled>Подключить кошелёк</button>
   <div style="margin-top:10px"><a id="nl" style="color:var(--cyan)">Новости в канале</a></div></div>`},
 profile(u){const L=levelOf(u);
  return `<div class="top"><h1 style="font-size:20px">Профиль</h1></div>
  <div class="card" style="text-align:center">${Avatar(u.name).replace('class="av"','class="av" style="width:72px;height:72px;font-size:28px"')}<h2 style="font-size:18px">${esc(u.name)}</h2><div class="muted">Telegram ID: ${u.id}</div><div class="muted">В NEXORA с ${u.joined}</div></div>
  <div class="card"><div class="h"><h2>Уровень ${L.name}</h2><span class="muted">${L.nn?'до '+L.nn+': '+L.next+' NEX':''}</span></div><div class="bar"><i style="width:${L.pct}%"></i></div>
  <div class="muted">Зона: ${zoneOf(boostOf(u).level)}</div></div>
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

/* ---------- Космическое оформление ---------- */
(function(){const st=document.createElement('style');st.textContent=`
@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes nebula{from{background-position:0% 0%,100% 0%,50% 100%,0 0}to{background-position:25% 18%,75% 25%,45% 85%,0 0}}
@keyframes shoot{0%{transform:translate(0,0) rotate(24deg);opacity:0}4%{opacity:.9}14%{transform:translate(120vw,55vw) rotate(24deg);opacity:0}100%{opacity:0}}
html,body{background:radial-gradient(900px 520px at 85% -8%,rgba(85,200,255,.20),transparent 62%),radial-gradient(760px 520px at -10% 32%,rgba(140,90,255,.17),transparent 62%),radial-gradient(900px 640px at 50% 112%,rgba(245,199,106,.11),transparent 62%),#050a1a !important;background-size:130% 130%,130% 130%,150% 150%,auto !important;animation:nebula 45s ease-in-out infinite alternate}
body::after{content:"";position:fixed;top:9%;left:-14%;width:130px;height:2px;background:linear-gradient(90deg,transparent,#fff);pointer-events:none;opacity:0;animation:shoot 11s linear 3s infinite}
#app.anim>*{animation:rise .45s ease both}
#app.anim>*:nth-child(2){animation-delay:.05s}#app.anim>*:nth-child(3){animation-delay:.1s}#app.anim>*:nth-child(4){animation-delay:.15s}#app.anim>*:nth-child(5){animation-delay:.2s}#app.anim>*:nth-child(n+6){animation-delay:.25s}
.card{background:linear-gradient(160deg,rgba(26,44,92,.80),rgba(11,21,46,.84)) !important;border:1px solid rgba(120,165,255,.18) !important;box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.07)}
.hero{text-align:center}
.top h1,.h h2{background:linear-gradient(90deg,#FFE4A3,#9ED8FF);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.btn{transition:transform .12s ease,filter .2s}.btn:active{transform:scale(.97)}
.btn:not(:disabled){box-shadow:0 8px 24px rgba(245,199,106,.25)}
.bar i{box-shadow:0 0 12px rgba(85,200,255,.55)}
.num{font-variant-numeric:tabular-nums;text-shadow:0 0 26px rgba(245,199,106,.30)}
.mprog{height:6px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:8px}
.mprog i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#55C8FF,#F5C76A);box-shadow:0 0 10px rgba(85,200,255,.5)}
.chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px}
.chip{padding:6px 12px;border-radius:999px;background:rgba(85,200,255,.12);border:1px solid rgba(85,200,255,.32);font-size:12px;font-weight:700}
.chip.gold{background:rgba(245,199,106,.14);border-color:rgba(245,199,106,.55);color:#FFE4A3}
.pager{display:flex;justify-content:center;align-items:center;gap:14px;margin:6px 0 10px}
.pager button{width:48px;height:40px;border-radius:12px;border:0;font-size:20px;font-weight:800;background:linear-gradient(180deg,#FFE4A3,#E0A23A);color:#4a3206;box-shadow:0 6px 16px rgba(245,199,106,.25)}
.pager button:disabled{background:rgba(255,255,255,.12);color:rgba(255,255,255,.35);box-shadow:none}
.pager .pill{padding:9px 20px;border-radius:12px;background:rgba(5,10,26,.65);border:1px solid rgba(85,200,255,.38);font-weight:800}
.lv{display:flex;align-items:center;gap:10px;padding:12px 14px;margin-bottom:8px;border-radius:14px;background:rgba(255,255,255,.03);border:1px solid rgba(120,165,255,.18)}
.lv .ln{width:42px;font-weight:800;color:#9ED8FF}
.lv .lt{flex:1;font-weight:700}
.lv .lr{font-weight:800;color:#F5C76A}
.lv.ok{opacity:.55}
.lv .lz{display:flex}
.emblem{display:flex;justify-content:center;margin:2px 0 8px;filter:drop-shadow(0 0 16px var(--zc,#55C8FF))}
.zones{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;position:relative;scrollbar-width:none}
.zones::-webkit-scrollbar{display:none}
.zn{flex:0 0 92px;text-align:center;padding:10px 6px;border-radius:16px;border:1px solid rgba(120,165,255,.2);background:rgba(255,255,255,.03)}
.zn b{display:block;font-size:12px;margin-top:6px}
.zn span{font-size:11px;opacity:.7}
.zn.on{border-color:var(--zc);box-shadow:0 0 18px var(--zc);background:rgba(255,255,255,.07)}
.zn.lock{filter:grayscale(1);opacity:.45}
.lv.on{background:linear-gradient(90deg,rgba(85,200,255,.24),rgba(245,199,106,.20));border-color:rgba(245,199,106,.75);box-shadow:0 0 20px rgba(245,199,106,.28)}
#nav button{font-size:10.5px;padding-left:2px;padding-right:2px;transition:transform .15s}
#nav button.on svg{filter:drop-shadow(0 0 7px rgba(245,199,106,.75))}
#nav button:active{transform:scale(.93)}
`;document.head.appendChild(st)})();
function animate(){const ap=$('#app');ap.classList.remove('anim');void ap.offsetWidth;ap.classList.add('anim');}

/* ---------- Рендер и события ---------- */
function resync(){ api.me().then(()=>{animate();render()}).catch(()=>{}); }
function render(){
  $('#app').innerHTML=Views[state.tab](state.user);
  $('#nav').innerHTML=['home','missions','network','ranking','wallet','profile'].map(k=>`<button data-t="${k}" class="${state.tab===k?'on':''}">${svg(k)}${{home:'Home',missions:'Missions',network:'Network',ranking:'Ranking',wallet:'Wallet',profile:'Profile'}[k]}</button>`).join('');
  $('#nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    state.tab=b.dataset.t;animate();render();scrollTo(0,0);
    if(state.tab==='wallet'&&!state.levels) api.levels().then(()=>{ if(state.tab==='wallet') render(); }).catch(()=>{});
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
  if(state.tab==='wallet'){
    $('#nl').onclick=()=>openLink(CHANNEL_URL);
    const zs=document.querySelector('.zones'),zo=document.querySelector('.zn.on');if(zs&&zo)zs.scrollLeft=zo.offsetLeft-zs.clientWidth/2+zo.clientWidth/2;
    const pages=Math.ceil((boostOf(state.user).levels||1000)/10);
    document.querySelectorAll('[data-lv]').forEach(btn=>btn.onclick=()=>{
      const cur=state.lvPage==null?Math.floor((boostOf(state.user).level-1)/10):state.lvPage,a=btn.dataset.lv;
      state.lvPage=a==='prev'?Math.max(0,cur-1):a==='next'?Math.min(pages-1,cur+1):Math.floor((boostOf(state.user).level-1)/10);
      render();
    });
  }
  if(state.tab==='network'){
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
