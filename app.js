/* BANDO · Play with your people. */
(()=>{
"use strict";
/* ---------- Icônes : pictogrammes du kit (icons/*.svg) + icônes d'interface au même trait ---------- */
const KIT={"vrai-mytho": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m3 7 3 3 5-6 M15 14l6 6m0-6-6 6\"/></svg>", "zoom": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"m15 15 6 6\"/></svg>", "encheres": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 4 8 8m-5-11 8 8m-11 5 9-9m-5 5 11 11M3 21h11\"/></svg>", "imposteur": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 10h18l-3-5H6z M3 14h7v4H3z M14 14h7v4h-7z M10 15h4\"/></svg>", "piece-conviction": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/></svg>", "bingo": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 3v18M15 3v18M3 9h18M3 15h18\"/></svg>", "legende": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m4 17 6-5 4 4 3-3 4 4\"/></svg>"};
const ui=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={
  back:ui('<path d="M15 5l-7 7 7 7"/>'),chev:ui('<path d="M9 5l7 7-7 7"/>'),check:ui('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  x:ui('<path d="M6 6l12 12M18 6L6 18"/>'),send:ui('<path d="M5 12h14M13 6l6 6-6 6"/>'),qr:ui('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>'),
  phone:ui('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),plus:ui('<path d="M12 5v14M5 12h14"/>'),
  image:ui('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 17 6-5 4 4 3-3 4 4"/>'),
  users:ui('<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.8-3.2 3.1-5 6-5s5.2 1.8 6 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.4.2 4.2 1.8 5 4.8"/>'),
  lock:ui('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),copy:ui('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  thermo:ui('<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>'),
  zoomin:ui('<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M10 7.5v5M7.5 10h5"/>')
};
const GAMES=[
  {id:"who",n:"Qui a écrit ça ?",d:"Tout le monde répond en secret. Devine qui a écrit quoi.",icon:"legende"},
  {id:"punch",n:"Punchline",d:"Deux joueurs complètent la phrase. La pire boit.",icon:"vrai-mytho"},
  {id:"thermo",n:"Le Thermomètre",d:"Note-toi de 0 à 10. Les extrêmes boivent.",ui:"thermo"},
  {id:"qdn",n:"Le Tribunal",d:"Une question, un vote secret, un condamné.",icon:"encheres"},
  {id:"trial",n:"Le Procès",d:"Une accusation, une plaidoirie, un verdict.",icon:"piece-conviction"},
  {id:"imp",n:"Imposteur",d:"Un mot secret. Un traître dans la bande.",icon:"imposteur",min:3},
  {id:"bingo",n:"Bingo de la nuit",d:"Ta grille pour toute la soirée.",icon:"bingo"}
];
const AV=[1,2,3,4];
const PORTRAITS=AV.map(n=>({id:"seed-"+n,seed:n,url:`assets/portrait-${n}.jpg`}));

/* ---------- Outils ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uid=(n,abc="abcdefghijkmnpqrstuvwxyz23456789")=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>abc[b%abc.length]).join("");
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const haptic=(ms=8)=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const sips=n=>`${n} gorgée${n>1?"s":""}`;
let toastT=null;
const toast=(t,win=false,ms=2200)=>{const el=$("#toast");el.innerHTML=t?`<div class="toast${win?" win":""}">${esc(t)}</div>`:"";clearTimeout(toastT);if(t&&ms)toastT=setTimeout(()=>{el.innerHTML=""},ms)};
const CODE_ABC="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/* ---------- Identité locale ---------- */
const params=new URLSearchParams(location.search);
let URL_ROOM=(params.get("r")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)||null;
const myKey=ls.get("bd_key",null)||(()=>{const k=uid(10);ls.set("bd_key",k);return k})();
let me={name:ls.get("bd_name",""),av:ls.get("bd_av",0)};

/* ---------- État ---------- */
let screen="home";       /* home | join | wait | live */
let isHost=false,local=false,connected=false,retries=0,retryT=null;
let S=null;              /* état public reçu ou calculé */
const imgs={};           /* id -> src (url ou dataURL) */
let mySecret=null;
let view="game";         /* game | bingo (vue locale) */
let lastBingo=null;
let joinCode=URL_ROOM||"";

/* =========================================================
   HÔTE
   ========================================================= */
let H=null,pool=[],SEC={},PACK=null,used={},tick=null,saveT=null;
const hostInit=(code)=>{H={code,hostName:me.name,players:[],mode:"public",game:null,g:null,round:0,local,bingo:null};addPlayer(myKey,me.name,me.av,false)};
const addPlayer=(key,name,av,isLocal)=>{
  let p=H.players.find(x=>x.id===key);
  const nm=String(name||"?").trim().slice(0,16)||"?";const a=AV.includes(+av)?+av:0;
  if(p){p.name=nm;p.av=a;p.on=true;return p}
  p={id:key,name:nm,av:a,local:!!isLocal,on:true,photos:0};H.players.push(p);
  if(H.bingo)H.bingo.grids[key]||giveGrid(key);
  return p;
};
const pname=id=>(H||S)?.players.find(p=>p.id===id)?.name||"la bande";
const active=()=>H.players.filter(p=>p.on);
const persist=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{if(isHost&&!local)ls.set("bd_host",{at:Date.now(),H})},500)};
const broadcast=()=>{
  if(!isHost)return;
  H.players.forEach(p=>{p.photos=pool.filter(x=>x.owner===p.id).length});
  S=JSON.parse(JSON.stringify(H));
  if(!local)pub(TP(H.code)+"/s",{t:"state",s:S},true);
  persist();render();
};
const sendImg=ph=>{
  const msg=ph.url?{t:"img",id:ph.id,url:ph.url}:{t:"img",id:ph.id,data:ph.data};
  imgs[ph.id]=ph.url||ph.data;
  if(!local)pub(TP(H.code)+"/a",msg);
};
const sendSecrets=()=>{if(local)return;H.players.forEach(p=>{if(!p.local&&p.id!==myKey)toClient(p.id,{t:"secret",w:SEC.words?SEC.words[p.id]||null:null})})};
/* photos disponibles : celles des joueurs + les quatre portraits du kit (sauf pour « À qui la photo ? ») */
const photoPool=kind=>kind==="whose"?pool:pool.concat(PORTRAITS);
const ownerOf=ph=>{if(!ph.seed)return ph.owner;const p=H.players.find(x=>x.av===ph.seed);return p?p.id:null};
const pickPhoto=kind=>{
  const all=photoPool(kind);if(!all.length)return null;
  used[kind]=used[kind]||new Set();
  let left=all.filter(p=>!used[kind].has(p.id));
  if(!left.length){used[kind].clear();left=all}
  const ph=rnd(left);used[kind].add(ph.id);sendImg(ph);return ph;
};
const bag={};
const draw=(k,arr)=>{if(!bag[k]||!bag[k].length)bag[k]=shuffle([...arr]);return bag[k].pop()};
const stopTick=()=>{if(tick){clearInterval(tick);tick=null}};
const packed=(base,key)=>H.mode==="bande"&&PACK&&PACK[key]?base.concat(PACK[key]):base;

const newRound=()=>{
  stopTick();SEC={};H.round++;
  const g=H.game,ps=active();
  if(g==="whose"){const ph=pickPhoto("whose");H.g=ph?{step:"vote",img:ph.id,owner:ph.owner,in:{}}:{step:"nophoto"}}
  else if(g==="caption"){const ph=pickPhoto("caption");H.g={step:"write",img:ph.id,in:{},caps:[],v:{}}}
  else if(g==="zoom"){
    const ph=pickPhoto("zoom");
    H.g={step:"run",img:ph.id,owner:ownerOf(ph),seed:ph.seed||0,ox:20+Math.random()*60,oy:15+Math.random()*50,left:20,buzz:[],locked:[],win:null};
    tick=setInterval(()=>{const z=H.g;if(!z||z.step!=="run"){stopTick();return}if(z.buzz.length)return;z.left--;if(z.left<=0){z.left=0;z.step="reveal";stopTick()}broadcast()},1000);
  }
  else if(g==="vm"){const q=draw("vm"+H.mode,packed(VM,"vm"));H.g={step:"vote",q:q[0],ans:q[1],ex:q[2],in:{}}}
  else if(g==="imp"){
    const pr=draw("imp"+H.mode,packed(WORDS,"words"));const flip=Math.random()<.5;
    const civ=flip?pr[0]:pr[1],und=flip?pr[1]:pr[0];const u=rnd(ps).id;
    SEC={words:{},und:u,civ,undw:und};ps.forEach(p=>SEC.words[p.id]=p.id===u?und:civ);
    H.g={step:"talk",in:{},und:null,words:null,first:rnd(ps).id};
  }
  else if(g==="auction"){const t=draw("auc"+H.mode,packed(THEMES,"themes"));H.g={step:"bid",t:t.t,a:t.a,in:{},win:null,bid:0,found:[],left:30}}
  else if(g==="who"){const q=draw("who"+H.mode,packed(PROMPTS,"prompts"));H.g={step:"write",q:q.replace(/\{A\}/g,pname(rnd(ps).id)),in:{},list:[],i:0,v:{}}}
  else if(g==="punch"){const d=shuffle(ps.map(p=>p.id)).slice(0,2);const q=draw("punch"+H.mode,packed(PUNCH,"punch"));H.g={step:"write",q:q.replace(/\{A\}/g,pname(rnd(ps).id)),duo:d,in:{},order:Math.random()<.5?[d[0],d[1]]:[d[1],d[0]],v:{}}}
  else if(g==="thermo"){const q=draw("thermo"+H.mode,THERMO);H.g={step:"vote",q:q.replace(/\{A\}/g,pname(rnd(ps).id)),in:{}}}
  else if(g==="qdn"){const q=draw("qdn"+H.mode,packed(QDN,"qdn"));H.g={step:"vote",q:q[0],s:q[1],in:{}}}
  else if(g==="trial"){
    const cards=ACC.map(x=>({x}));
    if(H.mode==="bande"&&PACK)PACK.acc.forEach(([n,x])=>{const p=ps.find(p=>p.name.toLowerCase()===n.toLowerCase());if(p)cards.push({fixed:p.id,x})});
    const c=draw("trial"+H.mode+ps.map(p=>p.name).join(),cards);
    const acc=c.fixed||rnd(ps).id;
    const accP=H.players.find(p=>p.id===acc);
    let ph=null;
    if(accP&&accP.av){ph=PORTRAITS[accP.av-1];sendImg(ph)}
    H.g={step:"plead",acc,txt:c.x.replace(/\{A\}/g,pname(acc)),img:ph?ph.id:null,in:{},label:new Date().toLocaleDateString("fr-FR",{month:"long",year:"numeric"})};
  }
  broadcast();sendSecrets();
};
const startGame=id=>{if(id==="bingo"){if(!H.bingo)startBingo();return}H.game=id;H.round=0;newRound()};
const toMenu=()=>{stopTick();SEC={};H.game=null;H.g=null;broadcast();sendSecrets()};

/* ---------- Bingo ---------- */
const bingoEvents=()=>packed(BINGO,"bingo");
const giveGrid=pid=>{const ev=shuffle([...bingoEvents()]).slice(0,16);H.bingo.grids[pid]=ev;H.bingo.ticks[pid]=Array(16).fill(false);H.bingo.lines[pid]=0};
const startBingo=()=>{H.bingo={grids:{},ticks:{},lines:{},last:null};H.players.forEach(p=>giveGrid(p.id));broadcast()};
const LINES=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]];
const countLines=t=>LINES.filter(l=>l.every(i=>t[i])).length;

/* ---------- Actions des joueurs ---------- */
const act=(pid,k,v)=>{
  const p=H.players.find(x=>x.id===pid);if(!p)return;
  if(k==="btick"&&H.bingo&&H.bingo.ticks[pid]){
    const i=+v;if(!(i>=0&&i<16))return;const t=H.bingo.ticks[pid];t[i]=!t[i];
    const n=countLines(t);if(n>H.bingo.lines[pid])H.bingo.last={pid,n,at:Date.now()};H.bingo.lines[pid]=n;
    return broadcast();
  }
  const g=H.g;if(!g)return;
  const G=H.game;
  if(k==="vote"&&g.step==="vote"&&["whose","vm","imp","qdn"].includes(G)){if((G==="imp"||G==="qdn")&&v===pid)return;if(G==="qdn"&&!H.players.some(x=>x.id===v))return;g.in[pid]=v}
  else if(k==="cap"&&g.step==="write"&&G==="who"){const t=String(v||"").trim().slice(0,160);if(t)g.in[pid]=t}
  else if(k==="cap"&&g.step==="write"&&G==="punch"){if(!g.duo.includes(pid))return;const t=String(v||"").trim().slice(0,120);if(t)g.in[pid]=t}
  else if(k==="guess"&&g.step==="guess"&&G==="who"){if(H.players.some(x=>x.id===v))g.v[pid]=v}
  else if(k==="pvote"&&g.step==="vote"&&G==="punch"){if(g.duo.includes(pid))return;if(v===0||v===1)g.v[pid]=v}
  else if(k==="temp"&&g.step==="vote"&&G==="thermo"){const n=Math.round(+v);if(n>=0&&n<=10)g.in[pid]=n}
  else if(k==="cap"&&g.step==="write"){const t=String(v||"").trim().slice(0,120);if(t)g.in[pid]=t}
  else if(k==="capvote"&&g.step==="vote"){if(g.caps[v]&&g.caps[v].pid!==pid)g.v[pid]=v}
  else if(k==="buzz"&&g.step==="run"&&G==="zoom"){if(!g.locked.includes(pid)&&!g.buzz.includes(pid)&&pid!==g.owner)g.buzz.push(pid)}
  else if(k==="bid"&&g.step==="bid"){g.in[pid]=Math.max(1,Math.min(9,+v||1))}
  else if(k==="tile"&&g.step==="run"&&G==="auction"&&pid!==g.win){const i=+v;if(i>=0&&i<9){const j=g.found.indexOf(i);j>-1?g.found.splice(j,1):g.found.push(i);if(g.found.length>=Math.min(9,g.bid)){g.step="reveal";stopTick()}}}
  else if(k==="verdict"&&g.step==="vote"&&pid!==g.acc){g.in[pid]=v}
  else return;
  broadcast();
};
const hostCmd=(c,v)=>{
  const g=H.g;
  if(c==="game")return startGame(v);
  if(c==="menu")return toMenu();
  if(c==="next")return newRound();
  if(c==="reveal"&&g){g.step="reveal";stopTick()}
  if(c==="toVote"&&g&&H.game==="who"){g.list=shuffle(Object.entries(g.in).map(([pid,text])=>({pid,text})));g.i=0;g.v={};g.step=g.list.length?"guess":"empty";return broadcast()}
  if(c==="nextAns"&&g){if(g.i+1<g.list.length){g.i++;g.v={};g.step="guess";return broadcast()}return newRound()}
  if(c==="toVote"&&g){if(H.game==="caption")g.caps=shuffle(Object.entries(g.in).map(([pid,text])=>({pid,text})));g.step="vote"}
  if(c==="impReveal"&&g){g.step="reveal";g.und=SEC.und;g.words={civ:SEC.civ,und:SEC.undw}}
  if(c==="zoomOk"&&g){g.win=g.buzz.shift();g.step="reveal";stopTick()}
  if(c==="zoomKo"&&g){const b=g.buzz.shift();if(b)g.locked.push(b)}
  if(c==="bidReveal"&&g){let best=null;active().forEach(p=>{const b=g.in[p.id];if(b&&(!best||b>best[1]))best=[p.id,b]});if(!best)return;g.win=best[0];g.bid=best[1];g.step="ready"}
  if(c==="bidGo"&&g){g.step="run";g.left=30;stopTick();tick=setInterval(()=>{const z=H.g;if(!z||z.step!=="run"){stopTick();return}z.left--;if(z.left<=0){z.left=0;z.step="reveal";stopTick()}broadcast()},1000)}
  if(c==="kick"&&v!==myKey){H.players=H.players.filter(x=>x.id!==v);pool=pool.filter(x=>x.owner!==v);}
  if(c==="addLocal"){const n=String(v.name||"").trim();if(n)addPlayer("loc-"+uid(6),n,v.av,true)}
  if(c==="bingoStop"){H.bingo=null}
  broadcast();if(c==="impReveal")sendSecrets();
};

/* =========================================================
   RÉSEAU : relais temps réel (MQTT sur WebSocket sécurisé)
   Fonctionne en 4G/5G et en Wi-Fi. Deux relais publics en secours.
   ========================================================= */
const BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
const TP=code=>`bando/v2/${code}`;
const mq=(url,extra={})=>mqtt.connect(url,Object.assign({clean:true,connectTimeout:7000,reconnectPeriod:2000,keepalive:20,clientId:"bd_"+uid(12),resubscribe:true},extra));
let hostLinks=[],seen={},presenceT=null,hbT=null,cli=null,gotState=false;
const pub=(topic,obj,retain=false)=>{const s=JSON.stringify(obj);hostLinks.forEach(c=>{if(c.connected)try{c.publish(topic,s,{qos:0,retain})}catch(e){}})};
const toClient=(key,obj)=>pub(TP(H.code)+"/p/"+key,obj);

const startHost=(resume)=>{
  isHost=true;local=false;
  const code=resume?resume.code:uid(5,CODE_ABC);
  if(resume){H=resume;H.players.forEach(p=>{if(!p.local&&p.id!==myKey)p.on=false});H.game=null;H.g=null}else hostInit(code);
  screen="live";toast("Ouverture de la salle…",false,0);
  hostLinks=BROKERS.map(url=>{
    const c=mq(url);
    c.on("connect",()=>{c.subscribe(TP(code)+"/h");const was=connected;connected=true;if(!was)toast("Salle ouverte · "+code,true,1600);broadcast()});
    c.on("message",(t,buf)=>{let m;try{m=JSON.parse(buf.toString())}catch(e){return}onClientMsg(m)});
    c.on("close",()=>{connected=hostLinks.some(x=>x.connected);render()});
    c.on("error",()=>{});
    return c;
  });
  broadcast();
  clearInterval(presenceT);
  presenceT=setInterval(()=>{const now=Date.now();let ch=false;H.players.forEach(p=>{if(p.local||p.id===myKey)return;const on=now-(seen[p.id]||0)<30000;if(p.on!==on){p.on=on;ch=true}});if(ch)broadcast()},5000);
  window.addEventListener("beforeunload",e=>{if(isHost&&!local){e.preventDefault();e.returnValue=""}});
};
const onClientMsg=m=>{
  if(!m||typeof m!=="object")return;
  const key=String(m.key||"").replace(/[^a-z0-9-]/gi,"").slice(0,24);if(!key||key===myKey)return;
  seen[key]=Date.now();
  if(m.t==="hello"){
    addPlayer(key,m.name,m.av,false);broadcast();
    const cur=H.g&&H.g.img?pool.concat(PORTRAITS).find(p=>p.id===H.g.img):null;
    if(cur)toClient(key,cur.url?{t:"img",id:cur.id,url:cur.url}:{t:"img",id:cur.id,data:cur.data});
    if(SEC.words)toClient(key,{t:"secret",w:SEC.words[key]||null});
    toClient(key,{t:"welcome"});
  }
  else if(m.t==="ping"){const p=H.players.find(x=>x.id===key);if(!p){toClient(key,{t:"rehello"})}else if(!p.on){p.on=true;broadcast()}}
  else if(m.t==="bye"){const p=H.players.find(x=>x.id===key);if(p){p.on=false;broadcast()}}
  else if(m.t==="photo"&&typeof m.data==="string"&&m.data.startsWith("data:image/")&&m.data.length<700000){
    if(H.players.find(x=>x.id===key)&&pool.filter(p=>p.owner===key).length<150){pool.push({id:uid(8),owner:key,data:m.data});schedule()}
  }
  else if(m.t==="act")act(key,m.k,m.v);
};
let schedT=null;const schedule=()=>{if(schedT)return;schedT=setTimeout(()=>{schedT=null;broadcast()},500)};

const startLocal=()=>{isHost=true;local=true;hostInit("LOCAL");screen="live";broadcast()};

const join=code=>{
  joinCode=code;screen="wait";gotState=false;render();clearTimeout(retryT);
  if(cli){try{cli.end(true)}catch(e){}cli=null}
  const T=TP(code);
  const tryBroker=i=>{
    const c=mq(BROKERS[i],{will:{topic:T+"/h",payload:JSON.stringify({t:"bye",key:myKey}),qos:0,retain:false}});
    let ok=false;
    const to=setTimeout(()=>{if(!ok){try{c.end(true)}catch(e){}if(i+1<BROKERS.length)tryBroker(i+1);else{toast("Pas de réseau ? Réessaie.",false,3000);render()}}},8000);
    c.on("connect",()=>{
      ok=true;clearTimeout(to);cli=c;connected=true;
      c.subscribe([T+"/s",T+"/a",T+"/p/"+myKey]);
      c.publish(T+"/h",JSON.stringify({t:"hello",key:myKey,name:me.name,av:me.av}));
      ls.set("bd_last",{code,at:Date.now()});
      setTimeout(()=>{if(!gotState&&cli===c)render()},6000);
      flushPhotos();render();
    });
    c.on("message",(t,buf)=>{let m;try{m=JSON.parse(buf.toString())}catch(e){return}onHostData(m)});
    c.on("close",()=>{if(cli===c&&connected){connected=false;render()}});
    c.on("error",()=>{});
  };
  tryBroker(0);
  clearInterval(hbT);hbT=setInterval(()=>{if(cli&&cli.connected)cli.publish(T+"/h",JSON.stringify({t:"ping",key:myKey}))},8000);
};
const onHostData=m=>{
  if(!m||typeof m!=="object")return;
  if(m.t==="state"&&m.s&&Array.isArray(m.s.players)){S=m.s;if(!gotState){gotState=true;screen="live";toast("Connecté à "+S.code,true,1200)}bingoWatch();render()}
  else if(m.t==="img"&&typeof m.id==="string"){
    if(typeof m.url==="string"&&/^assets\/portrait-[1-4]\.jpg$/.test(m.url))imgs[m.id]=m.url;
    else if(typeof m.data==="string"&&m.data.startsWith("data:image/"))imgs[m.id]=m.data;
    render();
  }
  else if(m.t==="secret"){mySecret=typeof m.w==="string"?m.w:null;render()}
  else if(m.t==="rehello"&&cli){cli.publish(TP(joinCode)+"/h",JSON.stringify({t:"hello",key:myKey,name:me.name,av:me.av}))}
};
const clientSend=obj=>{if(cli&&cli.connected){obj.key=myKey;cli.publish(TP(joinCode)+"/h",JSON.stringify(obj));return true}return false};
const send=(k,v)=>{haptic();if(isHost)return act(myKey,k,v);if(!clientSend({t:"act",k,v}))toast("Pas connecté, reconnexion…",false,1500)};
const bingoWatch=()=>{const b=S&&S.bingo&&S.bingo.last;if(b&&(!lastBingo||b.at!==lastBingo)){lastBingo=b.at;haptic([20,40,20]);toast(`BINGO ! ${nameOf(b.pid)} distribue 3 gorgées`,true,3500)}};

/* ---------- Photos : traitées une par une, envoyées au fil de l'eau ---------- */
const queue=[];
const loadImg=file=>new Promise(res=>{
  const u=URL.createObjectURL(file);const im=new Image();let done=false;
  const end=v=>{if(done)return;done=true;URL.revokeObjectURL(u);res(v)};
  const to=setTimeout(()=>end(null),12000);
  im.onload=()=>{clearTimeout(to);end(im)};im.onerror=()=>{clearTimeout(to);end(null)};im.decoding="async";im.src=u;
});
const compress=async file=>{
  const im=await loadImg(file);if(!im)return null;
  const M=640;let w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;if(!w||!h)return null;
  const r=Math.min(1,M/Math.max(w,h));w=Math.max(1,Math.round(w*r));h=Math.max(1,Math.round(h*r));
  const cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.getContext("2d").drawImage(im,0,0,w,h);
  const d=cv.toDataURL("image/jpeg",.6);cv.width=cv.height=0;return d;
};
let processing=false;
$("#fileIn").addEventListener("change",async e=>{
  const files=[...e.target.files].filter(f=>!f.type||f.type.startsWith("image/")).slice(0,100);e.target.value="";
  if(!files.length)return;if(processing){toast("Photos déjà en cours d'ajout",false,1500);return}
  processing=true;let n=0,okN=0;
  for(const f of files){
    n++;toast(`Ajout des photos ${n}/${files.length}`,false,0);
    let d=null;try{d=await compress(f)}catch(err){d=null}
    if(!d)continue;okN++;
    if(isHost){pool.push({id:uid(8),owner:myKey,data:d});if(okN%5===0)broadcast()}
    else{queue.push(d);flushPhotos()}
    await new Promise(r=>setTimeout(r,30));
  }
  processing=false;
  if(isHost){broadcast();toast(`${okN} photo${okN>1?"s":""} ajoutée${okN>1?"s":""}`,true,1800)}
  else if(!queue.length)toast(`${okN} photo${okN>1?"s":""} envoyée${okN>1?"s":""}`,true,1800);
  if(okN<files.length)setTimeout(()=>toast(`${files.length-okN} photo(s) illisible(s), ignorée(s)`,false,2500),1900);
});
let flushing=false;
const flushPhotos=async()=>{
  if(flushing||isHost)return;flushing=true;
  while(queue.length&&cli&&cli.connected){const d=queue.shift();if(!clientSend({t:"photo",data:d})){queue.unshift(d);break}if(!processing)toast(`Envoi des photos · encore ${queue.length}`,false,0);await new Promise(r=>setTimeout(r,150))}
  if(!queue.length&&!processing)toast("Photos envoyées",true,1600);flushing=false;
};

/* =========================================================
   RENDU
   ========================================================= */
const nameOf=id=>S?.players.find(p=>p.id===id)?.name||"la bande";
const pOf=id=>S?.players.find(p=>p.id===id);
const isMe=id=>id===myKey;
const avatar=(p,cls="",ok=false)=>{
  if(!p)return `<span class="av ${cls}"><span class="ini">?</span></span>`;
  const inner=p.av?`<img src="assets/av-${p.av}.jpg" alt="">`:`<span class="ini">${esc((p.name||"?").slice(0,1).toUpperCase())}</span>`;
  return `<span class="av ${cls}${p.on===false?" off":""}" title="${esc(p.name)}">${inner}${ok?`<span class="ok">${IC.check}</span>`:""}</span>`;
};
const avatarSeed=n=>`<span class="av lg"><img src="assets/av-${n}.jpg" alt=""></span>`;
const logo=()=>`<img class="logo" src="assets/logo-horizontal.svg" alt="BANDO" width="122" height="26">`;
const top=(left,title,right="")=>`<header class="top">${left}${title?`<div class="title">${title}</div>`:""}${right}</header>`;
const photo=(id,style="")=>imgs[id]?`<div class="photo"><img src="${esc(imgs[id])}" alt="Photo du jeu" style="${style}"></div>`:`<div class="photo loading">Chargement…</div>`;
const progress=n=>`<div class="progress">${Array.from({length:10},(_,i)=>`<i class="${i<((n-1)%10)+1?"on":""}"></i>`).join("")}</div>`;
const H_=s=>isHost?s:"";
const localPlayers=()=>isHost?S.players.filter(p=>p.local):[];
const onPlayers=()=>S.players.filter(p=>p.on);

const pickerHTML=(sel,prefix)=>`<div class="picker" role="radiogroup" aria-label="Choisis ton visage">${AV.map(n=>`<button type="button" class="pick ${sel===n?"on":""}" data-pick="${prefix}" data-v="${n}" aria-label="Visage ${n}" aria-pressed="${sel===n}"><span class="av"><img src="assets/av-${n}.jpg" alt=""></span></button>`).join("")}<button type="button" class="pick ${!sel?"on":""}" data-pick="${prefix}" data-v="0" aria-label="Sans photo"><span class="av"><span class="ini">${IC.plus}</span></span></button></div>`;

/* ---------- Accueil ---------- */
const homeView=()=>{
  const saved=ls.get("bd_host",null);const canResume=saved&&Date.now()-saved.at<6*3600e3&&saved.H&&saved.H.code;
  let h=top(logo(),"","");
  h+=`<div class="hero"><img src="assets/hero.jpg" alt="Les quatre membres de la bande"><div class="tagline">Play with your people.<span></span></div></div>`;
  h+=`<div class="stack"><input class="field" id="nm" maxlength="16" placeholder="Ton prénom" value="${esc(me.name)}" autocomplete="nickname" aria-label="Ton prénom"></div>`;
  h+=`<div class="h3">Ton visage</div>${pickerHTML(me.av,"me")}`;
  h+=`<div class="stack" style="margin-top:20px">`;
  if(URL_ROOM)h+=`<button class="btn btn-primary" data-go="joinUrl">${IC.users}Rejoindre la salle ${esc(URL_ROOM)}</button>`;
  h+=`<button class="btn ${URL_ROOM?"btn-secondary":"btn-primary"}" data-go="host">${IC.plus}Créer une partie</button>`;
  h+=`<button class="btn btn-secondary" data-go="join">${IC.qr}Rejoindre une partie</button>`;
  h+=`<button class="btn btn-ghost" data-go="local">${IC.phone}Jouer sur un téléphone</button>`;
  if(canResume)h+=`<button class="btn btn-ghost" data-go="resume">Reprendre la salle ${esc(saved.H.code)}</button>`;
  h+=`</div><div class="h3">Les jeux</div><div class="games">${GAMES.map(G=>`<div class="game-row" style="cursor:default"><span class="ic">${G.ui?IC[G.ui]:KIT[G.icon]}</span><span class="tx"><b>${esc(G.n)}</b><small>${esc(G.d)}</small></span></div>`).join("")}</div>`;
  h+=`<p class="small" style="margin-top:20px;text-align:center">Jamais plus de 3 gorgées par manche. L'eau compte aussi.</p>`;
  return h;
};
const joinView=()=>top(`<button class="icon-btn" data-go="home" aria-label="Retour">${IC.back}</button>`,"Rejoindre une partie")+
  `<p class="muted">Scanne le QR code de l'hôte avec l'appareil photo, ou tape le code de la salle.</p>
   <div class="stack" style="margin-top:16px"><input class="field code-field" id="codeIn" maxlength="5" placeholder="CODE" value="${esc(joinCode)}" autocomplete="off" autocapitalize="characters" aria-label="Code de la salle">
   <button class="btn btn-primary" data-go="joinCode">Rejoindre</button></div>`;
const waitView=()=>top(`<button class="icon-btn" data-go="home" aria-label="Retour">${IC.back}</button>`,"Connexion")+
  `<div class="card" style="text-align:center;padding:28px 16px"><img src="assets/symbol.svg" alt="" width="86" height="58" style="margin:0 auto 14px"><div class="lead">${connected?`En attente de la salle ${esc(joinCode)}…`:`Connexion à la salle ${esc(joinCode)}…`}</div><p class="muted">${connected?"Réseau OK. Si rien ne se passe, vérifie le code ou demande à l'hôte de rouvrir BANDO.":"Connexion au serveur BANDO…"}</p></div>
   <div class="stack" style="margin-top:12px"><button class="btn btn-secondary" data-go="retry">Réessayer</button><button class="btn btn-ghost" data-go="join">Changer de code</button></div>`;
/* ---------- Lobby ---------- */
const lobbyView=()=>{
  const url=location.origin+location.pathname+"?r="+S.code;
  let h=top(logo(),"",S.bingo?`<button class="chip-btn" data-go="bingo">${KIT.bingo}Ma grille</button>`:"");
  if(!isHost&&!connected)h+=`<div class="banner">Connexion perdue. Reconnexion en cours…</div>`;
  if(isHost&&!S.local){
    h+=`<div class="card join-card"><div class="qr" id="qr" aria-label="QR code pour rejoindre"></div><div><div class="small">Code de la salle</div><div class="code">${esc(S.code)}</div><button class="chip-btn" data-go="copy">${IC.copy}Copier le lien</button>${connected?"":`<p class="small" style="margin:8px 0 0">Connexion au serveur…</p>`}</div></div>`;
  }else if(isHost){
    h+=`<div class="card"><div class="lead">Mode un téléphone</div><p class="muted" style="margin:6px 0 0">Ajoute les joueurs ci-dessous. Les votes se font sur cet écran.</p></div>`;
  }else{
    h+=`<div class="card"><div class="small">Salle ${esc(S.code)}</div><div class="lead" style="margin-top:4px">${esc(S.hostName)} choisit le jeu.</div><p class="muted" style="margin:6px 0 0">Garde ton téléphone en main, tout se joue dessus.</p></div>`;
  }
  h+=`<div class="h3">Joueurs · ${onPlayers().length}</div><div class="plist">${S.players.map(p=>`<div class="prow">${avatar(p)}<div class="nm">${esc(p.name)}${isMe(p.id)?` <span class="small">(toi)</span>`:""}<div class="meta">${p.local?"sans téléphone":p.on?"connecté":"déconnecté"}</div></div>${isHost&&!isMe(p.id)?`<button class="x" data-host="kick" data-v="${esc(p.id)}" aria-label="Retirer ${esc(p.name)}">${IC.x}</button>`:""}</div>`).join("")}</div>`;
  if(isHost){
    h+=`<div class="h3">Joueur sans téléphone</div><div class="stack"><input class="field" id="locName" maxlength="16" placeholder="Prénom" aria-label="Prénom du joueur sans téléphone">${pickerHTML(window.__locAv||0,"loc")}<button class="btn btn-secondary btn-sm" data-go="addLocal" style="width:100%">Ajouter ce joueur</button></div>`;
    h+=`<div class="h3">Contenu</div>${S.mode==="bande"?`<div class="card"><span class="accent">${IC.check.replace("<svg",'<svg width="18" height="18" style="vertical-align:-3px"')}</span> Dossiers de la bande débloqués.</div>`:`<div class="input-send"><input class="field" id="pw" type="password" placeholder="Mot de passe de la bande" aria-label="Mot de passe"><button data-go="unlock" aria-label="Débloquer">${IC.lock}</button></div><p class="small">Sans mot de passe, BANDO reste tout public.</p>`}`;
    h+=`<div class="h3">Choisis un jeu</div><div class="games">${GAMES.map(G=>{
      const hasOwn=S.players.some(p=>p.photos>0);
      const dis=(G.own&&!hasOwn)||(G.min&&onPlayers().length<G.min);
      const label=G.id==="bingo"?(S.bingo?"Ouvrir ma grille":G.d):(G.own&&!hasOwn?"Ajoutez d'abord vos photos.":G.min&&onPlayers().length<G.min?`${G.min} joueurs minimum.`:G.d);
      return `<button class="game-row ${G.id==="bingo"&&S.bingo?"on":""}" ${G.id==="bingo"&&S.bingo?'data-go="bingo"':`data-host="game" data-v="${G.id}"`} ${dis?"disabled":""}><span class="ic">${G.ui?IC[G.ui]:KIT[G.icon]}</span><span class="tx"><b>${esc(G.n)}</b><small>${esc(label)}</small></span><span class="chev">${IC.chev}</span></button>`}).join("")}</div>`;
  }else{
    h+=`<div class="h3">Les jeux</div><div class="games">${GAMES.map(G=>`<div class="game-row" style="cursor:default"><span class="ic">${G.ui?IC[G.ui]:KIT[G.icon]}</span><span class="tx"><b>${esc(G.n)}</b><small>${esc(G.d)}</small></span></div>`).join("")}</div>`;
  }
  h+=`<p class="small" style="margin-top:20px;text-align:center">Jamais plus de 3 gorgées par manche. L'eau compte aussi.</p>`;
  return h;
};

/* ---------- Saisies (moi + joueurs sans téléphone sur l'écran hôte) ---------- */
const answered=()=>{
  const g=S.g,G=S.game;if(!g)return null;
  if(["whose","vm","imp","auction","trial","qdn","thermo"].includes(G)&&["vote","bid"].includes(g.step))return g.in;
  if((G==="caption"||G==="who"||G==="punch")&&g.step==="write")return g.in;
  if(G==="caption"&&g.step==="vote")return g.v;
  if(G==="who"&&g.step==="guess")return g.v;
  if(G==="punch"&&g.step==="vote")return g.v;
  return null;
};
const inputFor=pid=>{
  const g=S.g,G=S.game,ps=onPlayers();
  const A=(k,v)=>`data-act="${k}" data-v="${esc(v)}" data-pid="${esc(pid)}"`;
  if(G==="whose"&&g.step==="vote")return `<div class="pchoices">${ps.map(p=>`<button class="pchoice ${g.in[pid]===p.id?"on":""}" ${A("vote",p.id)}>${avatar(p,"sm")}<span>${esc(p.name)}</span></button>`).join("")}</div>`;
  if(G==="caption"&&g.step==="write")return g.in[pid]?`<p class="muted" style="text-align:center">Légende envoyée.</p>`:`<div class="input-send" style="margin-top:14px"><input class="field" id="cap-${esc(pid)}" maxlength="120" placeholder="Écris ta légende…" aria-label="Ta légende"><button ${A("cap","")} aria-label="Envoyer">${IC.send}</button></div>`;
  if(G==="caption"&&g.step==="vote")return `<div class="caps">${g.caps.map((c,i)=>`<button class="capt ${g.v[pid]===i?"on":""}" ${c.pid===pid?"disabled":""} ${A("capvote",i)}>${esc(c.text)}${c.pid===pid?"<small>Ta légende</small>":""}</button>`).join("")}</div>`;
  if(G==="zoom"&&g.step==="run"){
    if(pid===g.owner)return `<p class="muted" style="text-align:center">C'est toi sur la photo. Silence.</p>`;
    if(g.locked.includes(pid))return `<p class="muted" style="text-align:center">Raté. Tu ne peux plus répondre sur cette photo.</p>`;
    const b=g.buzz.includes(pid);return `<button class="btn btn-primary" style="margin-top:12px" ${A("buzz",1)} ${b?"disabled":""}>${b?"En attente…":"Répondre"}</button>`;
  }
  if((G==="who"||G==="punch")&&g.step==="write"){
    if(G==="punch"&&!g.duo.includes(pid))return pid===myKey?`<p class="muted" style="text-align:center">Les deux duellistes écrivent. Prépare ton vote.</p>`:"";
    return g.in[pid]?`<p class="muted" style="text-align:center">Réponse envoyée.</p>`:`<div class="input-send" style="margin-top:14px"><input class="field" id="cap-${esc(pid)}" maxlength="${G==="who"?160:120}" placeholder="${G==="who"?"Ta réponse, anonyme…":"Ta punchline…"}" aria-label="Ta réponse" autocomplete="off"><button ${A("cap","")} aria-label="Envoyer">${IC.send}</button></div>`;
  }
  if(G==="who"&&g.step==="guess")return `<div class="pchoices">${ps.map(p=>`<button class="pchoice ${g.v[pid]===p.id?"on":""}" ${A("guess",p.id)}>${avatar(p,"sm")}<span>${esc(p.name)}</span></button>`).join("")}</div>`;
  if(G==="punch"&&g.step==="vote"){if(g.duo.includes(pid))return pid===myKey?`<p class="muted" style="text-align:center">Les autres votent. Croise les doigts.</p>`:"";return `<div class="caps">${g.order.map((d,i)=>`<button class="capt ${g.v[pid]===i?"on":""}" ${A("pvote",i)}>${esc(g.in[d]||"(pas de réponse)")}</button>`).join("")}</div>`}
  if(G==="thermo"&&g.step==="vote")return `<div class="bids" style="grid-template-columns:repeat(6,minmax(0,1fr))">${[0,1,2,3,4,5,6,7,8,9,10].map(n=>`<button class="choice ${g.in[pid]===n?"on":""}" ${A("temp",n)}>${n}</button>`).join("")}</div>`;
  if(G==="qdn"&&g.step==="vote")return `<div class="pchoices">${ps.filter(p=>p.id!==pid).map(p=>`<button class="pchoice ${g.in[pid]===p.id?"on":""}" ${A("vote",p.id)}>${avatar(p,"sm")}<span>${esc(p.name)}</span></button>`).join("")}</div>`;
  if(G==="vm"&&g.step==="vote")return `<div class="choices"><button class="choice ${g.in[pid]==="V"?"on":""}" ${A("vote","V")}>Vrai</button><button class="choice ${g.in[pid]==="M"?"on":""}" ${A("vote","M")}>Mytho</button></div>`;
  if(G==="imp"&&g.step==="vote")return `<div class="pchoices">${ps.filter(p=>p.id!==pid).map(p=>`<button class="pchoice ${g.in[pid]===p.id?"on":""}" ${A("vote",p.id)}>${avatar(p,"sm")}<span>${esc(p.name)}</span></button>`).join("")}</div>`;
  if(G==="auction"&&g.step==="bid")return `<div class="bids">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="choice ${g.in[pid]===n?"on":""}" ${A("bid",n)}>${n}</button>`).join("")}</div>`;
  if(G==="trial"&&g.step==="vote"){if(pid===g.acc)return `<p class="muted" style="text-align:center">Tu es l'accusé. Le jury délibère.</p>`;return `<div class="choices"><button class="choice ${g.in[pid]==="A"?"on":""}" ${A("verdict","A")}>Acquitté</button><button class="choice ${g.in[pid]==="C"?"on":""}" ${A("verdict","C")}>Coupable</button></div>`}
  return "";
};
const inputs=()=>{let h=inputFor(myKey);localPlayers().forEach(p=>{const x=inputFor(p.id);if(x)h+=`<div class="local"><div class="small">${avatar(p,"sm")} Pour ${esc(p.name)}</div>${x}</div>`});return h};
const avRow=()=>{const a=answered();if(!a)return"";const g=S.g;let ps=onPlayers();if(S.game==="trial")ps=ps.filter(p=>p.id!==g.acc);if(S.game==="punch")ps=g.step==="write"?ps.filter(p=>g.duo.includes(p.id)):ps.filter(p=>!g.duo.includes(p.id));return `<div class="avrow">${ps.map(p=>avatar(p,"sm",a[p.id]!==undefined)).join("")}</div>`};
const resultBox=(ids,big,line,pillTxt,dark=false)=>`<div class="result"><div class="big">${big}</div>${ids.length?`<div class="who">${ids.map(id=>`<div class="p">${avatar(pOf(id),ids.length>2?"lg":"xl")}<div class="nm">${esc(nameOf(id))}</div>${pillTxt?`<span class="pill ${dark?"dark":""}">${esc(pillTxt)}</span>`:""}</div>`).join("")}</div>`:""}${line?`<div class="line">${line}</div>`:""}</div>`;
const bars=(cnt)=>{const max=Math.max(1,...Object.values(cnt));return `<div class="bars">${Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<div class="bar">${avatar(pOf(k),"sm")}<div class="tr"><i style="width:${n/max*100}%"></i></div><b>${n}</b></div>`).join("")}</div>`};
const tally=(obj,keys)=>{const c={};keys.forEach(k=>c[k]=0);Object.values(obj).forEach(v=>{if(v in c)c[v]++});return c};
const hostBtn=(label,cmd,cls="btn-primary")=>H_(`<button class="btn ${cls}" style="margin-top:14px" data-host="${cmd}">${label}</button>`);
const names=ids=>ids.map(k=>esc(nameOf(k))).join(", ");

/* ---------- Jeux ---------- */
const gameView=()=>{
  const g=S.g,G=S.game,meta=GAMES.find(x=>x.id===G);
  let h=top(H_(`<button class="icon-btn" data-host="menu" aria-label="Retour au menu">${IC.back}</button>`)||`<span style="width:8px"></span>`,esc(meta.n),`<span class="count">${S.round} / ${Math.max(10,Math.ceil(S.round/10)*10)}</span>${S.bingo?`<button class="icon-btn" data-go="bingo" aria-label="Ma grille de bingo" style="color:var(--accent)">${KIT.bingo}</button>`:""}`)+progress(S.round);
  if(!isHost&&!connected)h+=`<div class="banner">Connexion perdue. Reconnexion en cours…</div>`;
  if(!g)return h;
  if(g.step==="nophoto")return h+`<div class="statement"><div class="lead">Il faut vos photos pour ce jeu.</div></div>`+hostBtn("Retour au menu","menu","btn-secondary");
  const ps=onPlayers();

  if(G==="who"){
    if(g.step==="write")h+=`<div class="statement"><div class="lead">${esc(g.q)}</div></div><p class="muted" style="text-align:center;margin:10px 0 0">Réponse anonyme. Les autres devront deviner que c'est toi.</p>`+inputs()+avRow()+hostBtn("Lire les réponses","toVote");
    else if(g.step==="empty")h+=`<div class="statement"><div class="lead">Personne n'a répondu.</div></div>`+hostBtn("Question suivante","next");
    else{const cur=g.list[g.i];
      h+=`<div class="small" style="text-align:center">${esc(g.q)}</div><div class="statement" style="margin-top:10px"><div><div class="small">Réponse ${g.i+1} / ${g.list.length}</div><div class="lead" style="margin-top:8px">« ${esc(cur.text)} »</div></div></div>`;
      if(g.step==="guess")h+=`<div class="lead" style="text-align:center;margin-top:16px">Qui a écrit ça ?</div>`+inputs()+avRow()+hostBtn("Révéler l'auteur","reveal");
      else{const right=Object.entries(g.v).filter(([k,v])=>v===cur.pid&&k!==cur.pid).map(([k])=>k);const wrong=Object.entries(g.v).filter(([k,v])=>v!==cur.pid&&k!==cur.pid).map(([k])=>k);
        h+=right.length?resultBox([cur.pid],`C'était ${esc(nameOf(cur.pid))}.`,`Démasqué par ${names(right)}.${wrong.length?`<br>Se sont trompés, ${sips(2)} chacun : ${names(wrong)}.`:""}`,`Boit ${sips(2)}`):resultBox([cur.pid],`C'était ${esc(nameOf(cur.pid))}.`,`Personne ne l'a grillé.${wrong.length?` Les autres boivent 2.`:""}`,"Distribue 3",true);
        h+=hostBtn(g.i+1<g.list.length?"Réponse suivante":"Nouvelle question","nextAns");}
    }
  }
  else if(G==="punch"){
    h+=`<div class="statement"><div class="lead">${esc(g.q)}</div></div><div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-top:14px">${avatar(pOf(g.duo[0]),"lg")}<span class="h2 accent">VS</span>${avatar(pOf(g.duo[1]),"lg")}</div>`;
    if(g.step==="write")h+=inputs()+avRow()+hostBtn("Passer au vote","toVote");
    else if(g.step==="vote")h+=`<div class="lead" style="text-align:center;margin-top:14px">Vote pour la meilleure.</div>`+inputs()+avRow()+hostBtn("Résultats","reveal");
    else{const c=[0,0];Object.values(g.v).forEach(i=>c[i]++);const voters=Object.keys(g.v).length;
      const wi=c[0]===c[1]?-1:(c[0]>c[1]?0:1);
      if(wi<0)h+=resultBox(g.order,"Égalité.",g.order.map((d,i)=>`${esc(nameOf(d))} : « ${esc(g.in[d]||"rien")} » · ${c[i]} vote${c[i]>1?"s":""}`).join("<br>"),`Boit ${sips(2)}`,true);
      else{const w=g.order[wi],l=g.order[1-wi];const crush=c[1-wi]===0&&voters>1;
        h+=resultBox([w],"Punchline gagnante",`« ${esc(g.in[w]||"rien")} » · ${c[wi]} vote${c[wi]>1?"s":""}`,"Distribue 2");
        h+=resultBox([l],crush?"Humiliation totale.":"Punchline perdante",`« ${esc(g.in[l]||"rien")} » · ${c[1-wi]} vote${c[1-wi]>1?"s":""}`,`Boit ${sips(crush?3:2)}`,true);}
      h+=hostBtn("Duel suivant","next");}
  }
  else if(G==="thermo"){
    h+=`<div class="statement"><div class="lead">${esc(g.q)}</div></div>`;
    if(g.step==="vote")h+=`<p class="muted" style="text-align:center;margin:10px 0 0">0 = pas du tout · 10 = à fond. Les deux extrêmes boivent.</p>`+inputs()+avRow()+hostBtn("Révéler","reveal");
    else{const e=Object.entries(g.in).sort((a,b)=>a[1]-b[1]);
      if(!e.length)h+=`<p class="muted">Aucune réponse.</p>`;
      else{const lo=e[0][1],hi=e[e.length-1][1];const avg=(e.reduce((t,x)=>t+x[1],0)/e.length).toFixed(1);
        h+=`<div class="bars">${e.map(([k,n])=>`<div class="bar">${avatar(pOf(k),"sm")}<div class="tr"><i style="width:${n*10}%"></i></div><b>${n}</b></div>`).join("")}</div>`;
        if(lo===hi)h+=resultBox([],"Unanimité suspecte.",`Tout le monde a mis ${lo}. Tout le monde boit 1.`,"");
        else{const ext=e.filter(x=>x[1]===lo||x[1]===hi).map(x=>x[0]);h+=resultBox(ext,"Les extrêmes boivent.",`Moyenne de la bande : ${avg}`,`Boit ${sips(2)}`)}}
      h+=hostBtn("Question suivante","next");}
  }
  else if(G==="qdn"){
    h+=`<div class="statement"><div class="lead">${esc(g.q)}</div></div>`;
    if(g.step==="vote")h+=`<p class="muted" style="text-align:center;margin:10px 0 0">Vote secret. Le plus désigné boit ${sips(g.s)}.</p>`+inputs()+avRow()+hostBtn("Rendre le verdict","reveal");
    else{const cnt=tally(g.in,ps.map(p=>p.id));const max=Math.max(0,...Object.values(cnt));const top_=max?Object.keys(cnt).filter(k=>cnt[k]===max):[];
      const unan=top_.length===1&&max===ps.length-1&&ps.length>2;
      h+=top_.length?resultBox(top_,unan?"Condamné à l'unanimité.":top_.length>1?"Égalité, tous condamnés.":"Condamné.",esc(g.q),`Boit ${sips(Math.min(3,g.s+(unan?1:0)))}`):resultBox([],"Aucun vote.","","");
      h+=bars(cnt)+hostBtn("Question suivante","next");}
  }
  else if(G==="vm"){
    h+=`<div class="statement"><div class="lead">${esc(g.q)}</div></div>`;
    if(g.step==="vote")h+=inputs()+avRow()+hostBtn("Révéler","reveal");
    else{const wrong=Object.entries(g.in).filter(([k,v])=>(v==="V")!==g.ans).map(([k])=>k);
      h+=resultBox(wrong,g.ans?"Vrai.":"Mytho.",esc(g.ex),wrong.length?`Boit ${sips(2)}`:"")+(wrong.length?"":`<p class="muted" style="text-align:center">Tout le monde a trouvé. Santé : 1 gorgée pour tous.</p>`)+hostBtn("Affirmation suivante","next");}
  }
  else if(G==="caption"){
    h+=photo(g.img);
    if(g.step==="write")h+=`<div class="lead" style="text-align:center;margin-top:14px">Ta meilleure légende ?</div>`+inputs()+avRow()+hostBtn("Passer au vote","toVote");
    else if(g.step==="vote")h+=`<div class="lead" style="text-align:center;margin-top:14px">Vote pour la meilleure.</div>`+inputs()+avRow()+hostBtn("Résultats","reveal");
    else{const cnt=g.caps.map(()=>0);Object.values(g.v).forEach(i=>cnt[i]++);
      const ord=g.caps.map((c,i)=>({c,n:cnt[i]})).sort((a,b)=>b.n-a.n);
      if(ord.length){const best=ord[0].c.pid,worst=ord[ord.length-1].c.pid;
        h+=resultBox([best],"Meilleure légende",`« ${esc(ord[0].c.text)} »`,"Distribue 2");
        if(ord.length>1&&worst!==best)h+=resultBox([worst],"Pire légende",`« ${esc(ord[ord.length-1].c.text)} »`,`Boit ${sips(2)}`,true);
        h+=`<div class="caps">${ord.map(o=>`<div class="capt" style="cursor:default">${esc(o.c.text)}<small>${esc(nameOf(o.c.pid))} · ${o.n} vote${o.n>1?"s":""}</small></div>`).join("")}</div>`;
      }else h+=`<p class="muted">Aucune légende.</p>`;
      h+=hostBtn("Photo suivante","next");}
  }
  else if(G==="zoom"){
    const sc=g.step==="run"?1+g.left/20*5:1;
    h+=photo(g.img,`transform:scale(${sc.toFixed(2)});transform-origin:${g.ox}% ${g.oy}%`);
    if(g.step==="run"){
      h+=`<div class="zoombar"><div class="track"><i style="width:${g.left/20*100}%"></i></div>${IC.zoomin}</div><div class="lead" style="text-align:center;margin-top:8px">C'est qui, où et quand ?</div>`;
      if(g.buzz.length){const b=g.buzz[0];h+=resultBox([b],"Il répond à voix haute…","","",true)+H_(`<div class="row" style="margin-top:12px"><button class="btn btn-secondary" data-host="zoomKo">Faux</button><button class="btn btn-primary" data-host="zoomOk">Juste</button></div>`)}
      else h+=inputs()+hostBtn("Tout révéler","reveal","btn-ghost");
    }else{
      const who=g.owner?`Photo de ${esc(nameOf(g.owner))}`:(g.seed?"Un membre de la bande":"Photo révélée");
      h+=(g.win?resultBox([g.win],"Trouvé !",who,"Distribue 3"):resultBox([],"Personne n'a trouvé.",`${who}. Tout le monde boit 1.`,""))+(g.locked.length?`<p class="muted" style="text-align:center">Mauvaises réponses, ${sips(1)} chacun : ${names(g.locked)}.</p>`:"")+hostBtn("Photo suivante","next");
    }
  }
  else if(G==="trial"){
    if(g.img)h+=`<div class="polaroid">${photo(g.img)}<div class="cap">Pièce n°${S.round} · ${esc(nameOf(g.acc))}</div></div>`;
    h+=`<div style="display:flex;align-items:center;gap:12px;margin-top:18px">${avatar(pOf(g.acc),"lg")}<div><div class="small">Accusé</div><div class="h2">${esc(nameOf(g.acc))}</div></div></div><div class="statement" style="min-height:0;margin-top:12px;padding:20px"><div class="lead">${esc(g.txt)}</div></div>`;
    if(g.step==="plead")h+=`<p class="muted" style="text-align:center">${esc(nameOf(g.acc))} a 30 secondes pour plaider.</p>`+hostBtn("Passer au verdict","toVote");
    else if(g.step==="vote")h+=inputs()+avRow()+hostBtn("Rendre le verdict","reveal");
    else{const c=Object.values(g.in).filter(v=>v==="C").length,a=Object.values(g.in).filter(v=>v==="A").length;const guilty=c>a;
      const accusers=Object.entries(g.in).filter(([k,v])=>v==="C").map(([k])=>k);
      h+=guilty?resultBox([g.acc],"Coupable.",`${c} coupable · ${a} acquitté`,`Boit ${sips(2)}`):resultBox([g.acc],"Acquitté.",`${c} coupable · ${a} acquitté${accusers.length?`<br>Les accusateurs boivent 1 : ${names(accusers)}.`:""}`,"Blanchi",true);
      h+=hostBtn("Affaire suivante","next");}
  }
  else if(G==="imp"){
    if(g.step==="talk"||g.step==="vote"){
      const w=isHost?(SEC.words?SEC.words[myKey]||"":""):mySecret||"…";
      h+=`<div class="statement" style="display:block"><div class="small">Ton mot secret · touche pour l'afficher</div><div class="secret blur" data-go="reveal-word">${esc(w)}</div><p class="muted" style="margin:0">Un seul joueur a un mot légèrement différent, et il ne le sait pas.</p></div>`;
      localPlayers().forEach(p=>{h+=`<div class="local"><div class="small">${avatar(p,"sm")} Mot de ${esc(p.name)}, à lui montrer seul</div><div class="secret blur" style="font-size:28px" data-go="reveal-word">${esc(SEC.words?SEC.words[p.id]||"":"")}</div></div>`});
      if(g.step==="talk")h+=`<div class="card" style="margin-top:12px;display:flex;align-items:center;gap:12px">${avatar(pOf(g.first),"sm")}<div>Chacun dit un mot en rapport, à voix haute. <b>${esc(nameOf(g.first))}</b> commence.</div></div>`+hostBtn("Passer au vote","toVote");
      else h+=`<div class="lead" style="text-align:center;margin-top:16px">Qui n'a pas le même mot ?</div>`+inputs()+avRow()+hostBtn("Révéler","impReveal");
    }else{
      const cnt=tally(g.in,ps.map(p=>p.id));const max=Math.max(...Object.values(cnt));const top_=Object.keys(cnt).filter(k=>cnt[k]===max);
      const caught=top_.length===1&&top_[0]===g.und;
      h+=caught?resultBox([g.und],"Démasqué !",`Mot de la bande : <b>${esc(g.words.civ)}</b> · le sien : <b>${esc(g.words.und)}</b>`,`Boit ${sips(3)}`):resultBox([g.und],"L'imposteur s'en sort.",`Mot de la bande : <b>${esc(g.words.civ)}</b> · le sien : <b>${esc(g.words.und)}</b><br>Tous les autres boivent 2.`,"Intouchable",true);
      h+=bars(cnt)+hostBtn("Manche suivante","next");
    }
  }
  else if(G==="auction"){
    h+=`<div class="statement" style="min-height:120px"><div><div class="small">Thème</div><div class="lead" style="margin-top:6px">${esc(g.t)}</div></div></div>`;
    if(g.step==="bid")h+=`<div class="lead" style="text-align:center;margin-top:16px">Combien tu peux en citer en 30 secondes ?</div><p class="muted" style="text-align:center;margin:4px 0 0">Mise secrète. La plus haute tente sa chance.</p>`+inputs()+avRow()+hostBtn("Révéler les mises","bidReveal");
    else{
      const meWin=isMe(g.win)&&g.step!=="reveal";
      if(g.step!=="reveal")h+=resultBox([g.win],`Parie ${g.bid}.`,"Réussi : il distribue 3. Raté : il boit 3.","",true);
      if(g.step==="ready")h+=hostBtn("Lancer les 30 secondes","bidGo");
      if(g.step==="run")h+=`<div class="clock" style="margin-top:14px">${g.left}</div><p class="muted" style="text-align:center;margin:0">${g.found.length} / ${g.bid} trouvées</p>`;
      if(meWin)h+=`<p class="muted" style="text-align:center">Les réponses sont cachées sur ton écran. Les autres cochent.</p>`;
      else h+=`<div class="board">${g.a.map(([w,p],i)=>`<button class="tile ${g.found.includes(i)?"on":""}" ${g.step==="run"?`data-act="tile" data-v="${i}" data-pid="${esc(myKey)}"`:"disabled"}>${esc(w)}<small>${p} pt</small></button>`).join("")}</div>`;
      if(g.step==="run")h+=hostBtn("Stop","reveal","btn-ghost");
      if(g.step==="reveal"){const ok=g.found.length>=g.bid;h+=resultBox([g.win],ok?"Pari tenu.":"Pari raté.",`${g.found.length} / ${g.bid}`,ok?"Distribue 3":`Boit ${sips(3)}`,!ok)+hostBtn("Thème suivant","next")}
    }
  }
  else if(G==="whose"){
    h+=photo(g.img);
    if(g.step==="vote")h+=`<div class="lead" style="text-align:center;margin-top:14px">À qui est cette photo ?</div>`+inputs()+avRow()+hostBtn("Révéler","reveal");
    else{const cnt=tally(g.in,ps.map(p=>p.id));
      const right=Object.entries(g.in).filter(([k,v])=>v===g.owner&&k!==g.owner).map(([k])=>k);
      const wrong=Object.keys(g.in).filter(k=>!right.includes(k)&&k!==g.owner);
      const outed=right.length>=Math.ceil((ps.length-1)/2);
      h+=resultBox([g.owner],`C'était à ${esc(nameOf(g.owner))}.`,outed?`Démasqué : ${sips(2)}.`:"Bien caché : il distribue 2.",outed?`Boit ${sips(2)}`:"Distribue 2",!outed);
      if(wrong.length)h+=`<p class="muted" style="text-align:center">Se sont trompés, ${sips(2)} chacun : ${names(wrong)}.</p>`;
      h+=bars(cnt)+hostBtn("Photo suivante","next");}
  }
  return h;
};

/* ---------- Bingo ---------- */
const bingoView=()=>{
  const b=S.bingo;
  let h=top(`<button class="icon-btn" data-go="closeBingo" aria-label="Retour">${IC.back}</button>`,"Bingo de la nuit");
  if(!b)return h+`<p class="muted">Le bingo n'est pas lancé.</p>`;
  const grid=(pid)=>{const ev=b.grids[pid];const t=b.ticks[pid];if(!ev)return `<p class="muted">Pas de grille.</p>`;return `<div class="bingo">${ev.map((e,i)=>`<button class="bcell ${t[i]?"on":""}" data-act="btick" data-v="${i}" data-pid="${esc(pid)}">${esc(e)}</button>`).join("")}</div>`};
  h+=`<p class="muted" style="margin-top:0">Coche quand ça arrive vraiment. Chaque ligne complète : tu distribues 3.</p>`+grid(myKey);
  localPlayers().forEach(p=>{h+=`<div class="local"><div class="small">${avatar(p,"sm")} Grille de ${esc(p.name)}</div>${grid(p.id)}</div>`});
  const rank=S.players.map(p=>[p,b.lines[p.id]||0]).sort((x,y)=>y[1]-x[1]);
  h+=`<div class="h3">Classement</div><div class="plist">${rank.map(([p,n])=>`<div class="prow">${avatar(p,"sm")}<div class="nm">${esc(p.name)}</div><span class="pill ${n?"":"dark"}">${n} ligne${n>1?"s":""}</span></div>`).join("")}</div>`;
  h+=H_(`<button class="btn btn-ghost" style="margin-top:16px" data-host="bingoStop">Arrêter le bingo</button>`);
  return h;
};

/* ---------- Rendu principal ---------- */
let lastKey="";
const render=()=>{
  const app=$("#app");
  const ae=document.activeElement;const keep=ae&&ae.id&&ae.tagName==="INPUT"?{id:ae.id,val:ae.value,s:ae.selectionStart}:null;
  let html,key;
  if(screen==="home"){html=homeView();key="home"}
  else if(screen==="join"){html=joinView();key="join"}
  else if(screen==="wait"){html=waitView();key="wait"}
  else if(!S){html=`<p class="muted">Chargement…</p>`;key="load"}
  else if(view==="bingo"&&S.bingo){html=bingoView();key="bingo"}
  else if(S.game){html=gameView();key="g"+S.game+S.round+(S.g&&S.g.step)}
  else{html=lobbyView();key="lobby"}
  app.innerHTML=`<div class="${key!==lastKey?"screen":""}">${html}</div>`;
  if(key!==lastKey){lastKey=key;window.scrollTo({top:0})}
  if(keep){const el=document.getElementById(keep.id);if(el){el.value=keep.val;el.focus();try{el.setSelectionRange(keep.s,keep.s)}catch(e){}}}
  const qr=$("#qr");if(qr&&S&&S.code){try{const q=qrcode(0,"M");q.addData(location.origin+location.pathname+"?r="+S.code);q.make();qr.innerHTML=q.createSvgTag({cellSize:6,margin:1,scalable:true})}catch(e){}}
};

/* ---------- Déchiffrement du contenu de la bande (sur le téléphone de l'hôte) ---------- */
const unlock=async pw=>{
  try{
    const b64=await (await fetch("bande.enc.txt",{cache:"no-store"})).text();
    const raw=Uint8Array.from(atob(b64.trim()),c=>c.charCodeAt(0));
    const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);
    const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:raw.slice(0,16),iterations:150000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["decrypt"]);
    const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:raw.slice(16,28)},key,raw.slice(28));
    PACK=JSON.parse(new TextDecoder().decode(pt));H.mode="bande";haptic(20);toast("Dossiers de la bande débloqués",true,1800);broadcast();
  }catch(err){toast("Mauvais mot de passe",false,2000)}
};

/* ---------- Événements ---------- */
const readName=()=>{const el=$("#nm");if(el){me.name=el.value.trim().slice(0,16);ls.set("bd_name",me.name)}return me.name};
document.addEventListener("click",async e=>{
  const t=e.target.closest("[data-go],[data-host],[data-act],[data-pick]");if(!t)return;
  const go=t.dataset.go;
  if(t.dataset.pick){haptic();const v=+t.dataset.v;if(t.dataset.pick==="me"){readName();me.av=v;ls.set("bd_av",v)}else window.__locAv=v;render();return}
  if(go){
    haptic();
    if(["host","local","join","joinUrl","resume"].includes(go)){if(!readName()){$("#nm").focus();toast("Entre ton prénom",false,1500);return}}
    if(go==="host")return startHost();
    if(go==="local")return startLocal();
    if(go==="resume"){const s=ls.get("bd_host",null);if(s&&s.H)return startHost(s.H);return}
    if(go==="join"){screen="join";render();return}
    if(go==="joinUrl"){retries=0;return join(URL_ROOM)}
    if(go==="joinCode"){const c=($("#codeIn").value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length<4){toast("Code incomplet",false,1500);return}retries=0;return join(c)}
    if(go==="retry"){retries=0;return join(joinCode)}
    if(go==="home"){if(cli&&!isHost){try{cli.end(true)}catch(x){}cli=null;clearInterval(hbT)}clearTimeout(retryT);screen="home";render();return}
    if(go==="photos"){$("#fileIn").click();return}
    if(go==="copy"){try{await navigator.clipboard.writeText(location.origin+location.pathname+"?r="+S.code);toast("Lien copié",true,1400)}catch(x){toast("Copie impossible",false,1400)}return}
    if(go==="addLocal"){const n=$("#locName").value;if(!n.trim())return;hostCmd("addLocal",{name:n,av:window.__locAv||0});window.__locAv=0;return}
    if(go==="unlock"){return unlock($("#pw").value)}
    if(go==="bingo"){if(isHost&&!S.bingo)startBingo();view="bingo";render();return}
    if(go==="closeBingo"){view="game";render();return}
    if(go==="reveal-word"){t.classList.toggle("blur");return}
    return;
  }
  if(t.dataset.host&&isHost){haptic();if(t.dataset.host==="game"&&t.dataset.v==="bingo"){startBingo();view="bingo";return render()}view="game";return hostCmd(t.dataset.host,t.dataset.v)}
  if(t.dataset.act){
    const pid=t.dataset.pid;let v=t.dataset.v;const k=t.dataset.act;
    if(k==="cap"){const inp=document.getElementById("cap-"+pid);v=inp?inp.value:"";if(!v.trim())return}
    if(["capvote","bid","tile","btick","pvote","temp"].includes(k))v=+v;
    if(isHost&&pid!==myKey){haptic();const p=H.players.find(x=>x.id===pid);if(p&&p.local)act(pid,k,v)}else send(k,v);
  }
});
document.addEventListener("keydown",e=>{
  if(e.key!=="Enter"||!e.target.id)return;
  if(e.target.id.startsWith("cap-")){e.preventDefault();e.target.parentElement.querySelector("button").click()}
  if(e.target.id==="codeIn"){e.preventDefault();document.querySelector('[data-go="joinCode"]').click()}
  if(e.target.id==="pw"){e.preventDefault();document.querySelector('[data-go="unlock"]').click()}
});
document.addEventListener("input",e=>{if(e.target.id==="nm"){me.name=e.target.value.trim().slice(0,16);ls.set("bd_name",me.name)}});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&!isHost&&screen==="live"&&!connected&&joinCode){retries=0;join(joinCode)}});

render();
})();
