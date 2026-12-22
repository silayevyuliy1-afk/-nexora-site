/* ===== NEXORA · Gold Galaxy ===== */
const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { try { tg.ready(); tg.expand(); tg.setHeaderColor('#07070d'); tg.setBackgroundColor('#07070d'); } catch (e) {} }

const API_URL = 'https://nexora-bot-yuf7.onrender.com';
const BOT_USER = 'NexoraFarmBot';
const CHANNEL_URL = 'https://t.me/nexorafarm_news';

/* ---------- Оформление (встроено, style.css больше не нужен) ---------- */
const CSS = `
:root{--g1:#FFE9A8;--g2:#F5C76A;--g3:#C98B1E;--txt:#F6EEDC;--mut:#A89F88;--cy:#7FD9FF;--fd:'Unbounded','Manrope',system-ui,sans-serif;--fb:'Manrope',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:#07070d;color:var(--txt);font-family:var(--fb);-webkit-font-smoothing:antialiased;overscroll-behavior:none}
body::before{content:"";position:fixed;inset:-12%;z-index:0;pointer-events:none;will-change:transform;background:radial-gradient(520px 340px at 85% 4%,rgba(245,185,80,.22),transparent 65%),radial-gradient(520px 380px at 2% 40%,rgba(120,80,200,.16),transparent 65%),radial-gradient(560px 420px at 50% 100%,rgba(245,185,80,.12),transparent 65%);animation:drift 60s ease-in-out infinite alternate}
body::after{content:"";position:fixed;top:9%;left:-14%;width:130px;height:2px;background:linear-gradient(90deg,transparent,#fff);pointer-events:none;opacity:0;z-index:0;animation:shoot 12s linear 3s infinite}
#stars{position:fixed;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none}
#app{position:relative;z-index:1;max-width:520px;margin:0 auto;padding:14px 14px 124px}
nav{position:fixed;left:0;right:0;bottom:0;z-index:5;padding:8px 10px calc(10px + env(safe-area-inset-bottom));pointer-events:none}
#nav{pointer-events:auto;max-width:520px;margin:0 auto;display:flex;gap:2px;border-radius:24px;padding:6px;background:linear-gradient(180deg,rgba(34,29,21,.95),rgba(14,12,12,.97));border:1px solid rgba(245,199,106,.30);box-shadow:0 12px 32px rgba(0,0,0,.65);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
#nav button{flex:1;min-width:0;border:0;background:transparent;color:#8d8366;font:700 9.5px/1 var(--fb);display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px 0 7px;border-radius:18px;transition:transform .15s}
#nav button:active{transform:scale(.93)}
#nav button svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#nav button.on{color:var(--g1);background:linear-gradient(180deg,rgba(96,72,26,.6),rgba(46,34,14,.6));box-shadow:inset 0 0 0 1px rgba(245,199,106,.55),0 0 18px rgba(245,199,106,.25)}
#nav button.on svg{filter:drop-shadow(0 0 6px rgba(245,199,106,.75))}
@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(3%,2%,0) scale(1.06)}}
@keyframes shoot{0%{transform:translate(0,0) rotate(24deg);opacity:0}4%{opacity:.9}14%{transform:translate(120vw,55vw) rotate(24deg);opacity:0}100%{opacity:0}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes spark{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}
@keyframes pop{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
#app.anim>*{animation:rise .45s ease both}
#app.anim>*:nth-child(2){animation-delay:.05s}#app.anim>*:nth-child(3){animation-delay:.1s}#app.anim>*:nth-child(4){animation-delay:.15s}#app.anim>*:nth-child(5){animation-delay:.2s}#app.anim>*:nth-child(n+6){animation-delay:.25s}
.coinfloat{animation:floaty 6s ease-in-out infinite}
.top{display:flex;align-items:center;justify-content:space-between;margin:2px 2px 8px}
.top h1{margin:0;font:800 20px var(--fd);background:linear-gradient(90deg,#FFEFB8,#D9A03A);-webkit-background-clip:text;background-clip:text;color:transparent}
.logo{display:flex;align-items:center;gap:8px;font:800 17px var(--fd);letter-spacing:.5px;background:linear-gradient(90deg,#FFEFB8,#D9A03A);-webkit-background-clip:text;background-clip:text;color:transparent}
.lvl-chip{display:flex;align-items:center;gap:6px;padding:5px 12px 5px 7px;border-radius:999px;border:1px solid rgba(245,199,106,.55);background:linear-gradient(180deg,rgba(64,48,18,.85),rgba(28,22,12,.85));font:800 12px var(--fb);color:var(--g1)}
.hero-wrap{text-align:center;margin-bottom:6px}
.hero-svg{width:100%;max-width:340px;height:auto;display:block;margin:-4px auto 0}
.hello{color:var(--mut);font-size:13px;margin-top:-8px}.hello b{color:var(--g1)}
.bal{font:800 46px/1.1 var(--fd);margin:6px 0 2px;filter:drop-shadow(0 0 18px rgba(245,199,106,.35))}
.num{font-family:var(--fd);font-weight:800;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,#FFF4C8,#E2A93A);-webkit-background-clip:text;background-clip:text;color:transparent}
.chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 14px}
.chip{padding:7px 13px;border-radius:999px;font:800 12px var(--fb);background:rgba(255,255,255,.05);border:1px solid rgba(245,199,106,.25);color:#d8cdb0}
.chip.gold{background:linear-gradient(180deg,rgba(84,62,20,.75),rgba(40,30,12,.75));border-color:rgba(245,199,106,.65);color:var(--g1)}
.card{position:relative;border-radius:22px;padding:16px;margin-bottom:12px;border:1.5px solid transparent;background:linear-gradient(160deg,#171320,#0e0c15) padding-box,linear-gradient(135deg,#FFE7A6,#7a5412 60%,#d9a63c) border-box;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.hero{text-align:center}
.emblem{display:flex;justify-content:center;margin:2px 0 8px;filter:drop-shadow(0 0 16px var(--zc,#F5C76A))}
.h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
h2{margin:0;font:800 15px/1.2 var(--fd);color:var(--g1)}
.muted{color:var(--mut);font-size:13px;line-height:1.45}
.tag{display:inline-block;padding:5px 10px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(255,255,255,.07);color:#cbbd9a;border:1px solid rgba(245,199,106,.2);white-space:nowrap}
.tag.on{background:rgba(127,217,255,.12);color:#9ED8FF;border-color:rgba(127,217,255,.4)}
.tag.ok{background:rgba(245,199,106,.14);color:var(--g1);border-color:rgba(245,199,106,.5)}
.timer{font:800 38px var(--fd);text-align:center;letter-spacing:1px;margin:2px 0 4px;background:linear-gradient(180deg,#fff,#EBCB8A);-webkit-background-clip:text;background-clip:text;color:transparent}
.bar{height:8px;border-radius:8px;background:rgba(255,255,255,.08);overflow:hidden}
.bar i,.mprog i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#8F5E12,#F5C76A,#FFF0B8);box-shadow:0 0 12px rgba(245,199,106,.5)}
.mprog{height:6px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden;flex:1}
.rail{position:relative;height:8px;border-radius:8px;background:rgba(255,255,255,.08);margin:18px 6px 18px}
.rail i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#3E7FB8,#F5C76A);box-shadow:0 0 12px rgba(245,199,106,.45)}
.rkm{position:absolute;top:50%;width:46px;height:26px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 8px rgba(255,170,60,.85))}
.btn{width:100%;border:0;border-radius:16px;padding:14px;font:800 14px var(--fb);color:#3a2503;background:linear-gradient(180deg,#FFE9A8,#E0A23A);box-shadow:0 8px 22px rgba(245,199,106,.28),inset 0 1px 0 rgba(255,255,255,.6);transition:transform .12s}
.btn:active{transform:scale(.97)}
.btn:disabled{background:linear-gradient(180deg,#3d3218,#2a2210);color:#a89968;box-shadow:inset 0 0 0 1px rgba(245,199,106,.25)}
.btn.sm{width:auto;padding:10px 16px;border-radius:14px;font-size:12.5px;white-space:nowrap}
.btn.ghost{background:transparent;color:var(--g1);box-shadow:inset 0 0 0 1.5px rgba(245,199,106,.5)}
.m{display:flex;align-items:center;gap:12px}
.ico{flex:0 0 46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,rgba(96,70,24,.75),rgba(34,26,12,.85));border:1px solid rgba(245,199,106,.38);color:var(--g2)}
.ico svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.t{flex:1;min-width:0}.t b{display:block;font-size:14px;margin-bottom:2px}
.rw{font:800 13px var(--fd);color:var(--g2)}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}
.row .card{margin:0;padding:14px 6px;text-align:center}
.row.two{grid-template-columns:repeat(2,1fr)}
.stat b{display:block;font:800 17px var(--fd);color:var(--g1)}
.stat span{display:block;margin-top:6px;font-size:11px;color:var(--mut)}
.note{color:var(--mut);font-size:12px;text-align:center;margin:10px 8px}
.grp{display:flex;align-items:center;gap:10px;margin:18px 4px 10px;font:800 11.5px var(--fd);letter-spacing:1.5px;text-transform:uppercase;color:var(--g2)}
.grp::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(245,199,106,.5),transparent)}
.mfoot{display:flex;align-items:center;gap:10px;margin-top:12px}
.mfoot small{color:var(--mut);font-size:11px;white-space:nowrap}
.mis.done{opacity:.6}
.intro{display:flex;align-items:center;gap:12px}
.intro svg{width:84px;height:48px;flex:0 0 84px;filter:drop-shadow(0 0 10px rgba(255,170,60,.7))}
.linkbox{display:flex;gap:8px;align-items:center;background:rgba(0,0,0,.4);border:1px dashed rgba(245,199,106,.45);border-radius:14px;padding:8px 8px 8px 12px;margin:12px 0 10px}
.linkbox span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12.5px;color:#d8cdb0}
.step{display:flex;gap:12px;align-items:flex-start;margin-top:12px}
.step i{flex:0 0 28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 12px var(--fd);font-style:normal;color:#3a2503;background:linear-gradient(160deg,#FFE9A8,#C98B1E)}
.step div{font-size:13px;line-height:1.45;color:#d8cdb0}
.lvlrow{display:flex;align-items:center;gap:12px;padding:10px 0}
.lvlrow+.lvlrow{border-top:1px solid rgba(245,199,106,.12)}
.pct{flex:0 0 52px;text-align:center;font:800 14px var(--fd);color:var(--g2)}
.av{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 18px var(--fd);color:#3a2503;background:linear-gradient(160deg,#FFE9A8,#C98B1E);box-shadow:0 0 0 2px rgba(255,233,168,.35);flex:0 0 auto}
.av.big{width:84px;height:84px;font-size:34px;margin:0 auto 10px;box-shadow:0 0 0 3px rgba(255,233,168,.55),0 0 28px rgba(245,199,106,.5)}
.pod{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;align-items:end;margin:6px 0 14px}
.pc{text-align:center;min-width:0}.pc .av{margin:0 auto 6px}
.pc b{display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pc small{display:block;color:var(--g2);font-weight:800;font-size:11.5px;margin-bottom:6px}
.ped{border-radius:14px 14px 0 0;display:flex;align-items:flex-start;justify-content:center;padding-top:8px;font:800 20px var(--fd)}
.pc.p1 .ped{height:96px;background:linear-gradient(180deg,#FFE9A8,#B07818);color:#3a2503}
.pc.p2 .ped{height:70px;background:linear-gradient(180deg,#E6EAF2,#8A93A6);color:#2a3042}
.pc.p3 .ped{height:54px;background:linear-gradient(180deg,#E7B27C,#8A5428);color:#3a2010}
.pc.p1 .av{width:58px;height:58px;box-shadow:0 0 0 3px rgba(255,233,168,.65),0 0 24px rgba(245,199,106,.6)}
.rk{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.03);border:1px solid rgba(245,199,106,.15);margin-bottom:8px}
.rk .n{width:26px;text-align:center;font:800 13px var(--fd);color:var(--mut)}
.rk .av{width:36px;height:36px;font-size:14px}
.rk b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13.5px}
.rk.me{border-color:rgba(245,199,106,.75);background:linear-gradient(90deg,rgba(245,199,106,.18),rgba(245,199,106,.04))}
.chips2{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px}
.chip2{padding:6px 12px;border-radius:999px;background:rgba(127,217,255,.10);border:1px solid rgba(127,217,255,.32);font-size:12px;font-weight:800;color:#bfe8ff}
.chip2.gold{background:rgba(245,199,106,.14);border-color:rgba(245,199,106,.55);color:var(--g1)}
.pager{display:flex;justify-content:center;align-items:center;gap:14px;margin:6px 0 12px}
.pager button{width:48px;height:40px;border-radius:12px;border:0;font-size:20px;font-weight:800;background:linear-gradient(180deg,#FFE9A8,#E0A23A);color:#4a3206;box-shadow:0 6px 16px rgba(245,199,106,.25)}
.pager button:disabled{background:rgba(255,255,255,.12);color:rgba(255,255,255,.35);box-shadow:none}
.pager .pill{padding:9px 20px;border-radius:12px;background:rgba(5,10,26,.65);border:1px solid rgba(245,199,106,.45);font-weight:800}
.lv{display:flex;align-items:center;gap:10px;padding:11px 14px;margin-bottom:8px;border-radius:14px;background:rgba(255,255,255,.03);border:1px solid rgba(245,199,106,.16)}
.lv .ln{width:40px;font-weight:800;color:#9ED8FF}.lv .lz{display:flex}.lv .lt{flex:1;font-weight:700;font-size:13.5px}.lv .lr{font-weight:800;color:var(--g2)}
.lv.ok{opacity:.55}
.lv.on{background:linear-gradient(90deg,rgba(245,199,106,.26),rgba(127,217,255,.14));border-color:rgba(245,199,106,.8);box-shadow:0 0 20px rgba(245,199,106,.3)}
.zones{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;position:relative;scrollbar-width:none}
.zones::-webkit-scrollbar{display:none}
.zn{flex:0 0 92px;text-align:center;padding:10px 6px;border-radius:16px;border:1px solid rgba(245,199,106,.18);background:rgba(255,255,255,.03)}
.zn b{display:block;font-size:12px;margin-top:6px}.zn span{font-size:11px;opacity:.7}
.zn.on{border-color:var(--zc);box-shadow:0 0 18px var(--zc);background:rgba(255,255,255,.07)}
.zn.lock{filter:grayscale(1);opacity:.45}
.pop{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;z-index:50;background:rgba(0,0,0,.35);pointer-events:none}
.pop .box{border-radius:26px;padding:22px 38px;text-align:center;border:1.5px solid #F5C76A;background:linear-gradient(160deg,#2a2010,#0e0c15);box-shadow:0 0 60px rgba(245,199,106,.45);animation:pop .3s ease both}
.pop .box svg{width:90px;height:50px;filter:drop-shadow(0 0 10px rgba(255,170,60,.8))}
.pop .num{font-size:40px;display:block;margin-top:4px}
.spark{position:fixed;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:#FFE08A;z-index:51;pointer-events:none;box-shadow:0 0 8px #F5C76A;animation:spark 1s ease-out forwards}
#nav button{font-size:9px;gap:4px}
#nav button svg{width:20px;height:20px}
.hdr-r{display:flex;align-items:center;gap:8px}
.help{width:30px;height:30px;border-radius:50%;border:1px solid rgba(245,199,106,.5);background:rgba(60,46,18,.7);color:var(--g1);font:800 14px var(--fb);padding:0}
.event{background:linear-gradient(160deg,#2a2010,#120e0a) padding-box,linear-gradient(135deg,#FFE7A6,#C98B1E,#FFE7A6) border-box}
.coinwrap{perspective:900px;height:215px;display:flex;align-items:center;justify-content:center;position:relative;margin:4px 0 2px}
.coinarc{position:relative;width:150px;height:150px}
.coin3d{position:relative;width:150px;height:150px;transform-style:preserve-3d;-webkit-transform-style:preserve-3d}
.face{position:absolute;inset:0;border-radius:50%;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;font:800 58px var(--fd);color:#FFE9A8;text-shadow:0 2px 0 rgba(0,0,0,.35)}
.face.red{background:radial-gradient(circle at 35% 30%,#ff9a9a,#d1202f 55%,#76091a);box-shadow:inset 0 0 0 8px #E8B246,inset 0 0 0 12px rgba(0,0,0,.28),0 0 44px rgba(255,70,70,.45)}
.face.blue{transform:rotateX(180deg);background:radial-gradient(circle at 35% 30%,#a0d2ff,#1f6fe0 55%,#0a2c78);box-shadow:inset 0 0 0 8px #E8B246,inset 0 0 0 12px rgba(0,0,0,.28),0 0 44px rgba(70,140,255,.45)}
.coinshadow{position:absolute;bottom:8px;left:50%;width:110px;height:16px;margin-left:-55px;border-radius:50%;background:radial-gradient(rgba(0,0,0,.55),transparent 70%)}
.toss{animation:toss 1.9s cubic-bezier(.3,.1,.3,1)}
@keyframes toss{0%{transform:translateY(0) scale(1)}45%{transform:translateY(-120px) scale(1.2)}100%{transform:translateY(0) scale(1)}}
.sides{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.sidebtn{border:0;border-radius:16px;padding:16px 8px;font:800 14px var(--fb);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 8px 20px rgba(0,0,0,.4);transition:transform .12s}
.sidebtn:active{transform:scale(.97)}.sidebtn:disabled{opacity:.45}
.sidebtn.red{background:linear-gradient(180deg,#f0525e,#a3121f)}
.sidebtn.blue{background:linear-gradient(180deg,#4d95ff,#1646b0)}
.stakeinput{width:100%;border-radius:14px;border:1.5px solid rgba(245,199,106,.5);background:rgba(0,0,0,.4);color:var(--g1);font:800 22px var(--fd);text-align:center;padding:12px;outline:none}
.qchips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0 4px}
.qchip{border:1px solid rgba(245,199,106,.4);background:rgba(60,46,18,.55);color:var(--g1);border-radius:999px;padding:7px 12px;font:800 12px var(--fb)}
.pot{text-align:center;margin:6px 0}.pot b{display:block;font:800 30px var(--fd)}
.hist{display:flex;gap:6px;justify-content:center;margin-top:12px;min-height:14px}.hist i{width:12px;height:12px;border-radius:50%}.hist i.red{background:#e0303e}.hist i.blue{background:#3f86ff}
.msg{text-align:center;font-weight:800;margin:8px 0;min-height:22px}.msg.win{color:#9BE7A0}.msg.lose{color:#ff8a8a}
.modal.top{z-index:75}
.modal{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center}
.sheet{width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:26px 26px 0 0;padding:20px 18px calc(22px + env(safe-area-inset-bottom));border:1.5px solid rgba(245,199,106,.55);border-bottom:0;background:linear-gradient(180deg,#1b1610,#0d0b12);animation:sheetin .3s ease both}
@keyframes sheetin{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
.sh-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.x{border:0;background:rgba(255,255,255,.08);color:var(--g1);width:34px;height:34px;border-radius:50%;font-size:16px;padding:0}
.doc h3{margin:16px 0 6px;font:800 13px var(--fd);color:var(--g2)}.doc p{margin:0 0 8px;font-size:13.5px;line-height:1.5;color:#d8cdb0}
.dots{display:flex;gap:6px;justify-content:center;margin:14px 0}.dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.2)}.dots i.on{background:var(--g2);width:20px;border-radius:6px}
.slide{text-align:center;padding:6px 4px}.slide svg.big{width:130px;height:74px;filter:drop-shadow(0 0 12px rgba(255,170,60,.7))}
.slide h2{font-size:18px;margin:10px 0 8px}.slide p{margin:0;font-size:14px;line-height:1.55;color:#d8cdb0}
.linkbtn{background:none;border:0;color:var(--cy);font:700 12.5px var(--fb);padding:6px}
`;
(function(){
  document.querySelectorAll('link[rel="stylesheet"]').forEach(l=>{ if((l.getAttribute('href')||'').indexOf('fonts.googleapis')<0) l.remove(); });
  const f=document.createElement('link'); f.rel='stylesheet'; f.href='https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Manrope:wght@500;700;800&display=swap'; document.head.appendChild(f);
  const st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
})();

/* ---------- Общие SVG-определения: градиенты и ракета-маскот ---------- */
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3C4"/><stop offset="1" stop-color="#A8701A"/></linearGradient>
<linearGradient id="gRim2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#D9A63C"/><stop offset="1" stop-color="#FFE08A"/></linearGradient>
<radialGradient id="gFace" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFECA8"/><stop offset=".6" stop-color="#E2A93A"/><stop offset="1" stop-color="#A86F14"/></radialGradient>
<radialGradient id="gHalo"><stop offset="0" stop-color="#FFC25A" stop-opacity=".55"/><stop offset="1" stop-color="#FFC25A" stop-opacity="0"/></radialGradient>
<linearGradient id="gBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#CDBFA0"/></linearGradient>
<linearGradient id="gFlame" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#FFEFA0"/><stop offset=".5" stop-color="#FFAA3C"/><stop offset="1" stop-color="#FF6A1E" stop-opacity="0"/></linearGradient>
<filter id="fBlur"><feGaussianBlur stdDeviation="6"/></filter>
<clipPath id="clBack"><rect x="-20" y="-40" width="340" height="152"/></clipPath>
<clipPath id="clFront"><rect x="-20" y="112" width="340" height="160"/></clipPath>
<g id="rk">
<path d="M-27 0L-14 -5L-14 5Z" fill="url(#gFlame)"><animate attributeName="opacity" values=".55;1;.55" dur=".35s" repeatCount="indefinite"/></path>
<path d="M-8 -7L-19 -16L-14 -6Z" fill="#C68A24"/><path d="M-8 7L-19 16L-14 6Z" fill="#C68A24"/>
<path d="M-15 -7Q4 -11 24 0Q4 11 -15 7Z" fill="url(#gBody)"/>
<path d="M10 -5.2Q18 -3.4 24 0Q18 3.4 10 5.2Q14 0 10 -5.2Z" fill="#F0B84A"/>
<path d="M-12 -7.6L-9 -8.4L-9 8.4L-12 7.6Z" fill="#E8B246"/>
<circle cx="2" cy="0" r="4.8" fill="#E8B246"/><circle cx="2" cy="0" r="3.8" fill="#1A2140"/><circle cx="1" cy="-1.3" r="1.2" fill="#7FA6FF" opacity=".85"/>
</g></defs></svg>`;
document.body.insertAdjacentHTML('afterbegin', DEFS);

/* ---------- Утилиты ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function notify(t){ if (tg && tg.showAlert) { try { tg.showAlert(t); return; } catch (e) {} } alert(t); }
function openLink(url){
  if (tg && tg.openTelegramLink && url.indexOf('https://t.me/') === 0) { try { tg.openTelegramLink(url); return; } catch (e) {} }
  window.open(url, '_blank');
}
const ERR = {
  not_subscribed: 'Вы ещё не подписаны на канал. Подпишитесь и нажмите «Проверить» снова.',
  few_invites: 'Пока приглашено меньше друзей, чем нужно. Поделитесь ссылкой во вкладке Network.',
  low_streak: 'Серия дней пока короче нужной. Забирайте Lucky Reward каждый день.',
  low_earned: 'Пока заработано меньше нужного. Продолжайте майнить и выполнять задания.',
  few_mines: 'Вы собрали майнинг меньше раз, чем нужно. Продолжайте майнить.',
  few_lucky: 'Вы забирали Lucky Reward меньше раз, чем нужно. Заходите каждый день.',
  low_level: 'Ваш уровень пока ниже нужного. Копите NEX на балансе.',
  low_refearn: 'С сети пока заработано меньше нужного. Приглашайте друзей.',
  check_failed: 'Не удалось проверить подписку. Попробуйте позже.',
  not_ready: 'Майнинг ещё не завершён.',
  not_today: 'Условие на сегодня ещё не выполнено.',
  casino_off: 'Мини-игра временно недоступна.',
  bad_stake: 'Ставка должна быть не меньше 10 NEX.',
  no_funds: 'Недостаточно NEX для такой ставки.',
  open_pot: 'Сначала заберите или разыграйте текущий банк.',
  no_pot: 'Сейчас нет банка для продолжения.',
  slow_down: 'Слишком много запросов, подождите секунду.',
  banned: 'Аккаунт заблокирован.',
  already: 'Это уже выполнено.'
};
const errText = m => ERR[m] || 'Что-то пошло не так. Попробуйте ещё раз через минуту.';
const refLink = () => 'https://t.me/' + BOT_USER + '?start=ref_' + (state.user ? state.user.id : '');
const fmt = n => Number(n || 0).toLocaleString('ru-RU',{minimumFractionDigits:1,maximumFractionDigits:1});
const fmt0 = n => Math.round(Number(n || 0)).toLocaleString('ru-RU');
const boostOf = u => u.boost || {level:1,levels:1000,pct:0,reward:48,from:0,nextAt:100,nextReward:48.1};
const $ = s => document.querySelector(s);

/* ---------- API ---------- */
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
function applyServer(s){
  const u = state.user || {};
  u.name = s.name; u.id = s.id; u.balance = s.balance; u.earned = s.earned; u.streak = s.streak;
  u.boost = s.boost; u.invited = s.invited; u.l1 = s.l1; u.l2 = s.l2; u.refReward = s.refReward; u.joined = s.joined;
  u.mines = s.mines || 0; u.luckies = s.luckies || 0; u.mineToday = !!s.mineToday; u.notify = s.notify !== false;
  state.user = u;
  state.mining.status = s.mining.status;
  state.mining.endsAt = s.mining.endsAt;
  state.lucky = s.lucky;
  state.event = s.event || null;
  state.features = s.features || {casino:false,daily:false};
  if (s.flip) { state.fl.pot = s.flip.pot; state.fl.streak = s.flip.streak; }
  const dd = s.dailyDone || [];
  state.missions.forEach(m => {
    if (m.daily) m.s = dd.indexOf(m.id) > -1 ? 'done' : 'new';
    else if (s.missionsDone.indexOf(m.id) > -1) m.s = 'done';
  });
}
function applyDelta(s){
  const u = state.user;
  if (s.balance != null) u.balance = s.balance;
  if (s.earned != null) u.earned = s.earned;
  if (s.streak != null) u.streak = s.streak;
  if (s.boost) u.boost = s.boost;
  if (s.mines != null) u.mines = s.mines;
  if (s.luckies != null) u.luckies = s.luckies;
  if (s.mineToday != null) u.mineToday = s.mineToday;
  if (s.mining) { state.mining.status = s.mining.status; state.mining.endsAt = s.mining.endsAt; }
  if (s.lucky != null) state.lucky = s.lucky;
  if (s.flip) { state.fl.pot = s.flip.pot; state.fl.streak = s.flip.streak; }
  if (s.pot != null) { state.fl.pot = s.pot; state.fl.streak = s.streak || 0; }
  if (s.done) { const m = state.missions.find(x => x.id === s.done); if (m) m.s = 'done'; }
}
const api = {
  async me(){ const s = await call('/api/me'); applyServer(s); return state.user; },
  startMining: () => call('/api/mining/start'),
  claimMining: () => call('/api/mining/claim'),
  claimLucky: () => call('/api/lucky'),
  completeMission: id => call('/api/mission', { id: id }),
  flipStart: (stake, side) => call('/api/flip/start', { stake: stake, side: side }),
  flipNext: side => call('/api/flip/next', { side: side }),
  flipCash: () => call('/api/flip/cash'),
  settings: notify => call('/api/settings', { notify: notify }),
  async levels(){ const s = await call('/api/levels'); state.levels = s.levels; return s; },
  async top(){ const s = await call('/api/top'); state.top = s.top; state.rank = s.rank; state.topLoaded = true; return s; }
};

/* ---------- Задания ---------- */
const M = (id,ic,t,d,r,group,kind,param,link)=>({id:id,ic:ic,t:t,d:d,r:r,s:'new',group:group,kind:kind,param:param,link:link,daily:id>=100});
const state = { tab:'home', user:null, mining:{status:'idle',endsAt:0,total:864e5}, lucky:false,
  top:[], rank:0, topLoaded:false, levels:null, lvPage:null, busy:false, navTab:null, features:{casino:false,daily:false}, event:null,
  fl:{stake:100,pot:0,streak:0,rot:0,hist:[],msg:'',win:null,flipping:false,side:null},
  missions:[
    M(101,'cal','Ежедневный вход','Заходите каждый день',5,'Ежедневные','checkin',1),
    M(102,'bolt','Lucky Reward сегодня','Заберите ежедневную награду',10,'Ежедневные','luckytoday',1),
    M(103,'bolt','Собрать майнинг сегодня','Заберите награду за цикл',15,'Ежедневные','minetoday',1),
    M(1,'send','Подписаться на канал','Новости и обновления NEXORA',30,'Основные',null,0,CHANNEL_URL),
    M(2,'network','Пригласить друга','Друг запустил бота по вашей ссылке',20,'Друзья','invites',1),
    M(3,'network','Пригласить 3 друзей','Растите свою сеть',60,'Друзья','invites',3),
    M(4,'network','Пригласить 10 друзей','Большая команда',200,'Друзья','invites',10),
    M(9,'bolt','Первый сбор майнинга','Запустите майнинг и заберите награду',15,'Майнинг','mines',1),
    M(10,'bolt','Собрать майнинг 5 раз','Регулярность приносит NEX',50,'Майнинг','mines',5),
    M(11,'bolt','Собрать майнинг 30 раз','Месяц на орбите',300,'Майнинг','mines',30),
    M(5,'cal','Серия 3 дня','Забирайте Lucky Reward 3 дня подряд',25,'Активность','streak',3),
    M(6,'cal','Серия 7 дней','Неделя без пропусков',60,'Активность','streak',7),
    M(12,'cal','Lucky Reward 7 раз','Забирайте ежедневную награду',60,'Активность','lucky',7),
    M(13,'cal','Lucky Reward 30 раз','Для самых верных',250,'Активность','lucky',30),
    M(14,'ranking','Достичь 10 уровня','Копите NEX на балансе',20,'Уровни','level',10),
    M(15,'ranking','Достичь 50 уровня','Зона Астероид',100,'Уровни','level',50),
    M(16,'ranking','Достичь 100 уровня','Зона Комета впереди',250,'Уровни','level',100),
    M(17,'ranking','Достичь 300 уровня','Путь к Звезде',600,'Уровни','level',300),
    M(7,'bolt','Заработать 100 NEX','Майнинг и задания',10,'Заработок','earned',100),
    M(8,'bolt','Заработать 1 000 NEX','Для настоящих майнеров',50,'Заработок','earned',1000),
    M(18,'network','Заработать с сети 100 NEX','Бонусы с наград ваших друзей',50,'Заработок','refearn',100)
  ]
};
const I = {
  home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  missions:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
  network:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5l-6 5.5M12 11.5l6 5.5"/>',
  ranking:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3"/><path d="M21 9h-5a2 2 0 0 0 0 4h5z"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  casino:'<circle cx="12" cy="12" r="9"/><path d="M9 16V8l6 8V8"/>',
  send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>'
};
const svg = k => `<svg viewBox="0 0 24 24">${I[k]}</svg>`;

/* ---------- Звёзды ---------- */
(function(){const c=$('#stars'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
for(let i=0;i<90;i++){x.fillStyle=`rgba(${i%4?'255,255,255':'245,199,106'},${Math.random()*.7+.15})`;x.beginPath();x.arc(Math.random()*c.width,Math.random()*c.height,Math.random()*1.4+.2,0,7);x.fill();}})();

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

function levelOf(u){const b=boostOf(u);const span=b.nextAt!=null?(b.nextAt-b.from):1;
 const pct=b.nextAt!=null?Math.max(0,Math.min(100,Math.round((u.balance-b.from)/span*100))):100;
 return {name:b.level+' · '+zoneOf(b.level),pct:pct,next:b.nextAt!=null?Math.ceil(Math.max(0,b.nextAt-u.balance)):0,nn:b.nextAt!=null?'уровня '+(b.level+1):null}}
const Avatar = n => `<div class="av">${esc(Array.from(String(n || '?'))[0] || '?')}</div>`;
const hexLogo='<svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z" fill="none" stroke="#F5C76A" stroke-width="1.6"/><path d="M9 16V8l6 8V8" fill="none" stroke="#FFE4A3" stroke-width="1.8" stroke-linecap="round"/></svg>';
const rocketSvg=(cls)=>`<svg class="${cls||''}" viewBox="-30 -17 58 34"><use href="#rk"/></svg>`;

/* ---------- Главная монета с орбитой и ракетой ---------- */
const ringEl='<ellipse cx="150" cy="112" rx="138" ry="42" fill="none" stroke="#FFD27A" stroke-opacity=".6" stroke-width="1.4" stroke-dasharray="4 7"/>';
const rocketMove='<g><use href="#rk" transform="scale(1.1)"/><animateMotion dur="18s" repeatCount="indefinite" rotate="auto" path="M12,112 a138,42 0 1,1 276,0 a138,42 0 1,1 -276,0"/></g>';
const heroSvg=()=>`<svg class="hero-svg" viewBox="0 0 300 230">
<circle cx="150" cy="112" r="125" fill="url(#gHalo)"/>
<g clip-path="url(#clBack)"><g transform="rotate(-16 150 112)">${ringEl}${rocketMove}</g></g>
<g class="coinfloat">
<circle cx="150" cy="120" r="80" fill="#000" opacity=".4" filter="url(#fBlur)"/>
<circle cx="150" cy="112" r="78" fill="url(#gRim)"/><circle cx="150" cy="112" r="69" fill="url(#gRim2)"/><circle cx="150" cy="112" r="60" fill="url(#gFace)"/>
<circle cx="150" cy="112" r="54" fill="none" stroke="#7A520E" stroke-opacity=".4" stroke-width="1.5"/>
<path d="M129 143V81l42 62V81" fill="none" stroke="#FFEFAE" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.5 2.5)" opacity=".9"/>
<path d="M129 143V81l42 62V81" fill="none" stroke="#6E470A" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M86 92A68 68 0 0 1 128 49" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>
</g>
<g clip-path="url(#clFront)"><g transform="rotate(-16 150 112)">${ringEl}${rocketMove}</g></g>
<path d="M214 40L217 51L228 54L217 57L214 68L211 57L200 54L211 51Z" fill="#fff" opacity=".9"><animate attributeName="opacity" values=".35;1;.35" dur="2.6s" repeatCount="indefinite"/></path>
</svg>`;

/* ---------- Экраны ---------- */
function miningProg(){const m=state.mining;if(m.status==='run')return Math.max(0,Math.min(100,(1-Math.max(m.endsAt-Date.now(),0)/m.total)*100));return m.status==='ready'?100:0;}
const eventCard=ev=>{if(!ev)return '';const left=Math.max(0,ev.endsAt-Date.now()),d=Math.floor(left/864e5),h=Math.floor(left%864e5/36e5),mn=Math.floor(left%36e5/6e4);
  return `<div class="card event"><div class="h"><h2>${esc(ev.title)}</h2><span class="tag ok">${d?d+'д ':''}${h}ч ${mn}м</span></div><div class="muted">${esc(ev.body)}</div></div>`};
function homeHero(u){const b=boostOf(u);
  return `<div class="top"><div class="logo">${hexLogo}<span>NEXORA</span></div><div class="hdr-r"><button class="help" id="hb">?</button><div class="lvl-chip" id="lvlchip">${zoneIcon(zoneIdx(b.level),22)}<span>Ур. ${b.level}</span></div></div></div>
  <div class="hero-wrap">${heroSvg()}<div class="hello">Привет, <b>${esc(u.name)}</b></div><div class="bal num" id="bal">${fmt(u.balance)}</div><div class="muted">NEX · внутренние баллы приложения</div>
   <div class="chips"><span class="chip gold" id="chipPct">+${b.pct}% к майнингу</span><span class="chip" id="chipStreak">Серия: ${u.streak} дн.</span></div></div>`}
function homeBody(u){
  const b=boostOf(u),L=levelOf(u),m=state.mining,zi=zoneIdx(b.level),pr=miningProg();
  return `${eventCard(state.event)}<div class="card"><div class="h"><h2>Energy Mining</h2><span class="tag ${m.status==='run'?'on':m.status==='ready'?'ok':''}">${{idle:'Остановлено',run:'Добыча идёт',ready:'Готово к сбору'}[m.status]}</span></div>
   <div class="timer" id="tm">24:00:00</div>
   <div class="rail"><i id="pb" style="width:${pr}%"></i><svg id="rkm" class="rkm" viewBox="-30 -17 58 34" style="left:${pr}%"><use href="#rk"/></svg></div>
   <button class="btn" id="mb"></button></div>
  <div class="card"><div class="m">${zoneIcon(zi,46)}<div class="t"><b>Уровень ${L.name}</b><span class="muted">${L.nn?'до '+L.nn+': осталось '+fmt0(L.next)+' NEX':'Максимальный уровень'}</span></div><span class="tag ok">+${b.pct}%</span></div><div class="bar" style="margin-top:12px"><i style="width:${L.pct}%"></i></div></div>
  <div class="card"><div class="h"><h2>Lucky Reward</h2><span class="tag ok">Серия: ${u.streak} дн.</span></div><div class="m"><div class="ico">${svg('bolt')}</div><div class="t"><b>Ежедневная награда</b><span class="muted">${state.lucky?'Возвращайтесь завтра':'Случайная награда от 5 до 50 NEX'}</span></div><button class="btn sm" id="lk" ${state.lucky?'disabled':''}>Забрать</button></div></div>
  <div class="row"><div class="card stat"><b>${fmt(u.earned)}</b><span>Всего заработано</span></div><div class="card stat"><b>${fmt0(b.reward)}</b><span>За цикл</span></div><div class="card stat"><b>${fmt(u.refReward)}</b><span>От сети</span></div></div>`}
const Views = {
 home(u){return `<div id="hero">${homeHero(u)}</div><div id="hbody">${homeBody(u)}</div>`},

 missions(u){
  const b=boostOf(u);
  const cur=m=>({invites:u.invited,streak:u.streak,earned:u.earned,mines:u.mines,lucky:u.luckies,level:b.level,refearn:u.refReward,checkin:1,luckytoday:state.lucky?1:0,minetoday:u.mineToday?1:0})[m.kind]||0;
  const btnT=m=>m.s==='done'?'Готово':m.s==='check'?'…':(m.link?(m.opened?'Проверить':'Открыть'):(cur(m)>=m.param?'Забрать':'Проверить'));
  const row=m=>{const c=Math.min(cur(m),m.param||0);return `<div class="card mis ${m.s}"><div class="m"><div class="ico">${svg(m.ic)}</div><div class="t"><b>${m.t}</b><span class="muted">${m.d}</span></div><button class="btn sm" data-m="${m.id}" ${m.s!=='new'?'disabled':''}>${btnT(m)}</button></div>
   <div class="mfoot"><span class="rw">+${m.r} NEX</span>${m.param&&m.s!=='done'?`<div class="mprog"><i style="width:${Math.round(c/m.param*100)}%"></i></div><small>${fmt0(c)} / ${fmt0(m.param)}</small>`:`<span class="tag ${m.s==='done'?'ok':''}">${{new:'Новое',check:'Проверка…',done:'Выполнено'}[m.s]}</span>`}</div></div>`};
  let out=`<div class="top"><h1>Задания</h1></div><div class="card"><div class="intro">${rocketSvg()}<div class="muted">Выполняйте задания и получайте NEX. Награда начисляется один раз, условия проверяет сервер.</div></div></div>`,g='';
  state.missions.forEach(m=>{if(m.group!==g){g=m.group;out+=`<div class="grp">${g}</div>`}out+=row(m)});
  return out},

 network(u){return `<div class="top"><h1>Network</h1></div>
  <div class="card"><div class="intro">${rocketSvg()}<div><b style="font-size:14px">Приглашайте друзей</b><div class="muted">Это бонус, а не условие: вы зарабатываете и сами.</div></div></div>
   <div class="linkbox"><span id="ref">t.me/${BOT_USER}?start=ref_${u.id}</span><button class="btn sm" id="cp">Copy</button></div>
   <button class="btn" id="sh">Поделиться ссылкой</button></div>
  <div class="row two"><div class="card stat"><b>${u.invited}</b><span>Приглашено</span></div><div class="card stat"><b>${fmt(u.refReward)}</b><span>Награды, NEX</span></div></div>
  <div class="card"><div class="h"><h2>Как это работает</h2></div>
   <div class="step"><i>1</i><div>Друг запускает бота по вашей ссылке</div></div>
   <div class="step"><i>2</i><div>Он делает первый сбор майнинга: вы получаете +25 NEX, он +10 NEX</div></div>
   <div class="step"><i>3</i><div>Дальше вы получаете 10% с его наград и 3% с наград его друзей</div></div></div>
  <div class="card"><div class="h"><h2>Уровни сети</h2></div>
   <div class="lvlrow"><div class="pct">10%</div><div class="t"><b>Первый уровень</b><span class="muted">${u.l1} пользователей</span></div></div>
   <div class="lvlrow"><div class="pct">3%</div><div class="t"><b>Второй уровень</b><span class="muted">${u.l2} пользователей</span></div></div></div>`},

 ranking(u){
  const t=state.top.slice();while(t.length<3)t.push({name:'—',score:0,empty:true});
  const pc=(i,cls,n)=>`<div class="pc ${cls}">${Avatar(t[i].name)}<b>${esc(t[i].name)}</b><small>${t[i].empty?'':fmt(t[i].score)}</small><div class="ped">${n}</div></div>`;
  const rest=t.slice(3).filter(r=>!r.empty);
  return `<div class="top"><h1>Рейтинг</h1></div><div class="note" style="margin-top:0">По балансу NEX. Банк монетки засчитывается после «Забрать».</div>${state.topLoaded?'':'<div class="note">Загрузка…</div>'}
  <div class="pod">${pc(1,'p2',2)}${pc(0,'p1',1)}${pc(2,'p3',3)}</div>
  ${rest.length?`<div>${rest.map((r,i)=>`<div class="rk ${r.me?'me':''}"><span class="n">${i+4}</span>${Avatar(r.name)}<b>${esc(r.name)}</b><span class="rw">${fmt(r.score)}</span></div>`).join('')}</div>`:''}
  <div class="rk me"><span class="n">${state.rank||'—'}</span>${Avatar(u.name)}<b>Вы</b><span class="rw">${fmt(u.balance)}</span></div>`},

 casino(u){
  const top='<div class="top"><h1>Монетка</h1></div>';
  if(!(state.features&&state.features.casino))return top+`<div class="card"><div class="intro">${rocketSvg()}<div class="muted">Мини-игра «Орёл и решка» скоро будет доступна.</div></div></div>`;
  const f=state.fl,pot=f.pot>0,busy=f.flipping;
  const sides=lab=>`<div class="sides"><button class="sidebtn red" data-side="red" ${busy?'disabled':''}>Красный${lab}</button><button class="sidebtn blue" data-side="blue" ${busy?'disabled':''}>Синий${lab}</button></div>`;
  const bet=`<div class="muted" style="text-align:center;margin-bottom:8px">Ставка, NEX</div><input class="stakeinput" id="stake" type="number" inputmode="numeric" min="10" value="${f.stake}"><div class="qchips">${[10,50,100,500,1000].map(v=>`<button class="qchip" data-q="${v}">${v}</button>`).join('')}<button class="qchip" data-q="max">MAX</button></div><div class="muted" style="text-align:center;margin:8px 0 0">Выберите сторону монеты</div>${sides('')}`;
  const potUi=`<div class="pot"><div class="muted">Банк · серия ${f.streak}</div><b class="num">${fmt0(f.pot)} NEX</b></div><button class="btn" id="cash" ${busy?'disabled':''}>Забрать ${fmt0(f.pot)} NEX</button><div class="muted" style="text-align:center;margin:12px 0 0">Или рискнуть: угадайте сторону, и банк станет ${fmt0(f.pot*2)} NEX. Не угадаете — потеряете весь банк.</div>${sides(' ×2')}`;
  return top+`<div class="card hero"><div class="coinwrap"><div class="coinarc" id="coinarc"><div class="coin3d" id="coin" style="transform:rotateX(${f.rot}deg)"><div class="face red">N</div><div class="face blue">N</div></div></div><div class="coinshadow"></div></div>
   <div class="msg ${f.win===true?'win':f.win===false?'lose':''}" id="cmsg">${esc(f.msg||'')}</div>${pot?potUi:bet}<div class="hist">${f.hist.map(c=>`<i class="${c}"></i>`).join('')}</div></div>
  <div class="card"><div class="m"><div class="ico">${svg('wallet')}</div><div class="t"><b>Баланс: ${fmt(u.balance)} NEX</b><span class="muted">Игра только на игровые баллы без денежной стоимости. Результат случайный, ставку можно потерять. Рекомендуется 18+.</span></div></div></div>`},

 wallet(u){
  const b=boostOf(u),L=levelOf(u),zi=zoneIdx(b.level),total=b.levels||1000,pages=Math.ceil(total/10),lv=state.levels;
  let page=state.lvPage==null?Math.floor((b.level-1)/10):state.lvPage;page=Math.max(0,Math.min(pages-1,page));
  let rows='<div class="note">Загрузка уровней…</div>';
  if(lv){rows='';for(let k=0;k<10;k++){const i=page*10+k;if(i>=lv.length)break;const n=i+1,cur=n===b.level,got=n<b.level;
   rows+=`<div class="lv ${cur?'on':got?'ok':''}"><span class="ln">${n}</span><span class="lz">${zoneIcon(zoneIdx(n),28)}</span><span class="lt">от ${fmt0(lv[i][0])} NEX</span><span class="lr">+${fmt(lv[i][1])}</span></div>`;}}
  return `<div class="top"><h1>Wallet</h1></div>
  <div class="card hero" style="--zc:${ZCOL[zi]}"><div class="emblem">${zoneIcon(zi,92)}</div><div class="muted">Ваш баланс</div><div class="bal num" style="font-size:38px">${fmt(u.balance)}</div><div class="muted">NEX · внутренние баллы приложения</div>
   <div class="chips2"><span class="chip2">Уровень ${b.level} / ${total}</span><span class="chip2">${zoneOf(b.level)}</span><span class="chip2 gold">+${b.pct}% к майнингу</span></div>
   <div class="muted" style="margin-top:12px">Награда за цикл: <b style="color:var(--g1)">${fmt(b.reward)} NEX</b></div>
   <div class="bar" style="margin:10px 0 6px"><i style="width:${L.pct}%"></i></div>
   <div class="muted" style="font-size:12.5px">${b.nextAt!=null?`До уровня ${b.level+1}: осталось ${fmt0(Math.max(0,b.nextAt-u.balance))} NEX (награда вырастет до ${fmt(b.nextReward)})`:'Достигнут максимальный уровень'}</div></div>
  <div class="card"><div class="h"><h2>Путь по галактике</h2><span class="muted">${zoneOf(b.level)}</span></div><div class="zones">${ZONES.map((nm,i)=>`<div class="zn ${i===zi?'on':i<zi?'ok':'lock'}" style="--zc:${ZCOL[i]}">${zoneIcon(i,52)}<b>${nm}</b><span>${i*100+1}–${(i+1)*100}</span></div>`).join('')}</div></div>
  <div class="card"><div class="h"><h2>Уровни</h2><span class="muted">${page*10+1}–${Math.min(total,page*10+10)}</span></div>
   <div class="pager"><button data-lv="prev" ${page<=0?'disabled':''}>‹</button><span class="pill">${page+1} / ${pages}</span><button data-lv="next" ${page>=pages-1?'disabled':''}>›</button></div>
   <div class="muted" style="text-align:center;margin-bottom:10px;font-size:12.5px">Награда за цикл майнинга растёт вместе с уровнем</div>
   ${rows}
   <button class="btn" data-lv="me" style="margin-top:12px">К моему уровню</button></div>
  <div class="card"><div class="h"><h2>Токен в кошельке</h2><span class="tag">Скоро</span></div>
   <div class="intro">${rocketSvg()}<div class="muted">После запуска токена NEX к бонусу за баланс добавится бонус за токены на подключённом кошельке. Подключение кошелька и условия появятся вместе с запуском токена, сроки и детали объявим в канале.</div></div>
   <button class="btn" style="margin-top:12px" disabled>Подключить кошелёк</button>
   <button class="btn" style="margin-top:10px" disabled>Вывести токен</button>
   <div class="note">Вывод откроется после запуска токена и подключения кошелька.</div>
   <button class="btn ghost" id="nl" style="margin-top:10px">Новости в канале</button></div>`},

 profile(u){const b=boostOf(u),L=levelOf(u),zi=zoneIdx(b.level);
  return `<div class="top"><h1>Профиль</h1></div>
  <div class="card hero" style="--zc:${ZCOL[zi]}">${Avatar(u.name).replace('class="av"','class="av big"')}<h2 style="font-size:18px">${esc(u.name)}</h2><div class="muted">Telegram ID: ${u.id}</div><div class="muted">В NEXORA с ${esc(u.joined)}</div>
   <div class="chips2"><span class="chip2 gold">Уровень ${b.level}</span><span class="chip2">${zoneOf(b.level)}</span></div></div>
  <div class="card"><div class="m">${zoneIcon(zi,46)}<div class="t"><b>Уровень ${L.name}</b><span class="muted">${L.nn?'до '+L.nn+': '+fmt0(L.next)+' NEX':'Максимум'}</span></div></div><div class="bar" style="margin-top:12px"><i style="width:${L.pct}%"></i></div></div>
  <div class="row two"><div class="card stat"><b>${fmt(u.earned)}</b><span>Заработано</span></div><div class="card stat"><b>${u.invited}</b><span>Приглашено</span></div><div class="card stat"><b>${u.streak}</b><span>Дней подряд</span></div><div class="card stat"><b>${u.mines}</b><span>Сборов майнинга</span></div></div>
  <button class="btn ghost" id="ntf" style="margin-bottom:10px">Уведомления о майнинге: ${u.notify!==false?'включены':'выключены'}</button><button class="btn ghost" id="phow" style="margin-bottom:10px">Как играть</button><button class="btn ghost" id="ppol" style="margin-bottom:10px">Политика использования</button><button class="btn ghost" id="pch" style="margin-bottom:10px">Наш канал</button><button class="btn" id="psh">Пригласить друга</button>`}
};

/* ---------- Анимации наград ---------- */
function reward(amount){burst(amount);addBalance(amount);}
function burst(amount){
  for(let i=0;i<22;i++){const s=document.createElement('i');s.className='spark';const a=Math.random()*6.28,d=80+Math.random()*120;
   s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',Math.sin(a)*d+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),1000);}
  const p=document.createElement('div');p.className='pop';p.innerHTML=`<div class="box">${rocketSvg()}<div class="muted">Награда получена</div><span class="num">+${fmt0(amount)} NEX</span></div>`;
  p.onclick=()=>p.remove();document.body.appendChild(p);setTimeout(()=>p.remove(),1900);
  if(tg&&tg.HapticFeedback)try{tg.HapticFeedback.notificationOccurred('success')}catch(e){}
}
function addBalance(a){const u=state.user,from=u.balance;u.balance+=a;u.earned+=a;const t0=performance.now();
  (function f(t){const k=Math.min((t-t0)/900,1),el=$('#bal');if(el)el.textContent=fmt(from+(u.balance-from)*k);if(k<1)requestAnimationFrame(f)})(t0);}

/* ---------- Окна: как играть, политика ---------- */
function closeModal(id){const m=$('#'+(id||'modal'));if(m)m.remove();if(!$('.modal'))document.body.style.overflow='';}
function showModal(html,id,top){id=id||'modal';closeModal(id);const m=document.createElement('div');m.id=id;m.className='modal'+(top?' top':'');m.innerHTML='<div class="sheet">'+html+'</div>';m.onclick=e=>{if(e.target===m&&!m.dataset.lock)closeModal(id)};document.body.appendChild(m);document.body.style.overflow='hidden';return m;}
const HOW=[
 ['Добро пожаловать в NEXORA','Это игра в Telegram: вы майните баллы NEX и поднимаетесь по уровням космоса.'],
 ['Майнинг и награды','Запускайте Energy Mining раз в 24 часа и забирайте награду. Каждый день забирайте Lucky Reward и выполняйте задания.'],
 ['Уровни и бонус','Чем больше NEX на балансе, тем выше ваш уровень (всего 1000) и награда за цикл майнинга.'],
 ['Друзья','Приглашайте друзей по своей ссылке: когда друг начнёт играть, вы получите бонус, а дальше процент с его наград.'],
 ['Монетка и правила','В разделе Casino есть мини-игра «Орёл и решка» на игровые баллы. NEX — внутренние баллы без денежной стоимости.']
];
function seenOnb(){try{return localStorage.getItem('nx_onb')==='1'}catch(e){return true}}
function showHowTo(first){
  let i=0;const m=showModal('');if(first)m.dataset.lock='1';
  const finish=()=>{try{localStorage.setItem('nx_onb','1')}catch(e){}closeModal();};
  const draw=()=>{const last=i===HOW.length-1;
    m.firstChild.innerHTML=`<div class="slide">${rocketSvg('big')}<h2>${HOW[i][0]}</h2><p>${HOW[i][1]}</p></div><div class="dots">${HOW.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div><button class="btn" id="hn">${last?'Начать':'Далее'}</button>${last?'<div class="note">Нажимая «Начать», вы принимаете <button class="linkbtn" id="hp">Политику использования</button></div>':'<button class="linkbtn" id="hs" style="display:block;margin:8px auto 0">Пропустить</button>'}`;
    $('#hn').onclick=()=>{if(last)finish();else{i++;draw();}};
    const hp=$('#hp');if(hp)hp.onclick=showPolicy;const hs=$('#hs');if(hs)hs.onclick=finish;};
  draw();
}
function showPolicy(){
  showModal(`<div class="sh-h"><h2>Политика использования</h2><button class="x" id="mx2">✕</button></div><div class="doc">
<h3>1. О приложении</h3><p>NEXORA — развлекательное приложение в Telegram. NEX — внутренние игровые баллы. Они не являются деньгами, ценными бумагами или средством платежа и на данный момент не имеют денежной стоимости. Возможность обмена или вывода не гарантируется.</p>
<h3>2. Правила</h3><p>Один человек — один аккаунт. Запрещены боты, скрипты, использование уязвимостей, накрутка приглашений и любые попытки обмануть систему. За нарушения администрация может заблокировать аккаунт и обнулить баллы.</p>
<h3>3. Мини-игра «Орёл и решка»</h3><p>Игра ведётся только на игровые баллы и служит развлечением. Результат броска случайный, ставку можно потерять полностью. Денежных выигрышей нет. Рекомендуется пользователям 18+. Администрация вправе изменить или отключить игру.</p>
<h3>4. Токен и вывод</h3><p>Подключение кошелька и вывод токена пока недоступны. Условия, сроки и ограничения будут опубликованы отдельно в новостном канале.</p>
<h3>5. Данные</h3><p>Мы храним ваш Telegram ID, имя и игровую статистику, чтобы приложение работало. Данные не передаются третьим лицам, кроме сервисов, на которых работает приложение.</p>
<h3>6. Изменения</h3><p>Правила могут обновляться. Продолжая пользоваться приложением, вы соглашаетесь с актуальной версией.</p>
<h3>7. Связь</h3><p>Новости и поддержка: @nexorafarm_news</p></div>`,'modal2',true);
  $('#mx2').onclick=()=>closeModal('modal2');
}

/* ---------- Мини-игра «Орёл и решка» ---------- */
const RU={red:'красный',blue:'синий'};
function setMsg(t,cls){const el=$('#cmsg');if(el){el.textContent=t;el.className='msg '+(cls||'');}}
function lockCasino(v){document.querySelectorAll('[data-side],#cash').forEach(b=>{b.disabled=v;});}
function tossCoin(result){
  const f=state.fl,coin=$('#coin'),arc=$('#coinarc');
  if(!coin)return Promise.resolve();
  const base=Math.ceil(f.rot/360)*360,target=base+1800+(result==='red'?0:180);
  coin.style.transition='transform 1.9s cubic-bezier(.15,.7,.25,1)';coin.style.transform='rotateX('+target+'deg)';
  arc.classList.remove('toss');void arc.offsetWidth;arc.classList.add('toss');
  f.rot=target;
  return new Promise(r=>setTimeout(r,2000));
}
async function doFlip(kind,side){
  const f=state.fl;if(state.busy||f.flipping)return;
  if(kind==='start'){
    const stake=Math.floor(Number(f.stake)||0);
    if(stake<10){notify('Минимальная ставка 10 NEX');return;}
    if(stake>state.user.balance){notify('Недостаточно NEX для такой ставки');return;}
    f.stake=stake;
  }
  state.busy=true;f.flipping=true;lockCasino(true);setMsg('Бросаем…','');
  let s;
  try{s=kind==='start'?await api.flipStart(f.stake,side):await api.flipNext(side);}
  catch(e){f.flipping=false;state.busy=false;lockCasino(false);setMsg('','');notify(errText(e.message));if(e.message==='open_pot'||e.message==='no_pot')resync();return;}
  await tossCoin(s.result);
  applyDelta(s);
  f.hist.unshift(s.result);f.hist=f.hist.slice(0,10);
  f.win=s.win;f.msg=s.win?('Выпал '+RU[s.result]+'! Банк '+fmt0(s.pot)+' NEX'):('Выпал '+RU[s.result]+'. Ставка проиграна');
  f.flipping=false;state.busy=false;
  if(state.tab==='casino')render();
  if(!s.win&&tg&&tg.HapticFeedback){try{tg.HapticFeedback.notificationOccurred('error')}catch(e){}}
}
async function cashOut(){
  const f=state.fl;if(state.busy||f.flipping||f.pot<=0)return;
  state.busy=true;lockCasino(true);
  try{const s=await api.flipCash();applyDelta(s);burst(s.won);f.msg='Забрано '+fmt0(s.won)+' NEX';f.win=true;}
  catch(e){notify(errText(e.message));resync();}
  finally{state.busy=false;if(state.tab==='casino')render();}
}
function bindCasino(){
  const inp=$('#stake');
  if(inp)inp.oninput=()=>{state.fl.stake=Math.max(0,Math.floor(Number(inp.value)||0));};
  document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
    const v=b.dataset.q;state.fl.stake=v==='max'?Math.max(10,Math.floor(state.user.balance)):Number(v);
    if(inp)inp.value=state.fl.stake;});
  document.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>doFlip(state.fl.pot>0?'next':'start',b.dataset.side));
  const c=$('#cash');if(c)c.onclick=cashOut;
}

/* ---------- Рендер и события ---------- */
function animate(){const ap=$('#app');ap.classList.remove('anim');void ap.offsetWidth;ap.classList.add('anim');clearTimeout(animate.t);animate.t=setTimeout(()=>ap.classList.remove('anim'),800);}
function resync(){ api.me().then(()=>{ if(state.tab==='home')updateHome(); else render(); }).catch(()=>{}); }
const shareUrl=()=>'https://t.me/share/url?url='+encodeURIComponent(refLink())+'&text='+encodeURIComponent('Фарми NEX в NEXORA 🚀');
function buildNav(){
  $('#nav').innerHTML=['home','missions','network','ranking','casino','wallet','profile'].map(k=>`<button data-t="${k}" class="${state.tab===k?'on':''}">${svg(k)}${{home:'Home',missions:'Missions',network:'Network',ranking:'Ranking',casino:'Casino',wallet:'Wallet',profile:'Profile'}[k]}</button>`).join('');
  $('#nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(state.tab===b.dataset.t)return;
    state.tab=b.dataset.t;animate();render();scrollTo(0,0);
    if(state.tab==='wallet'&&!state.levels) api.levels().then(()=>{ if(state.tab==='wallet') render(); }).catch(()=>{});
    if(state.tab==='ranking') api.top().then(()=>{ if(state.tab==='ranking') render(); }).catch(()=>{});
  });
}
function render(){
  $('#app').innerHTML=Views[state.tab](state.user);
  if(state.navTab!==state.tab){buildNav();state.navTab=state.tab;}
  if(state.tab==='home'){bindHome();const hb=$('#hb');if(hb)hb.onclick=()=>showHowTo(false);}
  if(state.tab==='casino')bindCasino();
  if(state.tab==='missions')bindMissions();
  if(state.tab==='network'){
    $('#cp').onclick=e=>{try{navigator.clipboard.writeText(refLink())}catch(x){}e.target.textContent='Готово'};
    $('#sh').onclick=()=>openLink(shareUrl());
  }
  if(state.tab==='profile'){
    $('#pch').onclick=()=>openLink(CHANNEL_URL);
    $('#psh').onclick=()=>openLink(shareUrl());
    $('#phow').onclick=()=>showHowTo(false);
    $('#ppol').onclick=showPolicy;
    $('#ntf').onclick=async()=>{const u=state.user,nv=!(u.notify!==false);u.notify=nv;render();try{await api.settings(nv)}catch(e){u.notify=!nv;render();notify(errText(e.message))}};
  }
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
}
/* точечное обновление главной: без перерисовки монеты и без мигания */
function updateHome(){
  if(state.tab!=='home')return;
  const u=state.user,b=boostOf(u),set=(id,t)=>{const el=$(id);if(el)el.textContent=t;};
  set('#bal',fmt(u.balance));set('#chipPct','+'+b.pct+'% к майнингу');set('#chipStreak','Серия: '+u.streak+' дн.');
  const lc=$('#lvlchip');if(lc)lc.innerHTML=zoneIcon(zoneIdx(b.level),22)+'<span>Ур. '+b.level+'</span>';
  const hb=$('#hbody');if(hb)hb.innerHTML=homeBody(u);
  bindHome();
}
function bindMissions(){
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=async()=>{
    const m=state.missions.find(x=>x.id==b.dataset.m);if(state.busy)return;
    if(m.link&&!m.opened){openLink(m.link);m.opened=true;render();return;}
    state.busy=true;m.s='check';render();
    try{
      const s=await api.completeMission(m.id);applyDelta(s);
      const a=s.amount;state.user.balance-=a;state.user.earned-=a;render();reward(a);
    }catch(e){
      m.s='new';render();
      if(e.message==='already')resync();else notify(errText(e.message));
    }finally{state.busy=false;}
  });
}
/* Мгновенные (оптимистичные) действия: сначала показываем результат, потом сверяемся с сервером */
async function startMiningOpt(){
  const m=state.mining;state.busy=true;m.status='run';m.endsAt=Date.now()+m.total;updateHome();
  try{const s=await api.startMining();applyDelta(s);}
  catch(e){m.status='idle';m.endsAt=0;notify(errText(e.message));resync();}
  finally{state.busy=false;updateHome();}
}
async function claimMiningOpt(){
  const u=state.user,m=state.mining,amt=boostOf(u).reward,prev={b:u.balance,e:u.earned,st:m.status,en:m.endsAt};
  state.busy=true;m.status='idle';m.endsAt=0;updateHome();reward(amt);
  try{const s=await api.claimMining();applyDelta(s);const el=$('#bal');if(el&&state.tab==='home')setTimeout(()=>{const e2=$('#bal');if(e2)e2.textContent=fmt(state.user.balance)},1000);}
  catch(e){u.balance=prev.b;u.earned=prev.e;m.status=prev.st;m.endsAt=prev.en;notify(errText(e.message));resync();}
  finally{state.busy=false;updateHome();}
}
async function luckyClaim(){
  const lk=$('#lk');state.busy=true;if(lk){lk.disabled=true;lk.textContent='…';}
  try{const s=await api.claimLucky();applyDelta(s);const a=s.amount;state.user.balance-=a;state.user.earned-=a;updateHome();reward(a);}
  catch(e){notify(errText(e.message));resync();}
  finally{state.busy=false;}
}
function bindHome(){
  const m=state.mining,mb=$('#mb');
  mb.textContent={idle:'Start Mining',run:'Добыча идёт…',ready:'Забрать '+fmt0(boostOf(state.user).reward)+' NEX'}[m.status];
  mb.disabled=m.status==='run'||state.busy;
  mb.onclick=()=>{if(state.busy)return;if(m.status==='idle')startMiningOpt();else if(m.status==='ready')claimMiningOpt();};
  const lk=$('#lk');if(lk)lk.onclick=()=>{if(!state.busy)luckyClaim();};
  tick();
}
function tick(){
  const m=state.mining,tm=$('#tm'),pb=$('#pb'),rk=$('#rkm');if(!tm)return;
  let left=m.status==='run'?Math.max(m.endsAt-Date.now(),0):m.status==='ready'?0:m.total;
  if(m.status==='run'&&left===0&&!state.busy){m.status='ready';updateHome();return}
  const s=Math.ceil(left/1000),p=n=>String(n).padStart(2,'0');
  tm.textContent=`${p(s/3600|0)}:${p(s%3600/60|0)}:${p(s%60)}`;
  const pr=m.status==='idle'?0:(1-left/m.total)*100;
  pb.style.width=pr+'%';if(rk)rk.style.left=pr+'%';
}
setInterval(tick,1000);

api.me().then(()=>{animate();render();if(!seenOnb())showHowTo(true);}).catch(()=>{
  $('#app').innerHTML='<div class="card" style="margin:40px 0;text-align:center"><b>Не удалось загрузить данные</b><div class="muted">Откройте приложение через бота в Telegram или подождите минуту и обновите.</div></div>';
});
