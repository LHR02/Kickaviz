/* Code principal du site */
Object.keys(EX).forEach(k=>Q[k].l.push(...EX[k]));
Object.keys(EX2).forEach(k=>Q[k].l.push(...EX2[k]));
Object.keys(EX3).forEach(k=>Q[k].l.push(...EX3[k]));
Object.keys(EX4).forEach(k=>Q[k].l.push(...EX4[k]));
Object.keys(EX5).forEach(k=>Q[k].l.push(...EX5[k]));
Object.keys(EX6).forEach(k=>Q[k].l.push(...EX6[k]));
Object.keys(EX7).forEach(k=>Q[k].l.push(...EX7[k]));
Object.keys(EX8).forEach(k=>Q[k].l.push(...EX8[k])); Object.keys(EX9).forEach(k=>Q[k].l.push(...EX9[k])); 

const addPF=()=>PF.push(
{c:"Défensif",q:"Ton partenaire est battu par l’adversaire. Que fais-tu ?",s:{m:[40,32,34,30],u:[[44,40]],o:[[48,36,40,34],[56,24]],b:[48,36,40,34]},k:[["couvr","couverture","aide","soutien"],["ferme","axe","angle","coupe"],["communic","parl","crie"]],a:"Aller aider ton partenaire en restant derrière lui et fermer le passage devant le but.",t:"Dès qu’un partenaire est battu, tu deviens le dernier défenseur."},
{c:"Offensif",q:"Corner pour ton équipe. Quel est ton rôle ?",s:{m:[60,32,76,30],u:[[72,28],[76,34],[70,40]],o:[[80,28],[80,34],[78,40]],b:[99,1,78,32]},k:[["rebond","second","balle","frappe"],["surface","poteau","zone","attaque"],["securite","contre","reste","derriere"]],a:"Attaquer la surface ou te placer pour le ballon qui retombe, sans oublier de protéger derrière.",t:"Sur un corner, un joueur reste toujours derrière pour protéger contre la contre-attaque."},
{c:"Sans ballon",q:"Ton coéquipier dribble sur l’aile. Comment l’aides-tu ?",s:{m:[60,32,66,38],u:[[70,52,78,46]],o:[[74,48],[66,38]],b:[70,52,78,46]},k:[["soutien","aide","option","appui","passe"],["demarqu","libre","angle","espace"],["course","appel","bouge","derriere","profondeur"]],a:"Te proposer près de lui ou courir dans l’espace libre pour lui donner une solution.",t:"Un dribbleur a toujours besoin d’une solution de passe : montre-toi."});
const addPG=()=>PG.push(
{c:"Offensif",q:"Un adversaire te presse alors que tu as le ballon en main. Que fais-tu ?",s:{m:[5,32],u:[[18,18],[18,46]],o:[[24,32],[30,20]],b:[5,32,18,18]},k:[["main","lance","relance","passe","jou"],["rapide","vite","court","immediat"],["partenaire","libre","lateral","defenseur"]],a:"Relancer vite à la main vers un partenaire libre.",t:"À la main, tu es plus rapide et plus précis qu’au pied : profite-en."},
{c:"Sans ballon",q:"Ton défenseur te redonne le ballon. Que fais-tu ?",s:{m:[5,32,8,32],u:[[16,24]],o:[[30,30,24,28]],b:[16,24]},k:[["pied","controle","touche"],["libre","solution","dispo","passe"],["calme","regard","scan","vision"]],a:"Te rendre disponible, rester calme et jouer simple.",t:"Reste proche mais pas collé : offre un angle de passe clair."});
for(const k in XQ)Q[k].l.push(...XQ[k]);
const fl=a=>a&&a.map((v,i)=>i%2?64-v:v);
const mir=(k,n)=>({n,l:Q[k].l.map(q=>({...q,s:{m:fl(q.s.m),u:q.s.u.map(fl),o:q.s.o.map(fl),b:fl(q.s.b)}}))});
Q.LG=mir("LD","Latéral gauche (LG)");Q.ALG=mir("ALD","Ailier gauche (ALG)");
const ORD=["G","D","LD","LG","MDC","M","MOC","ALD","ALG","A","BU"];
addPF();addPG();
const mqs=q=>({...q,s:{m:fl(q.s.m),u:q.s.u.map(fl),o:q.s.o.map(fl),b:fl(q.s.b)}});
SPQ.LG=SPQ.LD.map(mqs);SPQ.ALG=SPQ.ALD.map(mqs);
Object.keys(SPQ).forEach(k=>Q[k].l.push(...SPQ[k]));

const CTX=[["12’",0,0,"Début de match, rien à perdre."],["25’",1,0,"Vous avez ouvert le score : restez concentrés."],["35’",0,1,"Vous êtes menés : il faut réagir."],["58’",1,1,"Match équilibré, le prochain but peut tout changer."],["70’",2,1,"Vous menez, mais rien n’est joué."],["85’",1,0,"Vous menez d’un but : il faut tenir."],["88’",0,1,"Dernière chance : il faut égaliser."],["90+2’",1,1,"Temps additionnel : chaque ballon compte."]];
const MT=x=>`<div class="card" style="display:flex;justify-content:space-between;margin-bottom:8px"><b>${x[0]}</b><b>Nous ${x[1]} – ${x[2]} Eux</b></div><p class="mu" style="margin:0 0 8px">${x[3]}</p>`;
const LEG=`<div class="card" style="margin-top:8px"><b>Légende</b><div class="lg"><span><i style="background:#f5b301"></i>Toi : le joueur de ton poste</span><span><i style="background:#2563eb"></i>Tes coéquipiers</span><span><i style="background:#dc2626"></i>Les adversaires</span><span><i style="background:#000"></i>Le ballon</span><span><u></u>Flèche blanche pointillée : déplacement des autres joueurs</span><span><u class="s"></u>Flèche noire pleine : trajet du ballon (passe, centre, tir)</span></div><p class="mu">Les joueurs sont à leur position de départ. Tes coéquipiers portent leur poste (DC, MC, ALD…), les adversaires sont numérotés (Adv.1…). Ton équipe attaque vers la droite.</p></div>`;
const CATS=["Sans ballon","Offensif","Défensif","Contre-attaque"];
const $=s=>document.querySelector(s),app=$("#app"),dock=$("#dock"),inp=$("#ans");
const N=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const SYI={};SYN.forEach((g,i)=>g.forEach(w=>{const n=N(w);(SYI[n]=SYI[n]||[]).push(i)}));
function lev(a,b){if(Math.abs(a.length-b.length)>1)return 2;const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];}for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[a.length][b.length]}
function wm(v,tk,w){w=N(w);if(w.length<2)return false;if(w.includes(" "))return v.includes(w);
 if(w.length<=3)return tk.some(t=>t==w||(t.length<=w.length+3&&t.startsWith(w)));
 const pf=w.slice(0,Math.max(4,w.length-2));
 return tk.some(t=>t==w||t.startsWith(pf)||(t.length>=4&&w.startsWith(t.slice(0,Math.max(4,t.length-2))))||(t.length>=5&&w.length>=5&&lev(t,w)<=1))}
function idea(v,tk,g){const set=new Set();g.forEach(w=>{const n=N(w);set.add(n);(SYI[n]||[]).forEach(i=>SYN[i].forEach(x=>set.add(N(x))))});return [...set].some(w=>wm(v,tk,w))}

const E=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
let st,raf;
const load=()=>{try{return JSON.parse(localStorage.getItem("vdj")||"[]")}catch(e){return[]}};
const save=h=>{try{localStorage.setItem("vdj",JSON.stringify(h))}catch(e){}};
function svg(s){
 const all=[...s.u.map(p=>[p,"u"]),...s.o.map(p=>[p,"o"]),[s.m,"m"]].map(([p,t])=>({d:[p[0],p[1],p[2]??p[0],p[3]??p[1]],t}));
 all.forEach(a=>{const d=a.d,B=s.b;if(d[2]==d[0]&&d[3]==d[1]){if(a.t=="u"){d[2]=Math.min(96,d[0]+6);d[3]=d[1]+(B[1]-d[1])*.15}else if(a.t=="o"){d[2]=d[0]+(B[0]-d[0])*.25;d[3]=d[1]+(B[1]-d[1])*.25}else{d[2]=Math.min(96,d[0]+4)}}});
 let h=`<svg class="pitch" viewBox="0 0 100 64" role="img" aria-label="Schéma de la situation"><rect width="100" height="64" fill="#2f8f4e"/><g stroke="#fff" stroke-opacity=".7" stroke-width=".4" fill="none"><rect x=".5" y=".5" width="99" height="63"/><path d="M50 .5V63.5"/><circle cx="50" cy="32" r="7"/><rect x=".5" y="16" width="14" height="32"/><rect x="85.5" y="16" width="14" height="32"/></g><defs><marker id="ar" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4z" fill="#fff"/></marker><marker id="ab" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4z" fill="#000"/></marker></defs>`;
 all.forEach(a=>{const[d,t]=[a.d,a.t];if(d[0]!=d[2]||d[1]!=d[3])h+=`<line x1="${d[0]}" y1="${d[1]}" x2="${d[2]}" y2="${d[3]}" stroke="${t=="m"?"#f5b301":"#fff"}" stroke-width=".6" stroke-dasharray="1.6 1.2" marker-end="url(#ar)" opacity=".85"/>`});
 all.forEach(a=>{const c=a.t=="m"?"#f5b301":a.t=="u"?"#2563eb":"#dc2626";h+=`<g data-i="${a.d}"><circle r="2.3" fill="${c}" stroke="#fff" stroke-width=".5"/>${a.t=="m"?'<text y="-3.4" font-size="2.8" font-weight="700" fill="#fff" text-anchor="middle">TOI</text>':""}</g>`});
 const b=[s.b[0],s.b[1],s.b[2]??s.b[0],s.b[3]??s.b[1]];
 if(b[2]==b[0]&&b[3]==b[1]){const hd=all.reduce((m,a)=>Math.hypot(a.d[0]-b[0],a.d[1]-b[1])<Math.hypot(m.d[0]-b[0],m.d[1]-b[1])?a:m);b[2]=b[0]+hd.d[2]-hd.d[0];b[3]=b[1]+hd.d[3]-hd.d[1]}
 if(b[2]!=b[0]||b[3]!=b[1])h+=`<line x1="${b[0]}" y1="${b[1]}" x2="${b[2]}" y2="${b[3]}" stroke="#000" stroke-width=".7" marker-end="url(#ab)"/>`;
 h+=`<g data-i="${b}"><circle r="1.5" fill="#000" stroke="#fff" stroke-width=".5"/></g>`;
 return h+`</svg>`}
function play(){cancelAnimationFrame(raf);const els=[...document.querySelectorAll("[data-i]")];if(!els.length)return;const t0=performance.now(),red=matchMedia("(prefers-reduced-motion:reduce)").matches;
 (function f(n){let p=((n-t0)%4200)/4200,e=0;e=e*e*(3-2*e);els.forEach(el=>{const[x,y,tx,ty]=el.dataset.i.split(",").map(Number);el.setAttribute("transform",`translate(${x+(tx-x)*e} ${y+(ty-y)*e})`)});})(t0)}
function home(){
 dock.hidden=true;const h=load(),agg={};CATS.forEach(c=>agg[c]=[0,0]);h.forEach(r=>CATS.forEach(c=>{if(r.c[c]){agg[c][0]+=r.c[c][0];agg[c][1]+=r.c[c][1]}}));
 app.innerHTML=`<h1>Vision de jeu</h1><p class="mu">Des quiz sur des situations réelles pour lire le jeu comme un joueur de ton poste.</p><h2>Choisis ton poste</h2><div class="grid">${ORD.map(k=>[k,Q[k]]).map(([k,v])=>`<button class="pos" data-k="${k}"><b>${v.n}</b><span class="mu">10 situations</span></button>`).join("")}</div><h2>Ta progression</h2><div class="card">${h.length?CATS.map(c=>{const p=agg[c][1]?Math.round(agg[c][0]/agg[c][1]*100):0;return`<div class="row"><span>${c}</span><span class="mu">${agg[c][1]?p+" %":"–"}</span></div><div class="bar"><i style="width:${p}%"></i></div>`}).join("")+`<h2 style="margin-top:18px">Derniers quiz</h2>`+h.slice(-5).reverse().map(r=>`<div class="row"><span>${Q[r.k].n} · ${r.d}</span><b>${r.s}/20</b></div>`).join(""):`<p class="mu">Fais ton premier quiz : ta progression par type d’action apparaîtra ici.</p>`}</div>`;
 app.querySelectorAll(".pos").forEach(b=>b.onclick=()=>start(b.dataset.k));scrollTo(0,0)}
function start(k){const L=[...Q[k].l,...(k=="G"?PG:PF)].sort(()=>Math.random()-.5).map(q=>({...q,x:CTX[Math.random()*CTX.length|0]}));st={k,i:0,r:[],L};ask()}
function ask(){
 const q=st.L[st.i];dock.hidden=false;inp.value="";
 app.innerHTML=`<div class="row"><span class="tag">${q.c}</span><span class="mu">Question ${st.i+1}/10 · ${Q[st.k].n}</span></div>${MT(q.x)}${svg(q.s)}<h2 style="margin-top:8px">${q.q}</h2>${LEG}`;
 play();scrollTo(0,0);inp.focus()}
function submit(){
 const q=st.L[st.i],v=N(inp.value.trim());if(v.length<2){inp.focus();return}
 const tk=v.split(/[^a-z0-9]+/).filter(Boolean),hit=q.k.map(g=>idea(v,tk,g)),n=hit.filter(Boolean).length;
 st.r.push({a:inp.value.trim(),p:Math.round(2*n/q.k.length*2)/2,hit});
 if(++st.i<10)ask();else end()}
function end(){
 cancelAnimationFrame(raf);dock.hidden=true;const L=st.L,tot=st.r.reduce((a,r)=>a+r.p,0),c={};
 L.forEach((q,i)=>{c[q.c]=c[q.c]||[0,0];c[q.c][0]+=st.r[i].p;c[q.c][1]+=2});
 const h=load();h.push({k:st.k,s:tot,d:new Date().toLocaleDateString("fr-FR"),c});save(h.slice(-40));
 app.innerHTML=`<div class="card" style="text-align:center"><p class="mu">Ta note</p><div class="big ${tot>=14?"ok":tot<8?"ko":""}">${tot}/20</div><p>${tot==20?"Parfait, tu lis le jeu comme un pro !":tot>=14?"Très bien, il reste quelques détails à affiner.":tot>=8?"Bonne base. Lis les corrections puis recommence.":"Pas grave : les corrections ci-dessous te donnent la méthode."}</p></div>
 ${tot<20?"<h2>Corrections pour progresser</h2>":""}${L.map((q,i)=>{const r=st.r[i],miss=q.k.filter((g,j)=>!r.hit[j]).map(g=>g[0]);return`<div class="card" style="margin-top:10px"><div class="row"><span class="tag">${q.c}</span><b class="${r.p==2?"ok":"ko"}">${r.p}/2${r.bo?" · +1 bonus 🎁":""}</b></div><p><b>${q.q}</b></p><p class="mu">${q.x[0]} · Nous ${q.x[1]}–${q.x[2]}</p><p class="mu">Ta réponse : ${E(r.a)}</p>${r.p<2?`<div class="fix"><p><b>Réponse attendue :</b> ${q.a}</p><p><b>Pour la prochaine fois :</b> ${q.t}</p>${miss.length?`<p class="mu">Idées oubliées : ${miss.join(", ")}</p>`:""}</div>`:`<p class="ok">Bien vu !</p>`}</div>`}).join("")}
 <div class="row" style="margin-top:18px"><button class="btn" id="re">Rejouer</button><button class="btn o" id="hm">Accueil et progression</button></div>`;
 $("#re").onclick=()=>start(st.k);$("#hm").onclick=home;scrollTo(0,0)}
const AB={G:"GB",D:"DC",LD:"LD",LG:"LG",MDC:"MDC",M:"MC",MOC:"MOC",ALD:"ALD",ALG:"ALG",A:"AC",BU:"BU"};
const GR=[["Gardien",["G"]],["Défense",["D","LD","LG"]],["Milieu",["MDC","M","MOC"]],["Attaque",["ALD","ALG","A","BU"]]];
const LVS=[{n:"Débutant",d:"QCM + indice"},{n:"Confirmé",d:"Notation standard"},{n:"Pro",d:"Chrono, notation stricte"}];
let LV=1,tm,tl;try{const v=localStorage.getItem("vdjlv");if(v!==null)LV=+v}catch(e){}
const role=(x,y)=>{const w=y>44?"D":y<20?"G":"";if(x<9)return"GB";if(w)return x<42?"L"+w:"AL"+w;return x<38?"DC":x<52?"MDC":x<68?"MC":x<76?"MOC":"AC"};
function svg(s){
 const P=[...s.u.map(p=>[p,"u"]),...s.o.map(p=>[p,"o"]),[s.m,"m"]].map(([p,t])=>({d:[p[0],p[1],p[2]??p[0],p[3]??p[1]],t}));
 P.forEach(a=>{const d=a.d,B=s.b;if(d[2]==d[0]&&d[3]==d[1]){if(a.t=="u"){d[2]=Math.min(96,d[0]+6);d[3]=d[1]+(B[1]-d[1])*.15}else if(a.t=="o"){d[2]=d[0]+(B[0]-d[0])*.25;d[3]=d[1]+(B[1]-d[1])*.25}}});
 let h=`<svg class="pitch" viewBox="0 0 100 64" role="img" aria-label="Schéma de la situation"><rect width="100" height="64" fill="#2f8f4e"/><g stroke="#fff" stroke-opacity=".7" stroke-width=".4" fill="none"><rect x=".5" y=".5" width="99" height="63"/><path d="M50 .5V63.5"/><circle cx="50" cy="32" r="7"/><rect x=".5" y="16" width="14" height="32"/><rect x="85.5" y="16" width="14" height="32"/></g><defs><marker id="ar" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4z" fill="#fff"/></marker><marker id="ab" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4z" fill="#000"/></marker></defs>`;
 P.forEach(a=>{const d=a.d;if(a.t!="m"&&(d[0]!=d[2]||d[1]!=d[3]))h+=`<line x1="${d[0]}" y1="${d[1]}" x2="${d[2]}" y2="${d[3]}" stroke="#fff" stroke-width=".6" stroke-dasharray="1.6 1.2" marker-end="url(#ar)" opacity=".85"/>`});
 const b=s.b;if(b.length>2&&(b[0]!=b[2]||b[1]!=b[3]))h+=`<line x1="${b[0]}" y1="${b[1]}" x2="${b[2]}" y2="${b[3]}" stroke="#000" stroke-width=".8" marker-end="url(#ab)"/>`;
 let o=0;P.forEach(a=>{const x=a.d[0],y=a.d[1],c=a.t=="m"?"#f5b301":a.t=="u"?"#2563eb":"#dc2626",n=a.t=="m"?(S.lg=="en"?"YOU · ":"TOI · ")+AB[st.k]:a.t=="u"?role(x,y):(S.lg=="en"?"Opp.":"Adv.")+(++o);h+=`<circle cx="${x}" cy="${y}" r="2.3" fill="${c}" stroke="#fff" stroke-width=".5"/><text x="${x}" y="${y+5}" font-size="2.5" font-weight="700" fill="#fff" stroke="#0b3d1f" stroke-width=".5" paint-order="stroke" text-anchor="middle">${n}</text>`});
 return h+`<circle cx="${b[0]}" cy="${b[1]}" r="1.5" fill="#000" stroke="#fff" stroke-width=".5"/></svg>`}
function start(k){clearInterval(tm);const sh=a=>[...a].sort(()=>Math.random()-.5);let L;if(LV==3){const hd=q=>q.c=="Défensif"||q.c=="Contre-attaque",hq=sh(k=="G"?HQG:HQC).slice(0,k=="G"?4:5);L=sh([...hq,...sh(Q[k].l.filter(hd)).slice(0,10-hq.length)]).map(q=>({...q,x:CTX[[2,5,6,7][Math.random()*4|0]]}))}else L=sh([...sh(SPQ[k]).slice(0,2),...sh(Q[k].l.filter(q=>!SPQ[k].includes(q))).slice(0,4),...sh(k=="G"?PG:PF).slice(0,4)]).map(q=>({...q,x:CTX[Math.random()*CTX.length|0]}));st={k,i:0,r:[],L,lv:LV};ask()}
function ask(){
 const q=st.L[st.i];dock.hidden=false;inp.value="";clearInterval(tm);
 const hint=(S.hn==1||(S.hn!=2&&st.lv==0))?`<p class="hint">Indice : ta réponse contient ${q.k.length} idées.</p>`:"";
 app.innerHTML=`<div class="prog"><i style="width:${st.i*10}%"></i></div><div class="row"><span class="tag">${q.c}</span><span class="mu">Question ${st.i+1}/10 · ${LVS[st.lv].n}${st.lv>=2?` · <b id="tm">${[30,45,60][S.ct]}</b> s`:""}</span></div>${MT(q.x)}${svg(q.s)}<h2 style="margin-top:10px">${q.q}</h2>${hint}${LEG}`;
 if(st.lv>=2){tl=[30,45,60][S.ct];tm=setInterval(()=>{tl--;const e=$("#tm");if(e)e.textContent=tl;if(tl<=0)submit(true)},1000)}
 scrollTo(0,0);inp.focus()}
function submit(auto){
 const q=st.L[st.i],v=N(inp.value.trim());if(v.length<2&&auto!==true){inp.focus();return}
 clearInterval(tm);
 const tk=v.split(/[^a-z0-9]+/).filter(Boolean),hit=q.k.map(g=>idea(v,tk,g)),n=hit.filter(Boolean).length,r=n/q.k.length,f=Math.min(1,r*[1.6,1.5,1.35,1.35][st.lv]);
 let pt=Math.round(2*f*2)/2,bo=tk.length>=10&&n>=1&&pt<2;if(bo)pt=Math.min(2,pt+1);st.r.push({a:inp.value.trim()||"(pas de réponse)",p:pt,hit,bo});
 if(++st.i<10)ask();else end()}
function home(){
 clearInterval(tm);dock.hidden=true;const h=load(),agg={};CATS.forEach(c=>agg[c]=[0,0]);h.forEach(r=>CATS.forEach(c=>{if(r.c[c]){agg[c][0]+=r.c[c][0];agg[c][1]+=r.c[c][1]}}));
 app.innerHTML=`<div class="hero"><h1>Vision de jeu</h1><p>10 situations de match, une note sur 20 et des corrections pour progresser.</p></div><h2>1. Ton niveau</h2><div class="seg">${LVS.map((l,i)=>`<button data-l="${i}" class="${i==LV?"on":""}"><b>${l.n}</b><small>${l.d}</small></button>`).join("")}</div><h2>2. Ton poste</h2>${GR.map(([g,ks])=>`<div class="gl">${g}</div><div class="grid">${ks.map(k=>`<button class="pos" data-k="${k}"><span class="ab">${AB[k]}</span><b>${Q[k].n.split(" (")[0]}</b></button>`).join("")}</div>`).join("")}<h2>Ta progression</h2><div class="card">${h.length?CATS.map(c=>{const p=agg[c][1]?Math.round(agg[c][0]/agg[c][1]*100):0;return`<div class="row"><span>${c}</span><span class="mu">${agg[c][1]?p+" %":"–"}</span></div><div class="bar"><i style="width:${p}%"></i></div>`}).join("")+`<h2 style="margin-top:18px">Derniers quiz</h2>`+h.slice(-5).reverse().map(r=>`<div class="row"><span>${Q[r.k].n} · ${r.d}</span><b>${r.s}/20</b></div>`).join(""):`<p class="mu">Fais ton premier quiz : ta progression par type d’action apparaîtra ici.</p>`}</div>`;
 app.querySelectorAll(".pos").forEach(b=>b.onclick=()=>start(b.dataset.k));
 app.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{LV=+b.dataset.l;try{localStorage.setItem("vdjlv",LV)}catch(e){}app.querySelectorAll(".seg button").forEach(x=>x.classList.toggle("on",x==b))});
 scrollTo(0,0)}
const ACS=["#16a34a","#2563eb","#ea580c","#7c3aed","#dc2626","#0891b2","#db2777","#ca8a04","#0d9488","#475569","#84cc16"];
let S={fn:0,th:0,ac:0,lg:"fr",fs:1,ra:0,ct:1,hn:0,cm:0,lo:0},cur=()=>{};try{Object.assign(S,JSON.parse(localStorage.getItem("vdjs")||"{}"))}catch(e){}
const TX={fr:{title:"Kickaviz",tag:"Lis le jeu comme un pro 🔥",sub:"10 situations de match, une note sur 20 et des corrections pour progresser.",s1:"postes",s2:"situations",s3:"niveaux",cta:"Commencer",lv:"1. Ton niveau",ps:"2. Ton poste",pr:"Ta progression",last:"Derniers quiz",none:"Fais ton premier quiz : ta progression par type d’action apparaîtra ici.",lvn:["Débutant","Confirmé","Pro","Hardcore"],lvd:["QCM + indice","Notation standard","Chrono, notation stricte","Questions très dures"],grp:["Gardien","Défense","Milieu","Attaque"],ph:"Écris ta réponse ici…",ok:"Valider",q:"Question",hint:n=>`Indice : ta réponse contient ${n} idées.`,score:"Ta note",corr:"Corrections pour progresser",exp:"Réponse attendue",nxt:"Pour la prochaine fois",miss:"Idées oubliées",you:"Ta réponse",good:"Bien vu !",again:"Rejouer",home:"Accueil et progression",m:["Parfait, tu lis le jeu comme un pro !","Très bien, il reste quelques détails.","Bonne base. Lis les corrections et recommence.","Pas grave : les corrections te donnent la méthode."],set:"Paramètres",th:"Thème",tho:["Auto","Clair","Sombre","Bleu nuit","Sable"],ac:"Couleur",lg:"Langue",lgn:"Change l’interface. Les questions restent en français pour l’instant.",fs:"Taille du texte",rs:"Effacer ma progression",rsq:"Appuie encore pour confirmer",done:"Fermer"},
en:{title:"Kickaviz",tag:"Read the game like a pro 🔥",sub:"10 match situations, a score out of 20 and corrections to help you improve.",s1:"positions",s2:"situations",s3:"levels",cta:"Start",lv:"1. Your level",ps:"2. Your position",pr:"Your progress",last:"Latest quizzes",none:"Take your first quiz: your progress by action type will show here.",lvn:["Beginner","Intermediate","Pro","Hardcore"],lvd:["Hint + lenient marking","Standard marking","Timer, strict marking","Very hard questions"],grp:["Goalkeeper","Defence","Midfield","Attack"],ph:"Type your answer here…",ok:"Submit",q:"Question",hint:n=>`Hint: your answer contains ${n} ideas.`,score:"Your score",corr:"Corrections to improve",exp:"Expected answer",nxt:"Next time",miss:"Missing ideas",you:"Your answer",good:"Well spotted!",again:"Play again",home:"Home and progress",m:["Perfect, you read the game like a pro!","Very good, a few details left.","Good start. Read the corrections and try again.","No worries: the corrections show you the method."],set:"Settings",th:"Theme",tho:["Auto","Light","Dark","Navy","Sand"],ac:"Colour",lg:"Language",lgn:"Changes the interface. Quiz questions stay in French for now.",fs:"Text size",rs:"Clear my progress",rsq:"Tap again to confirm",done:"Close",cat:{"Sans ballon":"Off the ball","Offensif":"Attacking","Défensif":"Defending","Contre-attaque":"Counter-attack"}}};
const T=()=>TX[S.lg]||TX.fr;
const PN={G:"Goalkeeper",D:"Centre-back",LD:"Right-back",LG:"Left-back",MDC:"Defensive midfielder",M:"Central midfielder",MOC:"Attacking midfielder",ALD:"Right winger",ALG:"Left winger",A:"Centre-forward",BU:"Striker"};
const pn=k=>S.lg=="en"?PN[k]:Q[k].n.split(" (")[0];
const CTE=["Start of the game, nothing to lose.","You scored first: stay focused.","You are losing: time to react.","Even game, the next goal can change everything.","You lead, but nothing is decided.","You lead by one: hold on.","Last chance: you need an equaliser.","Stoppage time: every ball counts."];
const MT2=x=>`<div class="score"><b>${x[0]}</b><b>${S.lg=="en"?"Us":"Nous"} ${x[1]} – ${x[2]} ${S.lg=="en"?"Them":"Eux"}</b></div><p class="mu" style="margin:0 0 8px">${S.lg=="en"?CTE[CTX.indexOf(x)]:x[3]}</p>`;
const LGD={fr:["Légende","Toi : le joueur de ton poste","Tes coéquipiers","Les adversaires","Le ballon","Flèche blanche pointillée : déplacement des autres joueurs","Flèche noire pleine : trajet du ballon","Joueurs à leur position de départ. Tes coéquipiers portent leur poste, les adversaires sont numérotés. Ton équipe attaque vers la droite."],en:["Legend","You: the player in your position","Your teammates","Opponents","The ball","Dashed white arrow: movement of other players","Solid black arrow: path of the ball","Players are shown at their starting position. Teammates show their position, opponents are numbered. Your team attacks to the right."]};
const LG2=()=>{const l=LGD[S.lg]||LGD.fr;return `<div class="card" style="margin-top:8px"><b>${l[0]}</b><div class="lg"><span><i style="background:#f5b301"></i>${l[1]}</span><span><i style="background:#2563eb"></i>${l[2]}</span><span><i style="background:#dc2626"></i>${l[3]}</span><span><i style="background:#000"></i>${l[4]}</span><span><u></u>${l[5]}</span><span><u class="s"></u>${l[6]}</span></div><p class="mu">${l[7]}</p></div>`};
function apply(){const r=document.documentElement;if(S.th==0)r.removeAttribute("data-theme");else r.dataset.theme=["","light","dark","navy","sand"][S.th];r.style.setProperty("--ac",ACS[S.ac]);r.style.setProperty("--ac2","#fff");document.body.style.fontSize=[15,16,18][S.fs]+"px";document.body.style.fontFamily=["","Georgia,serif","ui-monospace,Menlo,monospace"][S.fn||0];r.lang=S.lg;r.toggleAttribute("data-calm",!!S.cm);try{localStorage.setItem("vdjs",JSON.stringify(S))}catch(e){}}
function ask(){
 cur=ask;const q=st.L[st.i],t=T();dock.hidden=false;inp.value="";inp.placeholder=t.ph;$("#go").textContent=t.ok;clearInterval(tm);
 const hint=(S.hn==1||(S.hn!=2&&st.lv==0))?`<p class="hint">💡 ${t.hint(q.k.length)}</p>`:"";
 app.innerHTML=`<div class="prog"><i style="width:${st.i*10}%"></i></div><div class="row"><span class="tag">${t.cat?t.cat[q.c]:q.c}</span><span class="mu">${t.q} ${st.i+1}/10 · ${t.lvn[st.lv]}${st.lv>=2?` · ⏱ <b id="tm">${[30,45,60][S.ct]}</b> s`:""}</span></div>${MT2(q.x)}${svg(q.s)}<h2 style="margin-top:10px">${q.q}</h2>${hint}${LG2()}`;
 if(st.lv>=2){tl=[30,45,60][S.ct];tm=setInterval(()=>{tl--;const e=$("#tm");if(e)e.textContent=tl;if(tl<=0)submit(true)},1000)}
 scrollTo(0,0);inp.focus()}
function end(){
 clearInterval(tm);const L=st.L,tot=st.r.reduce((a,r)=>a+r.p,0),c={};
 L.forEach((q,i)=>{c[q.c]=c[q.c]||[0,0];c[q.c][0]+=st.r[i].p;c[q.c][1]+=2});
 const h=load();h.push({k:st.k,s:tot,d:new Date().toLocaleDateString(S.lg=="en"?"en-GB":"fr-FR"),c});save(h.slice(-40));renderEnd()}
function renderEnd(){
 cur=renderEnd;dock.hidden=true;const t=T(),L=st.L,tot=st.r.reduce((a,r)=>a+r.p,0),m=tot==20?0:tot>=14?1:tot>=8?2:3;
 app.innerHTML=`<div class="card" style="text-align:center"><p class="mu">${t.score}</p><div class="ring" style="background:conic-gradient(var(--ac) ${tot*5}%,var(--bd) 0)"><div><span class="big ${tot>=14?"ok":tot<8?"ko":""}">${tot}<small style="font-size:1.1rem">/20</small></span></div></div><p>${t.m[m]}</p></div>${tot<20?`<h2>${t.corr}</h2>`:""}${L.map((q,i)=>{const r=st.r[i],miss=q.k.filter((g,j)=>!r.hit[j]).map(g=>g[0]);return`<div class="card" style="margin-top:10px"><div class="row"><span class="tag">${t.cat?t.cat[q.c]:q.c}</span><b class="${r.p==2?"ok":"ko"}">${r.p}/2${r.bo?" · +1 bonus 🎁":""}</b></div><p><b>${q.q}</b></p><p class="mu">${q.x[0]} · ${q.x[1]}–${q.x[2]}</p><p class="mu">${t.you} : ${E(r.a)}</p>${r.p<2?`<div class="fix"><p><b>${t.exp} :</b> ${q.a}</p><p><b>${t.nxt} :</b> ${q.t}</p>${miss.length?`<p class="mu">${t.miss} : ${miss.join(", ")}</p>`:""}</div>`:`<p class="ok">${t.good}</p>`}</div>`}).join("")}<div class="row" style="margin-top:18px"><button class="btn" id="re">${t.again}</button><button class="btn o" id="hm">${t.home}</button></div>`;
 $("#re").onclick=()=>start(st.k);$("#hm").onclick=home;scrollTo(0,0)}
function home(){
 cur=home;clearInterval(tm);dock.hidden=true;const t=T(),h=load(),agg={};CATS.forEach(c=>agg[c]=[0,0]);h.forEach(r=>CATS.forEach(c=>{if(r.c[c]){agg[c][0]+=r.c[c][0];agg[c][1]+=r.c[c][1]}}));
 const ic=["🧤","🛡️","🧠","🎯"];
 app.innerHTML=`<section class="hero"><div class="ball">⚽</div><h1>${t.title}</h1><p class="tg">${t.tag}</p><p>${t.sub}</p><div class="chips"><span><b>11</b> ${t.s1}</span><span><b>${Math.floor(Object.values(Q).reduce((a,v)=>a+v.l.length,0)/10)*10}+</b> ${t.s2}</span><span><b>4</b> ${t.s3}</span></div><button class="cta" id="cta">${t.cta} ▸</button></section><h2>${t.lv}</h2><div class="seg">${t.lvn.map((n,i)=>`<button data-l="${i}" class="${i==LV?"on":""}"><b>${n}</b><small>${t.lvd[i]}</small></button>`).join("")}</div><h2 id="poste">${t.ps}</h2>${GR.map(([g,ks],gi)=>`<div class="gl">${ic[gi]} ${t.grp[gi]}</div><div class="grid">${ks.map(k=>`<button class="pos" data-k="${k}"><span class="ab">${AB[k]}</span><b>${pn(k)}</b></button>`).join("")}</div>`).join("")}<h2>${t.pr}</h2><div class="card">${h.length?CATS.map(c=>{const p=agg[c][1]?Math.round(agg[c][0]/agg[c][1]*100):0;return`<div class="row"><span>${t.cat?t.cat[c]:c}</span><span class="mu">${agg[c][1]?p+" %":"–"}</span></div><div class="bar"><i style="width:${p}%"></i></div>`}).join("")+`<h2 style="margin-top:18px">${t.last}</h2>`+h.slice(-5).reverse().map(r=>`<div class="row"><span>${pn(r.k)} · ${r.d}</span><b>${r.s}/20</b></div>`).join(""):`<p class="mu">${t.none}</p>`}</div>`;
 app.querySelectorAll(".pos").forEach(b=>b.onclick=()=>start(b.dataset.k));
 app.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{LV=+b.dataset.l;try{localStorage.setItem("vdjlv",LV)}catch(e){}app.querySelectorAll(".seg button").forEach(x=>x.classList.toggle("on",x==b))});
 $("#cta").onclick=()=>$("#poste").scrollIntoView({behavior:"smooth"});scrollTo(0,0)}
function openSet(){
 const t=T(),sh=$("#sheet"),en=S.lg=="en",row=(a,lab,o,c)=>`<b>${lab}</b><div class="opt">${o.map((x,i)=>`<button data-${a}="${i}" class="${c==i?"on":""}">${x}</button>`).join("")}</div>`;sh.hidden=false;
 sh.innerHTML=`<div><div class="row"><h2 style="margin:0">⚙️ ${t.set}</h2><button class="btn o" id="cl">${t.done}</button></div><b>${t.th}</b><div class="opt">${t.tho.map((x,i)=>`<button data-th="${i}" class="${S.th==i?"on":""}">${x}</button>`).join("")}</div><b>${t.ac}</b><div class="opt">${ACS.map((c,i)=>`<button class="sw ${S.ac==i?"on":""}" data-ac="${i}" style="background:${c}" aria-label="${c}"></button>`).join("")}</div><b>${t.lg}</b><div class="opt"><button data-lg="fr" class="${S.lg=="fr"?"on":""}">Français</button><button data-lg="en" class="${S.lg=="en"?"on":""}">English</button></div><p class="mu" style="margin-top:-8px">${t.lgn}</p><b>${t.fs}</b><div class="opt">${["A","A+","A++"].map((x,i)=>`<button data-fs="${i}" class="${S.fs==i?"on":""}">${x}</button>`).join("")}</div>${row("ra",en?"Revealed player animation":"Animation du joueur révélé",en?["Full","Short","None"]:["Complète","Courte","Aucune"],S.ra)}${row("qm",en?"Answer mode":"Mode de réponse",en?["Auto","Write","Multiple choice"]:["Auto","Écrire","QCM"],S.qm||0)}${row("ct",en?"Pro level timer":"Chrono du niveau Pro",["30 s","45 s","60 s"],S.ct)}${row("hn",en?"Hint (number of ideas)":"Indice (nombre d’idées)",en?["Auto","Always","Never"]:["Auto","Toujours","Jamais"],S.hn)}${row("lo",en?"Diagram legend":"Légende du schéma",en?["Closed","Open"]:["Fermée","Ouverte"],S.lo)}${row("cm",en?"App animations":"Animations de l’appli",en?["Normal","Reduced"]:["Normales","Réduites"],S.cm)}<button class="btn o" id="bk">💾 Sauvegarde / restauration</button> ${row("fn","Police",["Normale","Classique","Technique"],S.fn||0)}<button class="btn o" id="rs">${t.rs}</button></div>`;
 const set=(a,f)=>sh.querySelectorAll("[data-"+a+"]").forEach(b=>b.onclick=()=>{f(b.dataset[a]);apply();openSet()});
 set("th",v=>S.th=+v);set("ac",v=>S.ac=+v);set("lg",v=>S.lg=v);set("fs",v=>S.fs=+v);set("ra",v=>S.ra=+v);set("ct",v=>S.ct=+v);set("hn",v=>S.hn=+v);set("lo",v=>S.lo=+v);set("cm",v=>S.cm=+v);set("fn",v=>S.fn=+v);set("qm",v=>S.qm=+v);
 sh.onclick=e=>{if(e.target===sh)closeSet()};$("#cl").onclick=closeSet;$("#bk").onclick=openBk;
 $("#rs").onclick=e=>{const b=e.target;if(!b.dataset.a){b.dataset.a=1;b.textContent=t.rsq;return}try{localStorage.removeItem("vdj");localStorage.removeItem("vdjp")}catch(x){}location.reload()}}
function closeSet(){$("#sheet").hidden=true;cur()}
Object.assign(TX.fr,{tag:"Entre sur le terrain ⚡",pick:"2. Place-toi sur le terrain",picks:"Touche ton poste sur le terrain",ko:"Coup d’envoi",leg:"Légende du schéma",tier:["Bronze","Argent","Or","Légende"],share:"Partager ma carte",shtxt:(s,p)=>`J’ai eu ${s}/20 au quiz Kickaviz en tant que ${p} !`});
Object.assign(TX.en,{tag:"Step onto the pitch ⚡",pick:"2. Take your place on the pitch",picks:"Tap your position on the pitch",ko:"Kick off",leg:"Diagram legend",tier:["Bronze","Silver","Gold","Legend"],share:"Share my card",shtxt:(s,p)=>`I scored ${s}/20 on the Kickaviz quiz as ${p}!`});
const POS={G:[50,91],LG:[13,74],D:[50,77],LD:[87,74],MDC:[50,60],M:[50,46],MOC:[50,32],ALG:[13,26],ALD:[87,26],A:[30,12],BU:[70,12]};let PK=null;
function home(){
 cur=home;clearInterval(tm);dock.hidden=true;const t=T(),h=load(),agg={};CATS.forEach(c=>agg[c]=[0,0]);h.forEach(r=>CATS.forEach(c=>{if(r.c[c]){agg[c][0]+=r.c[c][0];agg[c][1]+=r.c[c][1]}}));
 app.innerHTML=`<section class="hero"><div class="ball">⚽</div><h1>${t.title}</h1><p class="tg">${t.tag}</p><p>${t.sub}</p><div class="chips"><span><b>11</b> ${t.s1}</span><span><b>${Math.floor(Object.values(Q).reduce((a,v)=>a+v.l.length,0)/10)*10}+</b> ${t.s2}</span><span><b>4</b> ${t.s3}</span></div><button class="cta" id="cta">${t.cta} ▸</button></section><h2>${t.lv}</h2><div class="seg">${t.lvn.map((n,i)=>`<button data-l="${i}" class="${i==LV?"on":""}"><b>${n}</b><small>${t.lvd[i]}</small></button>`).join("")}</div><h2 id="poste">${t.pick}</h2><div class="tac">${ORD.map(k=>`<button class="dot${PK==k?" on":""}" data-k="${k}" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${AB[k]}</button>`).join("")}</div><div class="card selbar"><b id="sn">${PK?pn(PK):t.picks}</b><button class="btn" id="ko" ${PK?"":"disabled"}>${t.ko} ▸</button></div><h2>${t.pr}</h2><div class="card">${h.length?CATS.map(c=>{const p=agg[c][1]?Math.round(agg[c][0]/agg[c][1]*100):0;return`<div class="row"><span>${t.cat?t.cat[c]:c}</span><span class="mu">${agg[c][1]?p+" %":"–"}</span></div><div class="bar"><i style="width:${p}%"></i></div>`}).join("")+`<h2 style="margin-top:18px">${t.last}</h2>`+h.slice(-5).reverse().map(r=>`<div class="row"><span>${pn(r.k)} · ${r.d}</span><b>${r.s}/20</b></div>`).join(""):`<p class="mu">${t.none}</p>`}</div>`;
 app.querySelectorAll(".dot").forEach(b=>b.onclick=()=>{PK=b.dataset.k;app.querySelectorAll(".dot").forEach(x=>x.classList.toggle("on",x==b));$("#sn").textContent=pn(PK);$("#ko").disabled=false});
 $("#ko").onclick=()=>{if(PK)start(PK)};
 app.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{LV=+b.dataset.l;try{localStorage.setItem("vdjlv",LV)}catch(e){}app.querySelectorAll(".seg button").forEach(x=>x.classList.toggle("on",x==b))});
 $("#cta").onclick=()=>$("#poste").scrollIntoView({behavior:"smooth"});scrollTo(0,0)}
function ask(){
 cur=ask;const q=st.L[st.i],t=T();dock.hidden=false;inp.value="";inp.placeholder=t.ph;$("#go").textContent=t.ok;clearInterval(tm);
 const bar=st.L.map((_,i)=>`<i class="${i<st.i?(st.r[i].p>=2?"g":st.r[i].p>0?"o":"r"):i==st.i?"c":""}"></i>`).join(""),hint=(S.hn==1||(S.hn!=2&&st.lv==0))?`<p class="hint" style="margin:10px 0 0">💡 ${t.hint(q.k.length)}</p>`:"";
 app.innerHTML=`${MT2(q.x)}<div class="tl">${bar}</div><div class="row"><span class="tag">${t.cat?t.cat[q.c]:q.c}</span><span class="mu">${t.q} ${st.i+1}/10 · ${pn(st.k)}${st.lv>=2?` · ⏱ <b id="tm">${[30,45,60][S.ct]}</b> s`:""}</span></div>${svg(q.s)}<div class="qc"><h2 style="margin:0">${q.q}</h2>${hint}</div><details ${S.lo?"open":""} style="margin-top:12px"><summary class="mu">ℹ️ ${t.leg}</summary>${LG2()}</details>`;
 if(st.lv>=2){tl=[30,45,60][S.ct];tm=setInterval(()=>{tl--;const e=$("#tm");if(e)e.textContent=tl;if(tl<=0)submit(true)},1000)}
 qcmUI(q);scrollTo(0,0);inp.focus();
 const sk=streakNow();if(sk>=2){const tg=app.querySelector(".row .tag");if(tg)tg.insertAdjacentHTML("afterend",`<span class="combo">🔥 Série ×${sk}</span>`)}
 if(st.i>0){const p=st.r[st.i-1].p;toast(sk>=3?`🔥 ${sk} d'affilée ! Inarrêtable`:p>=2?pick(OKS):p>0?pick(MIDS):pick(KOS))}}
function renderEnd(){
 cur=renderEnd;dock.hidden=true;const t=T(),L=st.L,tot=st.r.reduce((a,r)=>a+r.p,0),m=tot==20?0:tot>=14?1:tot>=8?2:3,ix=st.pc.ix,ca={};
 L.forEach((q,i)=>{ca[q.c]=ca[q.c]||[0,0];ca[q.c][0]+=st.r[i].p;ca[q.c][1]+=2});
 app.innerHTML=`<div class="pc ${["b","s","","l"][ix]}"><div class="ps">${t.tier[ix].toUpperCase()} · ${AB[st.k]}</div><div style="font-size:2.6rem">${st.pc.f}</div><div class="rt" style="font-size:1.7rem;line-height:1.1">${st.pc.n}</div><div class="ps">${tot}/20</div><div class="st">${CATS.map(c=>ca[c]?`<span><b>${Math.round(ca[c][0]/ca[c][1]*99)}</b>${t.cat?t.cat[c]:c}</span>`:"").join("")}</div></div><p style="text-align:center">${t.m[m]}</p><div class="card" style="text-align:center"><b>⚽ +${st.rw} ${S.lg=="en"?"balls":"ballons"}</b><br><span class="mu">${S.lg=="en"?"Balance":"Solde"} : ${P.coins} ⚽</span><p><button class="btn o" id="shb">🛒 ${S.lg=="en"?"Shop":"Boutique"}</button></p></div>${st.cap?`<div class="card" style="text-align:center"><b>🔒 ${t.lvn[st.lv]} : carte plafonnée à ${t.tier[st.pc.ix]}</b><br><span class="mu">Monte de niveau pour viser des cartes plus rares (Légende = niveau Pro).</span></div>`:""}${st.pl||st.up?`<div class="card" style="text-align:center"><b>${st.pl?"🎯 Ton niveau de départ : ":st.up>0?"📈 Niveau supérieur : ":"📉 On ajuste ton niveau : "}${t.lvn[P.lv]}</b>${st.pl?`<p><button class="btn" onclick="tabMe()">⭐ Voir ma carte</button></p>`:""}</div>`:""}${true?`<div style="text-align:center"><button class="btn o" id="sh">${t.share}</button></div>`:""}${tot<20?`<h2>${t.corr}</h2>`:""}${L.map((q,i)=>{const r=st.r[i],miss=q.k.filter((g,j)=>!r.hit[j]).map(g=>g[0]);return`<div class="card" style="margin-top:10px"><div class="row"><span class="tag">${t.cat?t.cat[q.c]:q.c}</span><b class="${r.p==2?"ok":"ko"}">${r.p}/2${r.bo?" · +1 bonus 🎁":""}</b></div><p><b>${q.q}</b></p><p class="mu">${q.x[0]} · ${q.x[1]}–${q.x[2]}</p><p class="mu">${t.you} : ${E(r.a)}</p>${r.p<2?`<div class="fix"><p><b>${t.exp} :</b> ${q.a}</p><p><b>${t.nxt} :</b> ${q.t}</p>${miss.length?`<p class="mu">${t.miss} : ${miss.join(", ")}</p>`:""}</div>`:`<p class="ok">${t.good}</p>`}</div>`}).join("")}<div class="row" style="margin-top:18px"><button class="btn" id="re">${t.again}</button><button class="btn o" id="hm">${t.home}</button></div>`;
 const sh2=$("#shb");if(sh2)sh2.onclick=tabShop;const sb=$("#sh");if(sb)sb.onclick=()=>shareCard(tot);
 $("#re").onclick=()=>start(st.k);$("#hm").onclick=home;scrollTo(0,0)}
let P={pos:null,lv:1,lg:4,done:false,cards:[],ses:[],tm:20,tl:null,sh:0,coins:0,codes:[]};try{Object.assign(P,JSON.parse(localStorage.getItem("vdjp")||"{}"))}catch(e){}
const psave=()=>{try{localStorage.setItem("vdjp",JSON.stringify(P))}catch(e){}};

const day=()=>new Date().toISOString().slice(0,10);
const grp=k=>k=="G"?"G":["D","LD","LG"].includes(k)?"D":["MDC","M","MOC"].includes(k)?"M":"A";
const PREF={G:[11,12,7,5,9,6,15,0],D:[0,3,4,5,7,13,10,6],M:[2,10,1,8,9,15,0,5],A:[0,7,14,1,3,13,8,15]};
const WU="Mobilité des chevilles, hanches et épaules, footing léger, montées de genoux.",CD="Étirements des jambes (ischios, quadriceps, mollets) et respiration lente.";
function mkSes(){const l=P.tl??P.lv,mn=P.tm,w=mn<=15?3:5;let c=mn<=15?2:4,r=mn-w-c;const L=PREF[grp(P.pos||"M")],o=(new Date().getDate()+P.sh)%L.length,out=[];for(let i=0;i<L.length&&r>=5;i++){const e=EXS[L[(o+i)%L.length]],m=e.m[l];if(m<=r){out.push({e,m,l});r-=m}}c+=r;return{w,c,out}}
function streak(){const Z=new Set(P.ses);let d=new Date(),n=0;if(!Z.has(day()))d.setDate(d.getDate()-1);while(Z.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n}
function tabTrain(){
 cur=tabTrain;dock.hidden=true;const l=P.tl??P.lv,s=mkSes(),t=T(),dn=P.ses.includes(day()),sk=streak();
 app.innerHTML=`<h2 style="margin-top:6px">💪 Entraînement physique</h2><p class="mu">Séance adaptée à ton poste (${pn(P.pos||"M")}) et à ton niveau.</p><div class="card"><b>⏱ Temps disponible aujourd’hui</b><div class="opt">${[10,15,20,30,45,60].map(m=>`<button data-m="${m}" class="${P.tm==m?"on":""}">${m} min</button>`).join("")}</div><b>Niveau</b><div class="opt">${t.lvn.slice(0,3).map((n,i)=>`<button data-tl="${i}" class="${l==i?"on":""}">${n}</button>`).join("")}</div><p class="mu" style="margin:0">🔥 Série : ${sk} jour${sk>1?"s":""} · ${P.ses.length} séance${P.ses.length>1?"s":""}</p></div><h2>Ta séance du jour</h2><div class="ex"><b>🔥 Échauffement · ${s.w} min</b><p>${WU}</p></div>${s.out.map(o=>`<div class="ex"><b>${o.e.n} · ${o.m} min</b><p>${o.e.d[o.l]}</p></div>`).join("")}<div class="ex"><b>🧘 Retour au calme · ${s.c} min</b><p>${CD}</p></div><div class="row" style="margin-top:14px"><button class="btn" id="fin" ${dn?"disabled":""}>${dn?"Séance validée ✅":"Séance terminée ✅"}</button><button class="btn o" id="shf">🔀 Autres exercices</button></div><p class="mu">Chaque séance validée fait monter ta stat Physique sur ta carte.</p>`;
 app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{P.tm=+b.dataset.m;psave();tabTrain()});
 app.querySelectorAll("[data-tl]").forEach(b=>b.onclick=()=>{P.tl=+b.dataset.tl;psave();tabTrain()});
 $("#shf").onclick=()=>{P.sh++;psave();tabTrain()};
 $("#fin").onclick=()=>{P.ses.push(day());P.ses=P.ses.slice(-120);psave();tabTrain()};scrollTo(0,0)}
function tabCards(){
 cur=tabCards;dock.hidden=true;const best={},t=T();P.cards.forEach(c=>{if(!best[c.k]||c.s>best[c.k].s)best[c.k]=c});const cl=["b","s","","l"];
 app.innerHTML=`<h2 style="margin-top:6px">🃏 Mes cartes</h2><p class="mu">Chaque quiz te donne une carte. Débloque les 11 postes et monte en rareté !</p><p><b>${Object.keys(best).length}/11</b> postes · <b>${P.cards.length}</b> cartes</p><div class="alb">${ORD.map(k=>{const c=best[k];return c?`<div class="mc ${cl[c.ix]}"><b>${AB[k]}</b><span>${c.s}/20</span><small>${t.tier[c.ix]}</small></div>`:`<div class="mc lk"><b>${AB[k]}</b><span>🔒</span></div>`}).join("")}</div><h2>Dernières cartes</h2><div class="alb">${P.cards.slice(-6).reverse().map(c=>`<div class="mc ${cl[c.ix]}"><b>${AB[c.k]}</b><span>${c.s}/20</span><small>${c.d.slice(5)}</small></div>`).join("")||`<p class="mu">Aucune carte pour l’instant.</p>`}</div>`;scrollTo(0,0)}
const REQ=[.35,.42,.5,.57,.64,.71,.78,.85,.92],LGN=["DÉP","R3","R2","R1","N3","N2","N1","D2","D1"],LGF=["Départemental","Régional 3","Régional 2","Régional 1","National 3","National 2","National 1","Ligue 2 (D2)","Ligue 1 (D1)"],SL=["Sans ballon","Offensif","Défensif","Contre-att.","Physique"];
const sc=(p,i)=>Math.max(30,Math.min(99,Math.round(55+(p-REQ[i])*110)));
function calc(i){const h=load().slice(-20),a={};CATS.forEach(c=>a[c]=[0,0]);h.forEach(r=>CATS.forEach(c=>{if(r.c[c]){a[c][0]+=r.c[c][0];a[c][1]+=r.c[c][1]}}));const n=P.ses.filter(d=>Date.now()-new Date(d)<12096e5).length,ps=CATS.map(c=>a[c][1]?a[c][0]/a[c][1]:.3).concat([P.ph!=null?.6*P.ph+.4*Math.min(1,.2+n/8*.8):Math.min(1,.2+n/8*.8)]),v=ps.map(p=>sc(p,i));return{v,G:Math.round(v.reduce((x,y)=>x+y,0)/5)}}
function tabMe(){
 cur=tabMe;dock.hidden=true;const t=T(),{v,G}=calc(P.lg),ix=G>=85?3:G>=70?2:G>=55?1:0,h=load().slice(-10);
 app.innerHTML=`<h2 style="margin-top:6px">⭐ Ma carte</h2><p class="mu">Choisis ta ligue : tes stats sont calculées par rapport au niveau de cette ligue.</p><div class="opt">${LGN.map((n,i)=>`<button data-g="${i}" class="${P.lg==i?"on":""}">${n}</button>`).join("")}</div><p class="mu" style="margin-top:-8px">${LGF[P.lg]}</p><div class="pc ${["b","s","","l"][ix]}"><div class="ps">${t.tier[ix].toUpperCase()} · ${LGN[P.lg]}</div><div class="rt">${G}<small style="font-size:1.1rem"> G</small></div><div class="ps">${AB[P.pos||"M"]} · ${pn(P.pos||"M")}</div><div class="st">${v.map((x,i)=>`<span><b>${x}</b>${SL[i]}</span>`).join("")}</div></div><h2>📈 Suivi de ton niveau</h2><div class="card"><p style="margin:0">Niveau actuel : <b>${t.lvn[P.lv]}</b></p><div class="bars">${h.map(r=>`<i style="height:${Math.max(4,r.s*5)}%" title="${r.s}/20"></i>`).join("")}</div><p class="mu" style="margin:0 0 10px">${h.length?"Tes "+h.length+" derniers quiz (note sur 20)":"Pas encore de quiz."} · ${P.ses.length} séance(s) physique(s)</p><button class="btn o" id="rt">🎯 Refaire le quiz de placement</button></div>`;
 app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{P.lg=+b.dataset.g;psave();tabMe()});
 $("#rt").onclick=()=>{PK=P.pos;start(PK);st.pl=true;st.lv=1;ask()};scrollTo(0,0)}
const tacH=()=>ORD.map(k=>`<button class="dot${PK==k?" on":""}" data-k="${k}" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${AB[k]}</button>`).join("");
function onboard(){
 cur=onboard;dock.hidden=true;
 app.innerHTML=`<section class="hero"><div class="ball">⚽</div><h1>Bienvenue !</h1><p class="tg">Commençons par ton niveau</p><p>Choisis ton poste, puis passe un quiz de placement de 10 situations. On règle ensuite tes entraînements, ta carte et ton niveau.</p></section><h2>Ton poste</h2><div class="tac">${tacH()}</div><div class="card selbar"><b id="sn">${PK?pn(PK):"Touche ton poste sur le terrain"}</b><button class="btn" id="ko" ${PK?"":"disabled"}>Quiz de placement ▸</button></div>`;
 app.querySelectorAll(".dot").forEach(b=>b.onclick=()=>{PK=b.dataset.k;app.querySelectorAll(".dot").forEach(x=>x.classList.toggle("on",x==b));$("#sn").textContent=pn(PK);$("#ko").disabled=false});
 $("#ko").onclick=()=>{if(PK){P.pos=PK;psave();start(PK);st.pl=true;st.lv=1;ask()}};scrollTo(0,0)}
function end(){
 clearInterval(tm);const L=st.L,tot=st.r.reduce((a,r)=>a+r.p,0),c={};
 L.forEach((q,i)=>{c[q.c]=c[q.c]||[0,0];c[q.c][0]+=st.r[i].p;c[q.c][1]+=2});
 const h=load();h.push({k:st.k,s:tot,d:new Date().toLocaleDateString(S.lg=="en"?"en-GB":"fr-FR"),c});save(h.slice(-40));
 const raw=tot>=19?3:tot>=15?2:tot>=10?1:0,ix2=Math.min(raw,[1,2,3,3][st.lv??1]),ck=Math.random()<.3?ORD.filter(x=>x!=st.k)[Math.random()*(ORD.length-1)|0]:st.k,pp=drawP(ck,ix2);st.cap=raw>ix2;st.pc=pp;st.ck=ck;P.cards.push({k:ck,s:tot,ix:pp.ix,d:day(),p:pp.n+" "+pp.f});P.cards=P.cards.slice(-300);st.up=0;
 if(st.pl){P.lv=tot<9?0:tot<15?1:2;P.lg=Math.min(8,Math.round(tot/20*8));P.done=true;P.pos=st.k;LV=P.lv}
 else if(h.length>=3){const a=h.slice(-3).reduce((x,r)=>x+r.s,0)/3;if(a>=16&&P.lv<2){P.lv++;st.up=1}else if(a<8&&P.lv>0){P.lv--;st.up=-1}}
 const bs=bestStreak(),sb=bs>=3?(bs-2)*5:0,rw=[10,50,100,200][ix2]+sb;P.coins=(P.coins||0)+rw;st.rw=rw;psave();renderEnd();if(sb)setTimeout(()=>toast(`🔥 Série de ${bs} : +${sb} Ballons bonus`),900);if(ck!=st.k)setTimeout(()=>toast(`🎁 Bonus : carte d’un autre poste (${pn(ck)}) !`),sb?3800:900);if(S.ra!=2){const k0=st.k;st.k=ck;try{packAnim()}finally{st.k=k0}}}
function hl(){const i=[tabTrain,home,tabCards,tabMe].indexOf(cur);document.querySelectorAll("#nav button").forEach((b,j)=>b.classList.toggle("on",j==i));$("#nav").hidden=!P.done}
function toast(m){let e=document.getElementById("toast");if(e)e.remove();e=document.createElement("div");e.id="toast";e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),2700)}
const OKS=["Golazo ! 🎯","Lecture de jeu parfaite ! 🧠","Quelle vision ! 👀","Masterclass ! 🔥","Le coach valide ! ✅"],MIDS=["Pas mal, on continue 👍","Bonne intuition, il manquait un détail.","Tu y es presque ⚡"],KOS=["Raté… relève-toi 💪","Pas grave, regarde la correction.","On oublie et on repart ! 🔄"];
const pick=a=>a[Math.random()*a.length|0];
function streakNow(){let n=0;for(let i=st.r.length-1;i>=0&&st.r[i].p>=2;i--)n++;return n}
function bestStreak(){let b=0,n=0;st.r.forEach(r=>{n=r.p>=2?n+1:0;b=Math.max(b,n)});return b}
function dailyBonus(){if(P.bonusDay===day())return;P.bonusDay=day();P.coins=(P.coins||0)+30;psave();setTimeout(()=>toast("🎁 Bonus du jour : +30 Ballons"),600)}
function boot(){if(P.done){LV=P.lv;PK=P.pos;home()}else onboard();hl()}
document.querySelectorAll("#nav button").forEach((b,i)=>b.onclick=()=>[tabTrain,home,tabCards,tabMe][i]());
if(typeof MutationObserver!="undefined")new MutationObserver(hl).observe(app,{childList:true});
function tabTests(){
 cur=tabTests;dock.hidden=true;const t=T(),sp=P.pos||PK||"M",tt=P.test||{};
 app.innerHTML=`<div class="sh"><b>🎯 Centre de tests</b><p>Deux tests pour déterminer ton niveau : vision de jeu et physique.</p></div><div class="card"><b>1. Test de vision de jeu</b><p class="mu">10 situations de match adaptées à ton poste.</p><div class="opt">${ORD.map(k=>`<button data-p="${k}" class="${sp==k?"on":""}">${AB[k]}</button>`).join("")}</div>${P.done?`<p>Dernier résultat : niveau <b>${t.lvn[P.lv]}</b></p>`:""}<button class="btn" id="tv">Lancer le test ▸</button></div><div class="card" style="margin-top:12px"><b>2. Test physique</b><p class="mu">Fais ces 4 épreuves après échauffement, puis note tes résultats.</p><label class="fld">Pompes en 1 min<input id="t1" type="number" inputmode="numeric" value="${tt.po??""}"></label><label class="fld">Gainage (secondes)<input id="t2" type="number" inputmode="numeric" value="${tt.ga??""}"></label><label class="fld">Sprint 30 m (secondes)<input id="t3" type="text" inputmode="decimal" value="${tt.sp??""}"></label><label class="fld">Course 6 min (mètres)<input id="t4" type="number" inputmode="numeric" value="${tt.co??""}"></label><button class="btn" id="tp">Calculer mon niveau physique</button><p id="tr" class="mu">${P.ph!=null?`Niveau physique : <b>${t.lvn[P.pl2]}</b>`:""}</p></div>`;
 let sel=sp;app.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sel=b.dataset.p;app.querySelectorAll("[data-p]").forEach(x=>x.classList.toggle("on",x==b))});
 $("#tv").onclick=()=>{PK=sel;P.pos=sel;psave();start(sel);st.pl=true;st.lv=1;ask()};
 $("#tp").onclick=()=>{const g=i=>parseFloat(String($("#t"+i).value||"").replace(",",".")),po=g(1),ga=g(2),s3=g(3),co=g(4);if([po,ga,s3,co].some(x=>!(x>0))){$("#tr").textContent="Remplis les 4 résultats.";return}
  const n=(x,a)=>a.filter(y=>x>=y).length,pts=n(po,[15,30,45])+n(ga,[40,80,120])+(s3<=4.3?3:s3<=4.7?2:s3<=5.2?1:0)+n(co,[1000,1300,1600]);
  P.test={po,ga,sp:s3,co};P.ph=pts/12;P.pl2=pts<5?0:pts<9?1:2;P.tl=P.pl2;psave();tabTests()};scrollTo(0,0)}
function tabMe(){
 cur=tabMe;dock.hidden=true;const t=T(),{v,G}=calc(P.lg),ix=G>=85?3:G>=70?2:G>=55?1:0,h=load().slice(-10),lad=LGN.map((n,i)=>({i,g:calc(i).G})),est=lad.filter(x=>x.g>=55).pop(),gl=P.done&&P.ph!=null?t.lvn[Math.round((P.lv+P.pl2)/2)]:null;
 app.innerHTML=`<div class="sh"><b>⭐ Ma carte</b><p>G = ta note globale (moyenne de tes 5 stats). Elle change selon la ligue choisie : plus la ligue est haute, plus c’est dur.</p></div><div class="pc ${["b","s","","l"][ix]}"><div class="ps">${t.tier[ix].toUpperCase()} · ${LGN[P.lg]}</div><div class="rt">${G}<small style="font-size:1.1rem"> G</small></div><div class="ps">${AB[P.pos||"M"]} · ${pn(P.pos||"M")}</div><div class="st">${v.map((x,i)=>`<span><b>${x}</b>${SL[i]}</span>`).join("")}</div></div><h2>🪜 L’échelle des ligues</h2><div class="lad">${lad.slice().reverse().map(x=>`<button class="rung${P.lg==x.i?" on":""}" data-g="${x.i}"><b>${LGN[x.i]}</b><span>${LGF[x.i]}</span><em>${x.g} G</em></button>`).join("")}</div><p class="mu">Niveau estimé : <b>${est?LGF[est.i]:"sous le Départemental"}</b> (la plus haute ligue où ta note G dépasse 55).</p><h2>📈 Suivi de ton niveau</h2><div class="card"><p style="margin:0">Vision : <b>${P.done?t.lvn[P.lv]:"non testée"}</b> · Physique : <b>${P.ph!=null?t.lvn[P.pl2]:"non testé"}</b>${gl?` · Global : <b>${gl}</b>`:""}</p><div class="bars">${h.map(r=>`<i style="height:${Math.max(4,r.s*5)}%" title="${r.s}/20"></i>`).join("")}</div><p class="mu" style="margin:0 0 10px">${h.length?"Tes "+h.length+" derniers quiz (note sur 20)":"Pas encore de quiz."} · ${P.ses.length} séance(s) physique(s)</p><button class="btn" id="rt">🎯 Passer les tests de niveau</button></div>`;
 app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{P.lg=+b.dataset.g;psave();tabMe()});
 $("#rt").onclick=tabTests;scrollTo(0,0)}
/* ===== Coups de pied arrêtés : trace le tir avec le doigt ===== */
const SPM={cf:{n:"Coup franc",d:"Mur · gardien attentif",w:5,by:57,rd:.6},cl:{n:"Coup franc lointain",d:"Plus loin · gardien vif",w:4,by:61,rd:.5},pk:{n:"Penalty",d:"Pas de mur · le gardien devine",w:0,by:52,rd:0}};
const SPJ=[2.6,1.7,.9,.35],SPN=["Bronze","Argent","Or","Icône"],SPC=["#cd7f32","#c0c8d0","#f5b301","#a78bfa"];
let SP={m:"cf",lv:0,pl:null,i:0,g:0,lu:0,res:[]};
const SPL=[{n:"Amateur",e:"🟢",d:"Mur réduit · pas de vent",dw:-2,dy:-4,a:14,k:.5,r:.85,wd:0,jp:0,m:1,i:.9},{n:"Semi-pro",e:"🟡",d:"Petit vent · mur qui saute parfois",dw:-1,dy:-2,a:18,k:.8,r:1,wd:2.5,jp:.25,m:1.5,i:1},{n:"Pro",e:"🟠",d:"Vent · gardien qui lit ton tir",dw:0,dy:0,a:22,k:1.05,r:1.1,wd:4,jp:.55,m:2,i:1.15},{n:"Légende",e:"🔴",d:"Mur de 6 · vent fort · gardien top",dw:1,dy:2,a:26,k:1.3,r:1.2,wd:6,jp:.9,m:3,i:1.3}];
const spTip2=o=>SP.wj&&o=="wall"?"Le mur a sauté : tire plus rasant ou contourne-le.":SP.wd&&(o=="wide"||o=="post")?"💨 Le vent a dévié ton tir : anticipe-le dans ton tracé.":spTip(o);
const spCalm=()=>document.documentElement.hasAttribute("data-calm")||matchMedia("(prefers-reduced-motion:reduce)").matches;
function spPlayers(){const seen={};(P.cards||[]).filter(c=>c.p).forEach(c=>{if(!seen[c.p]||c.ix>seen[c.p].ix)seen[c.p]=c});return Object.values(seen).reverse().map(c=>{const i=c.p.lastIndexOf(" ");return i<0?{n:c.p,f:"⚽",ix:c.ix,k:c.k}:{n:c.p.slice(0,i),f:c.p.slice(i+1),ix:c.ix,k:c.k}})}
function tabSP(){
 cur=tabSP;dock.hidden=true;const L=spPlayers();
 SP.lv=Math.min(SP.lv,P.spU||0);
 if(!SP.pl||(L.length&&!L.some(x=>x.n==SP.pl.n)))SP.pl=L[0]||{n:"Joueur du club",f:"⚽",ix:0};
 const pl=L.length?L:[SP.pl];
 app.innerHTML=`<div class="sh"><b>🥅 Coups de pied arrêtés</b><p>Choisis un tireur de ta collection, puis <b>trace la trajectoire du ballon avec ton doigt</b>, du ballon jusqu’au but. 5 tirs par série.</p>${P.spBest!=null?`<p>Record : <b>${P.spBest}/5</b></p>`:""}</div>
 <h2 style="margin-top:0">Ton tireur</h2><div class="opt" id="spp" style="max-height:150px;overflow:auto">${pl.map((x,i)=>`<button data-i="${i}" class="${x.n==SP.pl.n?"on":""}">${x.f} ${E(x.n)}</button>`).join("")}</div>
 ${L.length?"":`<p class="mu">Gagne des cartes en jouant au quiz pour choisir tes joueurs préférés.</p>`}
 <h2>Type de tir</h2><div class="seg">${Object.keys(SPM).map(k=>`<button data-m="${k}" class="${SP.m==k?"on":""}">${SPM[k].n}<small>${SPM[k].d}</small></button>`).join("")}</div>
 <h2>Niveau</h2><div class="seg" style="grid-template-columns:repeat(2,1fr)">${SPL.map((l,i)=>{const lk=i>(P.spU||0),b=P.spB&&P.spB[i];return `<button data-l="${i}" class="${SP.lv==i?"on":""}" ${lk?"disabled style='opacity:.45'":""}>${lk?"🔒":l.e} ${l.n}<small>${lk?"Marque 3/5 au niveau d’avant":l.d+(b!=null?" · record "+b+"/5":"")}</small></button>`}).join("")}</div>
 <div class="selbar"><span class="mu">Précision du tireur : ${"★".repeat(SP.pl.ix+1)}${"☆".repeat(3-SP.pl.ix)}</span><button class="btn" id="spgo">Tirer ▸</button></div>`;
 app.querySelectorAll("#spp [data-i]").forEach(b=>b.onclick=()=>{SP.pl=pl[+b.dataset.i];tabSP()});
 app.querySelectorAll(".seg [data-m]").forEach(b=>b.onclick=()=>{SP.m=b.dataset.m;tabSP()});
 app.querySelectorAll(".seg [data-l]").forEach(b=>b.onclick=()=>{SP.lv=+b.dataset.l;tabSP()});
 $("#spgo").onclick=()=>{SP.i=0;SP.g=0;SP.lu=0;SP.res=[];spStage()};scrollTo(0,0)}
function spDots(){return `<div class="spd">${[0,1,2,3,4].map(i=>{const r=SP.res[i];return `<span class="${r?(r.goal?"g":"r"):i==SP.i?"c":""}">${r?(r.goal?"⚽":"✖"):i+1}</span>`}).join("")}</div>`}
function spStage(){
 const M=SPM[SP.m],pl=SP.pl,L=SPL[SP.lv],pk=SP.m=="pk",nw=pk?0:Math.max(1,M.w+L.dw);SP.bx=pk?50:50+(Math.random()*2-1)*L.a;SP.by=pk?M.by:M.by+L.dy;
 SP.wd=pk||!L.wd?0:(Math.random()<.5?-1:1)*(.5+Math.random()*.5)*L.wd;SP.wj=0;
 const dm=pk?11:Math.round(14+(SP.by-46)),inf=`📏 ${dm} m · ${SP.wd?"💨 "+(SP.wd<0?"←":"→")+" "+Math.round(Math.abs(SP.wd)*4)+" km/h":pk?"🥅 face au gardien":"💨 pas de vent"}${nw?" · 🧱 mur de "+nw:""}`;SP.done=0;SP.dr=0;SP.pts=null;
 const wx=50+(SP.bx-50)*.45,ww=nw*3.6;SP.wall={x:wx,w:ww,n:nw};
 let wl="";for(let i=0;i<nw;i++){const cx=wx-ww/2+1.8+i*3.6;wl+=`<g><rect x="${cx-1.5}" y="34" width="3" height="10" rx="1.2" fill="#dc2626"/><circle cx="${cx}" cy="32.2" r="1.7" fill="#f1c9a5"/><rect x="${cx-1.3}" y="44" width="2.6" height="2.5" fill="#fff"/></g>`}
 let ns="";for(let x=26;x<76;x+=3)ns+=`<line x1="${x}" y1="12" x2="${x}" y2="34"/>`;for(let y=15;y<34;y+=3)ns+=`<line x1="24" y1="${y}" x2="76" y2="${y}"/>`;
 app.innerHTML=`<div class="row" style="margin-top:0"><b>${M.n}</b><span class="mu">${L.e} ${L.n} · Tir ${SP.i+1}/5</span></div>${spDots()}<p class="mu" style="text-align:center;margin:4px 0">${inf}</p>
 <div class="sps"><svg id="spv" class="spsvg" viewBox="0 0 100 64" preserveAspectRatio="xMidYMid meet">
  <defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e7d32"/><stop offset="1" stop-color="#1b5e20"/></linearGradient><linearGradient id="spt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1220"/><stop offset="1" stop-color="#1e293b"/></linearGradient></defs>
  <rect width="100" height="64" fill="url(#spg)"/>${[0,2,4].map(i=>`<rect x="0" y="${12+i*13}" width="100" height="6.5" fill="#fff" opacity=".05"/>`).join("")}
  <rect width="100" height="9" fill="url(#spt)"/>${Array.from({length:40},(_,i)=>`<circle cx="${i*2.6+1}" cy="${2+(i*7%6)}" r=".5" fill="#${["f87171","fbbf24","93c5fd","fff"][i%4]}" opacity=".7"/>`).join("")}
  <g stroke="#fff" stroke-width=".3" opacity=".25" fill="none">${ns}</g>
  <rect x="24" y="12" width="52" height="22" fill="#000" opacity=".25"/><g stroke="#fff" stroke-width=".25" opacity=".35">${ns}</g>
  <path d="M24 34V12H76V34" fill="none" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>
  <line x1="10" y1="34" x2="90" y2="34" stroke="#fff" stroke-width=".4" opacity=".6"/>
  ${SP.m=="pk"?`<circle cx="50" cy="52" r=".6" fill="#fff"/>`:""}
  <g id="spk"><rect x="48" y="23" width="4" height="9.5" rx="1.4" fill="#facc15"/><circle cx="50" cy="21.4" r="1.9" fill="#f1c9a5"/><line x1="48" y1="25" x2="45" y2="22" stroke="#facc15" stroke-width="1.3" stroke-linecap="round"/><line x1="52" y1="25" x2="55" y2="22" stroke="#facc15" stroke-width="1.3" stroke-linecap="round"/><circle cx="44.6" cy="21.6" r="1.1" fill="#fff"/><circle cx="55.4" cy="21.6" r="1.1" fill="#fff"/></g>
  <g id="spw">${wl}</g>
  <polyline id="spl" points="" fill="none" stroke="#fde047" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>
  <circle cx="${SP.bx}" cy="${SP.by}" r="5.2" fill="none" stroke="#fde047" stroke-width=".4" opacity=".8" id="spring"/>
  <ellipse id="spsh" cx="${SP.bx}" cy="${SP.by+2}" rx="2.2" ry=".8" fill="#000" opacity=".3"/><g id="spkk" transform="translate(${SP.bx-13} ${SP.by+4})"><rect x="-1.6" y="-6" width="3.2" height="6" rx="1.2" fill="#2563eb"/><circle cx="0" cy="-7.6" r="1.7" fill="#f1c9a5"/><line x1="-.6" y1="0" x2="-1.2" y2="3.2" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><g id="spkl" transform="rotate(35 .8 0)"><line x1=".8" y1="0" x2=".8" y2="3.6" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><ellipse cx=".9" cy="3.9" rx="1" ry=".6" fill="#111"/></g></g><g id="spb" transform="translate(${SP.bx} ${SP.by})"><circle r="2.3" fill="#fff" stroke="#111" stroke-width=".4"/><circle cx=".9" cy="-.2" r=".8" fill="#111"/><circle cx="-1.1" cy=".9" r=".45" fill="#111"/></g>
 </svg>
 <div class="spp"><div class="spa" style="border-color:${SPC[pl.ix]}"><span>${pl.f}</span><img src="${slug(pl.n)}.jpeg" data-s="${slug(pl.n)}.jpeg" alt="" onerror="PHE(this)"></div><b>${E(pl.n.split(" ").slice(-1)[0])}</b><small>${SPN[pl.ix]}</small></div></div>
 <p class="mu" id="spi" style="text-align:center">☝️ Pose ton doigt sur le ballon et trace jusqu’au but. Trace vite = frappe puissante, mais moins précise. Contourne le mur, vise les coins !</p><div id="spr"></div>`;
 const sv=$("#spv"),pt=e=>{const r=sv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*64]},upd=()=>$("#spl").setAttribute("points",SP.pts?SP.pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" "):"");
 sv.onpointerdown=e=>{if(SP.done)return;const p=pt(e);if(Math.hypot(p[0]-SP.bx,p[1]-SP.by)>11){toast("✋ Commence ton tracé au ballon");return}try{sv.setPointerCapture(e.pointerId)}catch(_){}SP.pts=[[SP.bx,SP.by],p];SP.t0=performance.now();SP.dr=1;e.preventDefault();upd()};
 sv.onpointermove=e=>{if(!SP.dr)return;const p=pt(e),l=SP.pts[SP.pts.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.6){SP.pts.push(p);upd()}};
 const fin=()=>{if(!SP.dr)return;SP.dr=0;if(SP.pts.length<5){SP.pts=null;upd();toast("Trace une ligne plus longue, jusqu’au but");return}SP.done=1;const ln=SP.pts.reduce((a,p,i,r)=>i?a+Math.hypot(p[0]-r[i-1][0],p[1]-r[i-1][1]):0,0);SP.pw=Math.max(.15,Math.min(1,ln/Math.max(120,performance.now()-SP.t0)*1000/110));SP.pts=spSm(SP.pts);upd();spShoot(SP.pts)};
 sv.onpointerup=fin;sv.onpointercancel=fin;scrollTo(0,0)}
function spSm(p){for(let n=0;n<2;n++){const r=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];r.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}r.push(p[p.length-1]);p=r}return p}
function spShoot(pts){
 const M=SPM[SP.m],L=SPL[SP.lv],j=SPJ[SP.pl.ix]*L.i*(1+Math.max(0,SP.pw-.75)*2.4);SP.kmh=Math.round(55+SP.pw*65);let hit=-1,out,msg,goal=false,lu=false,tg=null,path=pts,hand=null;
 SP.wj=SP.wall.n&&Math.random()<L.jp?1:0;if(SP.wd){const n=pts.length-1;pts=pts.map((p,i)=>[p[0]+SP.wd*Math.pow(i/n,2),p[1]])}
 if(SP.wall.n)for(let i=0;i<pts.length;i++){const[x,y]=pts[i];if(y>=(SP.wj?27:30)&&y<=46.5&&Math.abs(x-SP.wall.x)<=SP.wall.w/2){hit=i;break}}
 if(hit>=0){out="wall";msg=SP.wj?"🧱 Le mur saute et bloque !":"🧱 Dans le mur !";path=pts.slice(0,hit+1)}
 else{
  const mn=pts.reduce((a,p)=>p[1]<a[1]?p:a,pts[0]);
  if(mn[1]>34){out="short";msg="Trop court : le ballon doit atteindre le but."}
  else{
   let ti=pts.length-1;if(pts[ti][1]>34)ti=pts.indexOf(mn);
   const t=pts[ti];tg=[t[0]+(Math.random()-.5)*2*j,Math.min(34,t[1]+(Math.random()-.5)*2*j*.8)];path=pts.slice(0,ti+1).concat([tg]);
   const x=tg[0],y=tg[1];
   if(SP.m=="pk"&&Math.random()>=[0,.08,.16,.25][SP.lv]){const r=Math.random();hand=r<.4?[30,27]:r<.8?[70,27]:[50,25]}
   else if(SP.m=="pk"||Math.random()<Math.min(.92,M.rd*L.k))hand=[x+(Math.random()-.5)*9,y+(Math.random()-.5)*8];
   else{const s=Math.random()<.5?-1:1;hand=[50+s*(8+Math.random()*14),26+Math.random()*6]}
   if(y<10.5){out="over";msg="Au-dessus du cadre ! 😬"}
   else if(x<22.4||x>77.6){out="wide";msg="À côté du cadre."}
   else if(Math.abs(x-24)<1.5||Math.abs(x-76)<1.5){if(Math.random()<.4){goal=true;out="goal";msg="⚽ Poteau rentrant !"}else{out="post";msg="Poteau ! 😱"}}
   else if(y<13.5){if(Math.random()<.4){goal=true;out="goal";msg="⚽ Barre rentrante !"}else{out="post";msg="Sur la barre ! 😱"}}
   else{
    lu=y<20&&(x<33||x>67);const saved=!lu&&Math.hypot(hand[0]-x,hand[1]-y)<(SP.m=="pk"?9:6.5)*(1.3-SP.pw*.55)*L.r;
    if(saved){out="save";msg="🧤 Arrêt du gardien !"}else{goal=true;out="goal";msg=lu?"🎯 LUCARNE ! Imparable !":"⚽ BUUUT !"}
   }
   if(out!="goal"&&out!="save"||(out=="goal"&&hand&&false)){}
  }
 }
 if(goal&&hand&&Math.hypot(hand[0]-tg[0],hand[1]-tg[1])<3)hand=[hand[0]+(hand[0]<50?-5:5),hand[1]+4];
 if(!goal)lu=false;
 SP.res.push({o:out,goal,lu});if(goal){SP.g++;if(lu)SP.lu++}
 spAnim(path,hand,()=>{
  const last=SP.res.length>=5,col=goal?"var(--ac)":"var(--bad)";
  $("#spi").style.display="none";
  $("#spr").innerHTML=`<div class="card" style="text-align:center;border:2px solid ${col}"><div style="font:800 1.5rem Georgia,serif;color:${col}">${msg}</div><p class="mu" style="margin:4px 0 0">💥 ${SP.kmh} km/h</p><p class="mu" style="margin:6px 0 10px">${spTip2(out)}</p><button class="btn" id="spn">${last?"Voir mon résultat ▸":"Tir suivant ▸"}</button></div>`;
  $("#spn").onclick=()=>{if(last)spEnd();else{SP.i++;spStage()}};
  })}
function spTip(o){return{wall:"Écarte plus ta trajectoire pour contourner le mur.",short:"Termine ton tracé dans le cadre, entre les poteaux.",over:"Baisse un peu ta frappe : elle passe au-dessus.",wide:"Reste entre les poteaux, vise plutôt le petit filet.",post:"Pas de chance, tu as touché le cadre !",save:"Frappe plus fort et vise les coins : un tir mou se fait arrêter.",goal:"Beau geste, continue !"}[o]}
function spAnim(path,hand,done){
 const sv=$("#spb"),sh=$("#spsh"),kp=$("#spk"),kk=$("#spkk"),kl=$("#spkl"),wl=$("#spw"),by=SP.by,bx=SP.bx,pw=SP.pw||.6,L=[0];
 for(let i=1;i<path.length;i++)L[i]=L[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
 const tot=L[L.length-1]||1,ar=SP.m=="pk"?1.2:Math.min(4,tot*.07),cl=v=>Math.max(0,Math.min(1,v)),
 set=(x,y,u)=>{const s=.55+.45*cl((y-12)/(by-12)),lf=Math.sin(Math.PI*u)*ar*s;sv.setAttribute("transform",`translate(${x.toFixed(2)} ${(y-lf).toFixed(2)}) scale(${s.toFixed(2)}) rotate(${(u*(540+pw*540)).toFixed(0)})`);sh.setAttribute("cx",x.toFixed(2));sh.setAttribute("cy",(y+2*s).toFixed(2));sh.setAttribute("rx",(2.2*s).toFixed(2));sh.setAttribute("opacity",Math.max(.12,.3-lf*.04).toFixed(2))},
 kv=u=>{if(!hand)return;const e=1-Math.pow(1-u,3),dx=(hand[0]-50)*.85*e,dy=(hand[1]-26)*.5*e-Math.sin(Math.PI*u)*2;kp.setAttribute("transform",`translate(${dx.toFixed(2)} ${dy.toFixed(2)}) rotate(${(Math.max(-70,Math.min(70,(hand[0]-50)*3))*e).toFixed(1)} 50 29)`)},
 ru=u=>{const e=1-Math.pow(1-u,2);kk.setAttribute("transform",`translate(${(bx-13+8.5*e).toFixed(2)} ${(by+4-1.5*e).toFixed(2)})`);kl.setAttribute("transform",`rotate(${(35-90*cl((u-.7)/.3)).toFixed(0)} .8 0)`)};
 if(spCalm()){const p=path[path.length-1];ru(1);set(p[0],p[1],1);kv(1);done();return}
 const R=420,T=Math.max(420,Math.min(1000,tot*18*(1.35-pw))),t0=performance.now();
 (function f(n){const el=n-t0;if(el<R){ru(el/R);set(bx,by,0);requestAnimationFrame(f);return}
  const u=cl((el-R)/T),d=(1-Math.pow(1-u,1.3))*tot;let i=1;while(i<L.length-1&&L[i]<d)i++;const a=path[i-1],b=path[i],k=L[i]-L[i-1]||1,q=cl((d-L[i-1])/k);
  set(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,u);kv(cl((u-.15)/.55));
  if(wl)wl.setAttribute("transform",`translate(0 ${(-(SP.wj?4.5:.8)*Math.sin(Math.PI*cl((u-.08)/.4))).toFixed(2)})`);
  if(u<1&&$("#spb"))requestAnimationFrame(f);else setTimeout(done,350)})(t0)}
function spEnd(){
 const g=SP.g,rw=Math.round((g*8+SP.lu*7)*SPL[SP.lv].m);P.coins=(P.coins||0)+rw;if(P.spBest==null||g>P.spBest)P.spBest=g;P.spB=P.spB||[];if(P.spB[SP.lv]==null||g>P.spB[SP.lv])P.spB[SP.lv]=g;let ul="";if(g>=3&&SP.lv<3&&(P.spU||0)<=SP.lv){P.spU=SP.lv+1;ul=`<p style="margin:8px 0 0"><b>🔓 Niveau ${SPL[SP.lv+1].n} débloqué !</b></p>`}psave();
 app.innerHTML=`<div class="sh"><b>🥅 Série terminée</b><p>${SPM[SP.m].n} · ${SPL[SP.lv].e} ${SPL[SP.lv].n} · ${E(SP.pl.n)}</p></div>${spDots()}<div class="card" style="text-align:center"><div class="big">${g}/5</div><p>${g==5?"Sans faute, quel artiste ! 🏆":g>=3?"Belle série, continue ! 👏":"Entraîne-toi, ça va venir 💪"}</p><p class="mu">${SP.lu?`🎯 ${SP.lu} lucarne${SP.lu>1?"s":""} · `:""}<b>+${rw} ⚽</b> gagnés${SPL[SP.lv].m>1?" (×"+SPL[SP.lv].m+")":""}</p>${ul}</div><div class="selbar"><button class="btn o" id="sp1">Changer de tireur</button><button class="btn" id="sp2">Rejouer ▸</button></div>`;
 $("#sp1").onclick=tabSP;$("#sp2").onclick=()=>{SP.i=0;SP.g=0;SP.lu=0;SP.res=[];spStage()};toast(`+${rw} Ballons`);scrollTo(0,0)}
function closeMenu(){$("#vest").hidden=true}
function openMenu(){
 const v=$("#vest"),it=[["🏟️","Terrain","Quiz vision de jeu",()=>home()],["🎯","Centre de tests","Détermine ton niveau",()=>tabTests()],["🏋️","Entraînement","Drills + démos",()=>tabEntr()],["🃏","Casier à cartes","Ta collection",()=>tabCards()],["⭐","Ma carte","Note G par ligue",()=>tabMe()],["🛒","Boutique","Achète des cartes avec tes ⚽",()=>tabShop()],["🔥","Défi du jour","1 question · +20 ⚽",()=>daily()],["🏆","Mon équipe","Compose ton onze et partage-le",()=>tabTeam()],["🥅","Coups de pied arrêtés","Trace ton tir au doigt",()=>tabSP()],["⚙️","Réglages","Thème, langue, animations…",()=>openSet()]];
 v.hidden=false;v.innerHTML=`<div class="vh"><b>🚪 Le vestiaire</b><button class="btn o" id="vx">✕</button></div><div class="lks">${it.map((x,i)=>`<button class="lkr"><i class="vent"></i><span class="ic">${x[0]}</span><b>${x[1]}</b><small>${x[2]}</small><em>N°${i+1}</em></button>`).join("")}</div>`;
 v.querySelectorAll(".lkr").forEach((b,i)=>b.onclick=()=>{closeMenu();it[i][3]()});$("#vx").onclick=closeMenu}
function hl(){const b=$("#ban");b.innerHTML=cur===home&&!P.done?`<div class="bn"><span><b>🎯 Détermine ton niveau</b><br>Passe les tests pour régler ton niveau et ta carte.</span><button class="btn" id="bt">Tests ▸</button></div>`:"";const x=$("#bt");if(x)x.onclick=tabTests}
function boot(){if(P.done)LV=P.lv;PK=P.pos;home();hl()}
const TY={c:"Conduite",p:"Passe",f:"Frappe",x:"Physique",m:"Mental",d:"Défense / transition",g:"Gardien"},TYI={c:"⚽",p:"🔁",f:"🥅",x:"💪",m:"🧠",d:"🛡️",g:"🧤"},MO=["Peu importe","Seul","À deux","En groupe","Avec un mur"];
const DR=[
{n:"Slalom de conduite",c:"c",s:1,g:"DMA",m:[1],st:["Place 6 plots en ligne, espacés de 2 m.","Zigzague entre les plots, ballon collé au pied.","Reviens en changeant de pied d’appui."],du:6,e:[["y",[[10,32],[26,26],[38,38],[50,26],[62,38],[74,26],[88,32],[50,32]]],["b",[[13,32],[29,26],[41,38],[53,26],[65,38],[77,26],[91,32],[53,32]]]],k:[[26,32],[38,32],[50,32],[62,32],[74,32]]},
{n:"Carré de direction",c:"c",s:1,g:"DMA",m:[1],st:["Dessine un carré de 10 m avec 4 plots.","Conduis le ballon autour du carré, vite aux angles.","Change de sens toutes les 30 secondes."],du:6,e:[["y",[[30,16],[70,16],[70,48],[30,48]]],["b",[[33,16],[73,16],[73,48],[33,48]]]],k:[[30,16],[70,16],[70,48],[30,48]]},
{n:"Jonglerie",c:"c",s:1,g:"DMA",m:[1],st:["Jongle sans laisser tomber le ballon.","Alterne pied droit, pied gauche, cuisse.","Fixe un objectif de touches et bats-le."],du:3,e:[["y",[[50,38],[50,38]]],["b",[[50,30],[51,22],[50,30],[49,22]]]]},
{n:"Passes contre un mur",c:"p",s:1,g:"GDMA",m:[1,4],st:["Place-toi à 5 m d’un mur.","Passe du pied droit puis du pied gauche, en une touche.","Contrôle puis repasse sans que le ballon s’éloigne."],du:3,e:[["y",[[60,32],[62,32]]],["b",[[62,32],[88,32]]]],w:[90,18,90,46]},
{n:"Passes à deux",c:"p",s:1,g:"GDMA",m:[2],st:["Place-toi à 10 m de ton partenaire.","Passe au sol, une touche, puis deux touches.","Après chaque passe, décale-toi d’un pas."],du:4,e:[["y",[[30,32],[32,30],[30,32],[28,34]]],["p",[[70,32],[68,34],[70,32],[72,30]]],["b",[[32,32],[68,32]]]]},
{n:"Triangle à trois",c:"p",s:1,g:"DMA",m:[3],st:["Forme un triangle de 8 m avec deux partenaires.","Passe à l’un, puis à l’autre, toujours dans le même sens.","Change de sens chaque minute, une touche si possible."],du:6,e:[["y",[[30,50],[32,48],[30,50]]],["p",[[70,50],[68,48],[70,50]]],["p",[[50,14],[52,16],[50,14]]],["b",[[32,50],[68,50],[50,16]]]]},
{n:"Une-deux",c:"p",s:1,g:"DMA",m:[2],st:["Passe à ton partenaire et démarre aussitôt.","Reçois le une-deux dans l’espace devant toi.","Finis par une frappe ou une passe vers l’avant."],du:5,e:[["y",[[15,30],[22,30],[50,22],[72,22]]],["p",[[42,42],[42,42]]],["b",[[17,30],[42,42],[50,24],[72,22]]]]},
{n:"Frappes au but",c:"f",s:1,g:"DMA",m:[1,2],st:["Place 5 ballons à 18 m du but.","Frappe en alternant les coins (rasant puis lucarne).","Vise le coin, pas la puissance."],du:5,gl:1,e:[["y",[[55,32],[60,32],[60,32],[55,32]]],["b",[[62,32],[62,32],[97,22],[62,32]]]]},
{n:"Centres et finition",c:"f",s:1,g:"DA",m:[2,3],st:["Un partenaire se place dans la surface.","Pars sur l’aile et centre en première intention.","Le partenaire finit de volée ou de la tête."],du:6,gl:1,e:[["y",[[40,56],[60,56],[78,56]]],["p",[[70,28],[80,30],[82,32]]],["b",[[42,56],[78,56],[84,32]]]]},
{n:"Sprints de 20 m",c:"x",s:4,g:"GDMA",m:[1,2,3],st:["Place 2 plots à 20 m l’un de l’autre.","Sprint à fond jusqu’au plot, retour en trottinant.","Repos complet entre les séries."],du:4,e:[["y",[[20,32],[80,32]]]],k:[[20,32],[80,32]]},
{n:"Fractionné 30/30",c:"x",s:4,g:"DMA",m:[1],st:["Cours 30 s à 90 % de ta vitesse.","Trottine 30 s pour récupérer.","Enchaîne sans t’arrêter."],du:8,e:[["y",[[20,16],[80,16],[80,48],[20,48]]]]},
{n:"Agilité en zigzag",c:"x",s:4,g:"GDMA",m:[1,2],st:["Place 5 plots en ligne, 1 m d’écart.","Fais des pas chassés entre les plots, bien bas.","Reviens en courant puis recommence."],du:5,e:[["y",[[20,32],[30,28],[40,36],[50,28],[60,36],[70,28],[80,32]]]],k:[[30,32],[40,32],[50,32],[60,32],[70,32]]},
{n:"Sauts pliométriques",c:"x",s:4,g:"GDMA",m:[1],st:["Fléchis les jambes et saute le plus haut possible.","Amortis en douceur puis enchaîne.","Fais des séries de 8 sauts."],du:2,e:[["y",[[50,34],[50,26],[50,34]]]]},
{n:"Jockey en 1 contre 1",c:"d",s:2,g:"DM",m:[2],st:["Un partenaire dribble vers toi.","Reste à 2 m, de profil, sans plonger.","Recule en pas chassés et gêne son dribble."],du:5,e:[["o",[[20,20],[44,40],[70,26]]],["y",[[34,24],[54,38],[78,28]]],["b",[[22,20],[46,40],[72,26]]]]},
{n:"Contre-attaque 2 contre 1",c:"d",s:3,g:"MA",m:[3],st:["Deux attaquants contre un défenseur.","Avance vite, fixe le défenseur puis passe.","Finis au but, puis recommence en changeant les rôles."],du:6,gl:1,e:[["y",[[20,24],[50,22],[78,22]]],["p",[[20,40],[50,42],[76,38]]],["o",[[64,32],[58,30],[70,30]]],["b",[[22,24],[50,24],[50,42],[78,38],[96,32]]]]},
{n:"Scan avant réception",c:"m",s:0,g:"DMA",m:[1,2],st:["Avant chaque passe, regarde autour de toi.","Repère les adversaires et les espaces libres.","Dis à voix haute ce que tu vois."],du:4,e:[["y",[[50,32],[50,32]]],["x",[[50,24,1],[58,32,1],[50,40,1],[42,32,1]]],["p",[[22,32],[22,32]]],["b",[[24,32],[48,32]]]]},
{n:"Décision rapide",c:"m",s:0,g:"DMA",m:[2,3],st:["Un partenaire montre une couleur ou un chiffre.","Décide vite : passe à gauche ou à droite.","Réponds en moins de 2 secondes."],du:6,e:[["y",[[50,40],[50,40]]],["p",[[50,12],[50,12]]],["p",[[20,32],[20,32]]],["p",[[80,32],[80,32]]],["b",[[50,38],[20,32],[50,38],[80,32]]]]},
{n:"Respiration et visualisation",c:"m",s:0,g:"GDMA",m:[1],st:["Assis, yeux fermés : inspire 4 s, retiens 4 s, souffle 6 s.","Imagine une action parfaite à ton poste.","Termine en te voyant réussir la prochaine action."],du:6,e:[["x",[[50,32,.6],[50,32,4],[50,32,.6]]],["y",[[50,32],[50,32]]]]},
{n:"Réflexes au mur",c:"g",s:2,g:"G",m:[1,4],st:["Place-toi à 2 m d’un mur.","Lance la balle contre le mur et rattrape-la.","Varie : une main, deux mains, avec rebond."],du:2,w:[6,20,6,44],e:[["y",[[18,32],[18,32]]],["b",[[20,32],[8,34]]]]},
{n:"Plongeons",c:"g",s:2,g:"G",m:[1,2],st:["Départ en position de base, genoux fléchis.","Plonge côté tireur, les mains devant.","Relève-toi vite et replace-toi."],du:6,e:[["y",[[10,32],[10,22],[10,32],[10,42]]],["p",[[40,32],[40,32]]],["b",[[40,32],[10,22],[40,32],[10,42]]]]},
{n:"Relance au pied",c:"g",s:1,g:"G",m:[2,3],st:["Reçois en retrait, contrôle, relève la tête.","Joue vers un défenseur libre, au sol.","Varie avec une relance longue vers l’avant."],du:5,e:[["y",[[8,32],[8,32]]],["p",[[26,16],[26,16]]],["p",[[26,48],[26,48]]],["p",[[50,32],[50,32]]],["b",[[10,32],[26,16],[10,32],[26,48],[10,32],[50,32]]]]}
].map((d,i)=>({...d,id:i}));
const DM={on:true,slow:false,raf:0},TR={pos:null,ty:"all",mo:0,mn:10};let ET=null,ER=0;
const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function pth(p,u){const n=p.length,f=u*n,i=Math.floor(f)%n,k=f-Math.floor(f),a=p[i],b=p[(i+1)%n];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,(a[2]??1)+((b[2]??1)-(a[2]??1))*k]}
function demoSvg(d){
 let h=`<svg class="pitch" viewBox="0 0 100 64" role="img" aria-label="Démonstration"><rect width="100" height="64" fill="#2f8f4e"/><g stroke="#fff" stroke-opacity=".5" stroke-width=".4" fill="none"><rect x=".5" y=".5" width="99" height="63"/><path d="M50 .5V63.5"/></g>`;
 if(d.gl)h+=`<rect x="96" y="22" width="3.5" height="20" fill="none" stroke="#fff" stroke-width=".8"/>`;
 if(d.w)h+=`<line x1="${d.w[0]}" y1="${d.w[1]}" x2="${d.w[2]}" y2="${d.w[3]}" stroke="#cbd5e1" stroke-width="2.5"/>`;
 (d.k||[]).forEach(c=>h+=`<path d="M${c[0]} ${c[1]-2}L${c[0]+1.8} ${c[1]+1.6}L${c[0]-1.8} ${c[1]+1.6}z" fill="#fb923c"/>`);
 const bp=d.e.find(e=>e[0]=="b");if(bp)h+=`<polyline points="${bp[1].concat([bp[1][0]]).map(p=>p[0]+","+p[1]).join(" ")}" fill="none" stroke="#fff" stroke-width=".5" stroke-dasharray="1.6 1.2" opacity=".7"/>`;
 d.e.forEach((e,i)=>{const t=e[0];h+=`<g data-e="${i}">`+(t=="b"?`<circle r="1.5" fill="#000" stroke="#fff" stroke-width=".5"/>`:t=="x"?`<circle r="1.2" fill="none" stroke="#fff" stroke-width=".5"/>`:`<circle r="2.3" fill="${t=="y"?"#f5b301":t=="p"?"#2563eb":"#dc2626"}" stroke="#fff" stroke-width=".5"/>`)+`</g>`});
 return h+`</svg>`}
function demoRun(d){
 cancelAnimationFrame(DM.raf);const els=[...document.querySelectorAll("[data-e]")];let last=performance.now(),u=0;
 (function f(n){if(els.length&&!els[0].isConnected)return;const dt=n-last;last=n;if(DM.on)u=(u+dt/(d.du*1000)*(DM.slow?.5:1))%1;els.forEach(el=>{const[x,y,s]=pth(d.e[el.dataset.e][1],u);el.setAttribute("transform",`translate(${x} ${y}) scale(${s})`)});DM.raf=requestAnimationFrame(f)})(last)}
function tabDrill(id){
 const d=DR[id],mn=TR.mn,n=Math.floor(mn*60/80);cur=()=>tabDrill(id);dock.hidden=true;clearInterval(ET);ET=null;ER=0;DM.on=!matchMedia("(prefers-reduced-motion:reduce)").matches;DM.slow=false;
 app.innerHTML=`<button class="btn o" id="bk">◂ Retour</button><div class="sh" style="margin-top:10px"><b>${TYI[d.c]} ${d.n}</b><p>${TY[d.c]} · ${d.m.map(x=>MO[x]).join(" / ")} · ${mn} min</p></div>${demoSvg(d)}<div class="row"><button class="btn" id="pp">${DM.on?"⏸ Pause":"▶ Lire la démo"}</button><button class="btn o" id="sl">🐢 Ralenti</button></div><div class="card" style="margin-top:12px"><b>Comment faire</b><ol style="margin:6px 0;padding-left:20px">${d.st.map(s=>`<li>${s}</li>`).join("")}</ol><p class="mu" style="margin:0">${d.c=="m"?`Objectif : reste concentré pendant ${mn} min.`:`Objectif : ${n} séries de 1 min d’effort avec 20 s de repos.`}</p></div><div class="card" style="margin-top:12px;text-align:center"><div class="big" id="cd">${fmt(mn*60)}</div><div class="row" style="justify-content:center;gap:10px"><button class="btn" id="gx">▶ Démarrer le chrono</button><button class="btn o" id="fn">Terminer ✅</button></div></div>`;
 demoRun(d);
 $("#bk").onclick=tabEntr;$("#pp").onclick=()=>{DM.on=!DM.on;$("#pp").textContent=DM.on?"⏸ Pause":"▶ Lire la démo"};$("#sl").onclick=()=>{DM.slow=!DM.slow;$("#sl").textContent=DM.slow?"🐇 Vitesse normale":"🐢 Ralenti"};
 const done=()=>{clearInterval(ET);ET=null;P.dr=P.dr||[];P.dr.push({d:day(),id,m:mn});P.dr=P.dr.slice(-200);P.ses.push(day());P.ses=P.ses.slice(-120);psave();const c=$("#cd");if(c)c.textContent="Bien joué 💪";const f=$("#fn");if(f)f.disabled=true};
 $("#fn").onclick=done;
 $("#gx").onclick=()=>{const b=$("#gx");if(ET){clearInterval(ET);ET=null;b.textContent="▶ Reprendre";return}if(!ER)ER=mn*60;b.textContent="⏸ Pause";ET=setInterval(()=>{const e=$("#cd");if(!e){clearInterval(ET);ET=null;return}ER--;e.textContent=fmt(Math.max(0,ER));if(ER<=0)done()},1000)};scrollTo(0,0)}
function tabEntr(){
 cur=tabEntr;dock.hidden=true;clearInterval(ET);ET=null;if(!TR.pos)TR.pos=P.pos||"M";
 const g=grp(TR.pos),v=calc(P.lg).v,lo=[0,1,2,3,4].sort((a,b)=>v[a]-v[b]).slice(0,2),ok=d=>d.g.includes(g),rec=[];
 lo.forEach(i=>DR.filter(d=>ok(d)&&d.s==i).slice(0,2).forEach(d=>{if(!rec.includes(d))rec.push(d)}));
 const L=DR.filter(d=>ok(d)&&(TR.ty=="all"||d.c==TR.ty)&&(!TR.mo||d.m.includes(TR.mo))),ty=["all",...Object.keys(TY).filter(k=>k!="g"||g=="G")],op=(a,x,l)=>`<button data-${a}="${x}" class="${(a=="p"?TR.pos:TR[a])==x?"on":""}">${l}</button>`;
 app.innerHTML=`<div class="sh"><b>🏋️ Entraînement</b><p>Drills individuels pour ton poste et ta carte, avec démo animée.</p></div><div class="card"><b>Ton poste</b><div class="opt">${ORD.map(k=>op("p",k,AB[k])).join("")}</div></div><div class="card" style="margin-top:10px"><b>🎯 Pour toi (d’après ta carte)</b><p class="mu">Points faibles : ${lo.map(i=>SL[i]+" "+v[i]).join(" · ")}</p><div class="lad">${rec.map(d=>`<button class="rung" data-d="${d.id}"><b>${TYI[d.c]}</b><span>${d.n}</span><em>▶</em></button>`).join("")}</div></div><h2>Choisis ton entraînement</h2><b>Type</b><div class="opt">${ty.map(k=>op("ty",k,k=="all"?"Tout":TYI[k]+" "+TY[k])).join("")}</div><b>Avec qui ?</b><div class="opt">${MO.map((m,i)=>op("mo",i,m)).join("")}</div><b>Temps</b><div class="opt">${[5,10,15].map(m=>op("mn",m,m+" min")).join("")}</div>${L.map(d=>`<div class="ex"><b>${TYI[d.c]} ${d.n}</b><p>${TY[d.c]} · ${d.m.map(x=>MO[x]).join(" / ")}</p><button class="btn" data-d="${d.id}" style="margin-top:8px">▶ Lancer · ${TR.mn} min</button></div>`).join("")||`<p class="mu">Aucun entraînement avec ces filtres.</p>`}<button class="btn o" id="ph" style="margin-top:8px">💪 Séance physique du jour</button>`;
 const bind=(a,f)=>app.querySelectorAll("[data-"+a+"]").forEach(b=>b.onclick=()=>f(b.dataset[a]));
 bind("p",x=>{TR.pos=x;tabEntr()});bind("ty",x=>{TR.ty=x;tabEntr()});bind("mo",x=>{TR.mo=+x;tabEntr()});bind("mn",x=>{TR.mn=+x;tabEntr()});bind("d",x=>tabDrill(+x));
 $("#ph").onclick=tabTrain;scrollTo(0,0)}
function drawP(k,ix){
 const tiers=PL[k].split(";").map(s=>s.split(",").map(x=>{const i=x.lastIndexOf(" ");return{n:x.slice(0,i),f:x.slice(i+1)}}));let j=ix;while(!(tiers[j]&&tiers[j].length)&&j>0)j--;
 const own=new Set(P.cards.map(c=>c.p)),a=tiers[j],fr=a.filter(p=>!own.has(p.n+" "+p.f)),pool=fr.length?fr:a,p=pool[Math.random()*pool.length|0],h=[...p.n].reduce((s,ch)=>s+ch.charCodeAt(0),0);
 return{...p,ix:j,r:[70,77,85,92][j]+h%7}}
const CODES={PSG:{ch:[{n:"Bradley Barcola",f:"🇫🇷",k:"ALG",ix:2},{n:"Désiré Doué",f:"🇫🇷",k:"ALD",ix:2},{n:"Marquinhos",f:"🇧🇷",k:"D",ix:2}]},VISIONFOOT:{pack:2},LHR:{n:"Eden Hazard",f:"🇧🇪",k:"ALG",ix:3},OG:{n:"Luka Modrić",f:"🇭🇷",k:"M",ix:3},ARGENTINE:{n:"Diego Maradona",f:"🇦🇷",k:"MOC",ix:3},CDM:{coins:800},KICKAVIZ:{coins:200},GOAL:{coins:50},GOLAZO:{coins:100},NOEL:{n:"Kylian Mbappé",f:"🇫🇷",k:"BU",ix:2},ICONE:{disc:1}};
const PRC=[100,150,250,400],GAIN=[10,50,100,200];
const DK=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10),DRW=[20,30,40,60,80,100],VAL=[15,40,80,160];
const dupInfo=()=>{const seen={},ex=[];P.cards.forEach((c,i)=>{if(seen[c.p])ex.push(i);else seen[c.p]=1});return{ex,v:ex.reduce((a,i)=>a+VAL[P.cards[i].ix||0],0)}};
const LOTS=[{n:"Duo Or",e:"🥇🥇",t:[2,2],p:450,o:500},{n:"Duo Icônes",e:"💎💎",t:[3,3],p:700,o:800},{n:"Pack Légende",e:"💎🥇🥇",t:[3,2,2],p:800,o:900}];
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const dec=x=>{try{return JSON.parse(decodeURIComponent(escape(atob(x.replace(/-/g,"+").replace(/_/g,"/")))))}catch(e){return null}};
const TC=["#cd7f32","#c0c0c0","#f5b301","#a855f7"];
function shareLink(h,title,b){const u=location.origin+location.pathname+h;if(navigator.share){navigator.share({title,url:u}).catch(()=>{})}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(()=>{if(b)b.textContent="Lien copié ✓"}).catch(()=>prompt("Copie ce lien :",u))}else prompt("Copie ce lien :",u)}
const SND=(()=>{let c,m,rv,bus,nb,on=true;try{on=localStorage.getItem("kvsnd")!=="0"}catch(e){}
const mf=n=>440*Math.pow(2,(n-69)/12);
function init(){if(c){if(c.state==="suspended")c.resume();return c}
 try{c=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
 m=c.createGain();m.gain.value=.85;const cp=c.createDynamicsCompressor();m.connect(cp);cp.connect(c.destination);
 const L=c.sampleRate*2,b=c.createBuffer(2,L,c.sampleRate);for(let h=0;h<2;h++){const d=b.getChannelData(h);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.8)}
 rv=c.createConvolver();rv.buffer=b;const rg=c.createGain();rg.gain.value=.4;rv.connect(rg);rg.connect(m);
 nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 return c}
function stop(f){f=f==null?.35:f;if(!bus||!c)return;const b=bus;b.gain.cancelScheduledValues(c.currentTime);b.gain.setValueAtTime(b.gain.value,c.currentTime);b.gain.linearRampToValueAtTime(0,c.currentTime+f);setTimeout(()=>{try{b.disconnect()}catch(e){}},f*1000+100);bus=null}
function nbus(){stop(.05);bus=c.createGain();bus.connect(m);bus.connect(rv)}
function tone(f,t,d,ty,v,o){o=o||{};const s=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter();s.type=ty;s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+d);if(o.det)s.detune.value=o.det;l.type="lowpass";l.frequency.setValueAtTime(o.lp||7000,t);if(o.lt)l.frequency.exponentialRampToValueAtTime(o.lt,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(l);l.connect(g);g.connect(bus);s.start(t);s.stop(t+d+.05)}
function nz(t,d,v,ty,f,ft,o){o=o||{};const s=c.createBufferSource(),g=c.createGain(),l=c.createBiquadFilter();s.buffer=nb;s.loop=true;l.type=ty;l.frequency.setValueAtTime(f,t);l.frequency.exponentialRampToValueAtTime(ft,t+d);l.Q.value=o.q||1;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(l);l.connect(g);g.connect(bus);s.start(t);s.stop(t+d+.05)}
const kick=(t,v)=>tone(150,t,.3,"sine",v||.9,{to:42,a:.005}),
bell=(n,t,v)=>{v=v||.25;const f=mf(n);tone(f,t,1.6,"sine",v,{a:.004});tone(f*2.76,t,.9,"sine",v*.4,{a:.004});tone(f*5.4,t,.4,"sine",v*.2,{a:.004})},
pluck=(n,t,v)=>tone(mf(n),t,.35,"triangle",v||.25,{a:.004,lp:4000,lt:600}),
pad=(ns,t,d,v)=>ns.forEach(n=>[-7,7].forEach(x=>tone(mf(n),t,d,"sawtooth",v/ns.length,{a:Math.min(.25,d/3),det:x,lp:1800,lt:700}))),
stab=(ns,t,d,v)=>ns.forEach(n=>[-6,6].forEach(x=>tone(mf(n),t,d,"sawtooth",v/ns.length,{a:.015,det:x,lp:5000,lt:900}))),
boom=(t,v)=>{kick(t,v||1);tone(60,t,1.4,"sine",.6,{to:30,a:.005});nz(t,1.2,.35,"lowpass",3000,80)},
riser=(t,d,v,f0,f1)=>{nz(t,d,v,"bandpass",300,6000,{q:2,a:d*.9});tone(f0,t,d,"sawtooth",v*.5,{to:f1,a:d*.9,lp:1500,lt:5000})},
spark=(t,n0,k,v)=>{for(let i=0;i<k;i++)bell(n0+[0,4,7,12,16,19,24][i%7]+12*((i/7)|0),t+i*.07,v||.12)};
function pack(sx){if(!on||!init())return;nbus();const t=c.currentTime+.05,at=x=>t+x;
 if(sx==0){kick(at(0),.7);kick(at(.35),.7);[72,76,79,84].forEach((n,i)=>pluck(n,at(.55+i*.14)))}
 else if(sx==1){riser(at(0),1.3,.2,180,1400);[.2,.6,.9,1.1,1.2].forEach(x=>kick(at(x),.6));boom(at(1.3),.8);bell(74,at(1.5),.3);pad([50,57,62,66],at(1.5),1.2,.25)}
 else if(sx==2){[0,.5,1,1.25].forEach(x=>kick(at(x),.8));riser(at(0),1.5,.25,150,1800);boom(at(1.5),1);stab([63,67,70,75],at(1.8),.6,.35);pad([51,58,63,67],at(1.8),1,.2);stab([65,68,72,77],at(2.9),.6,.35);[75,77,79,80,82,84,86].forEach((n,i)=>pluck(n,at(3.2+i*.1)))}
 else{tone(mf(26),at(0),5.8,"sawtooth",.25,{a:1.5,lp:200,lt:900});nz(at(.3),2,.3,"lowpass",200,60,{a:1});
  for(let x=.3,v=.6;x<2.3;x+=v,v=Math.max(.22,v*.82)){kick(at(x),.8);kick(at(x+.14),.5)}
  riser(at(.3),2,.3,90,2400);boom(at(2.3),1.1);stab([50,57,62,65],at(2.3),.8,.4);pad([50,57,62,65],at(2.6),1.1,.3);
  boom(at(3.7),.9);pad([46,53,58,62],at(3.7),1,.3);
  for(let i=0;i<16;i++)pluck(62+[0,2,4,7,9][i%5]+12*((i/5)|0),at(3.95+i*.05),.2);
  boom(at(4.8),1.2);stab([50,57,62,66,69,74],at(4.8),1,.5);spark(at(4.9),74,8,.1)}}
function rev(ix,soft){if(!on||!init())return;nbus();if(soft)bus.gain.value=.5;const t=c.currentTime+.03,at=x=>t+x;
 if(ix==0){[72,76,79].forEach((n,i)=>pluck(n,at(i*.09),.3));bell(84,at(.3),.2)}
 else if(ix==1){boom(at(0),.5);[74,78,81,86].forEach((n,i)=>bell(n,at(i*.1),.28));pad([50,57,62,66],at(0),1.5,.2)}
 else if(ix==2){boom(at(0),.8);stab([63,67,70],at(0),.35,.4);stab([63,67,70,75],at(.4),.35,.4);stab([68,72,75,80],at(.8),1.4,.5);pad([51,58,63,67],at(.8),2,.25);spark(at(1),75,10,.14)}
 else{for(let i=0;i<14;i++)tone(100,at(i*.05),.3,"sine",.25+i*.03,{to:60,a:.005});boom(at(.75),1.1);stab([50,57,62,65,69],at(.75),.9,.5);stab([50,57,62,66,69,74],at(1.7),2.2,.55);pad([38,50,57,62,66],at(1.7),3,.35);spark(at(1.8),74,21,.13);bell(98,at(2.6),.2)}}
function tog(b){on=!on;try{localStorage.setItem("kvsnd",on?"1":"0")}catch(e){}b.textContent=on?"🔊":"🔇";if(on)init();else stop(.1)}
return{init,pack,rev,stop:()=>stop(),tog,on:()=>on}})();
document.addEventListener("pointerdown",()=>SND.init(),{passive:true});
function RTG(n,ix){return[70,77,85,92][ix]+[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%7}
function fx4(pk,ix){const c=pk.querySelector(".frt");if(c){const to=+c.dataset.r,t0=performance.now(),f=n=>{const q=Math.min(1,(n-t0)/1200);c.textContent=Math.round(to*(1-Math.pow(1-q,3)));if(q<1&&!pk.hidden)requestAnimationFrame(f)};requestAnimationFrame(f)}
 pk.insertAdjacentHTML("beforeend",'<i class="halo"></i><i class="nova"></i><i class="flr"></i>'+(ix>1?Array.from({length:ix==3?16:8},()=>`<i class="tw" style="left:${10+Math.random()*80}%;top:${10+Math.random()*75}%;animation-delay:${(Math.random()*2).toFixed(2)}s"></i>`).join(""):""))}
function fc(n,f,ix,k){const t=T(),sl=slug(n);return `<div class="fcard r${ix}${p.ev?" ev-"+p.ev:""}"><div class="fin"><div class="ftop"><b>${AB[k]}</b><span>${f}</span></div><div class="fph"><svg viewBox="0 0 100 100"><circle cx="50" cy="34" r="18"/><path d="M12 100c0-28 16-40 38-40s38 12 38 40z"/></svg><img src="${sl}.jpeg" data-s="${sl}.jpeg" alt="" onerror="PHE(this)"><b class="frt" data-r="${RTG(n,ix)}">0</b><span class="stars">${"★".repeat(ix+1)}</span></div><div class="fnm">${E(n)}</div><div class="ftr">${p.ev?(p.ev=="toty"?"TEAM OF THE YEAR":p.ev=="icon"?"ÉVÉNEMENT ICÔNE":"LIGUE DES CHAMPIONS ★"):t.tier[ix].toUpperCase()}</div></div><i class="holo"></i><i class="glare"></i><i class="sweep"></i></div>`}
function vc(el,ro){const pk=$("#pk"),d=ro?el:dec(el.dataset.c);if(!d)return;pk.className="t"+d.ix;pk.hidden=false;
 pk.innerHTML=`<div class="rays"></div><div class="beams"><i></i><i></i><i></i><i></i><i></i></div><div class="pkst">${fc(d.n,d.f,d.ix,d.k)}<div class="sh2">${ro?"":'<button class="btn" id="vcs">🔗 Partager</button>'}<button class="btn o" id="vcc">${ro?"Ouvrir Kickaviz":"Fermer"}</button></div></div><button class="pkmu" onclick="event.stopPropagation();SND.tog(this)">${SND.on()?"🔊":"🔇"}</button>`;
 fx4(pk,d.ix);SND.rev(d.ix,1);$("#vcc").onclick=()=>{SND.stop();pk.hidden=true;pk.innerHTML="";if(ro)history.replaceState(null,"",location.pathname)};const b=$("#vcs");if(b)b.onclick=()=>shareLink("#c="+enc(d),d.n,b);pk.onclick=e=>{if(e.target===pk)$("#vcc").click()}}
function tabTeam(ro){
 cur=()=>tabTeam();dock.hidden=true;P.team=P.team||{};const own={};
 P.cards.filter(c=>c.p).forEach(c=>{const o=own[c.k]=own[c.k]||{};o[c.p]=Math.max(o[c.p]??-1,c.ix)});
 const rows=[["ALG","A","BU","ALD"],["M","MOC"],["MDC"],["LG","D","LD"],["G"]],get=k=>{if(ro)return ro[k]?{p:ro[k][0],ix:ro[k][1]}:null;const v=P.team[k];return v&&own[k]&&own[k][v.p]!==undefined?{p:v.p,ix:own[k][v.p]}:null};
 const sl=k=>{const v=get(k);if(!v)return`<div class="sl" data-k="${k}"><div class="ci">+</div><span>${AB[k]}</span></div>`;const i=v.p.lastIndexOf(" "),n=v.p.slice(0,i),f=slug(n);return`<div class="sl" data-k="${k}" style="--tc:${TC[v.ix]}"><div class="ci">⚽<img src="${f}.jpeg" data-s="${f}.jpeg" alt="" onerror="PHE(this)"></div><span>${E(n.split(" ").pop())}</span></div>`};
 app.innerHTML=`<div class="sh"><b>🏆 ${ro?"Équipe partagée":"Mon équipe"}</b><p>${ro?"Voici l’équipe d’un ami !":"Touche un poste pour choisir un joueur parmi tes cartes."}</p></div><div class="pitch">${rows.map(r=>`<div class="prw">${r.map(sl).join("")}</div>`).join("")}</div><p id="tmsg" class="mu" style="text-align:center"></p><div class="sh2">${ro?'<button class="btn" id="tmy">Créer la mienne</button>':'<button class="btn" id="tsr">🔗 Partager mon équipe</button>'}</div>`;
 if(ro){$("#tmy").onclick=()=>{history.replaceState(null,"",location.pathname);tabTeam()};scrollTo(0,0);return}
 app.querySelectorAll(".sl").forEach(b=>b.onclick=()=>{const k=b.dataset.k,l=Object.keys(own[k]||{});if(!l.length){$("#tmsg").textContent="Aucune carte à ce poste : gagne-en une en quiz ou à la boutique.";return}const c=get(k),i=c?l.indexOf(c.p):-1;if(i+1<l.length)P.team[k]={p:l[i+1],ix:own[k][l[i+1]]};else delete P.team[k];psave();tabTeam()});
 const sb=$("#tsr");sb.onclick=()=>{const t={};Object.keys(P.team).forEach(k=>{const v=get(k);if(v)t[k]=[v.p,v.ix]});if(!Object.keys(t).length){$("#tmsg").textContent="Ajoute au moins un joueur à ton équipe.";return}shareLink("#t="+enc({t}),"Mon équipe Kickaviz",sb)};
 scrollTo(0,0)}
function routeHash(){const h=location.hash;if(h.startsWith("#c=")){const d=dec(h.slice(3));if(d&&d.n)vc(d,true)}else if(h.startsWith("#t=")){const d=dec(h.slice(3));if(d&&d.t)tabTeam(d.t)}}
addEventListener("load",()=>setTimeout(routeHash,80));addEventListener("hashchange",routeHash);
function tabShop(){
 cur=tabShop;dock.hidden=true;const en=S.lg=="en",c=P.coins||0,sp=P.icoPromo?500:1000,cl=["b","s","","l"],nm=en?["Bronze","Silver","Gold","Icon"]:["Bronze","Argent","Or","Icône"];
 app.innerHTML=`<div class="sh"><b>🛒 ${en?"Shop":"Boutique"}</b><p>${en?"Spend your footballs to buy player cards.":"Dépense tes ballons pour acheter des cartes de joueurs."}</p></div><div class="card" style="text-align:center"><span class="mu">${en?"Your balance":"Ton solde"}</span><div class="wal">⚽ ${c}</div></div><h2>🎟️ ${en?"Promo code":"Code promo"}</h2><div class="row"><input id="cdi" autocapitalize="characters" autocomplete="off" placeholder="${en?"Enter a code":"Entre un code"}" style="flex:1;min-width:0;padding:12px;border-radius:12px;border:1px solid #8886;background:transparent;color:inherit;font:inherit;text-transform:uppercase"><button class="btn" id="cdb">${en?"Redeem":"Valider"}</button></div><p id="cdm" class="mu"></p><h2>${en?"Position":"Poste"}</h2><select id="shp" class="card" style="width:100%;font:inherit"><option value="">${en?"Random position":"Poste au hasard"}</option>${ORD.map(k=>`<option value="${k}" ${PK==k?"selected":""}>${pn(k)}</option>`).join("")}</select><h2>${en?"Cards":"Cartes"}</h2><div class="alb">${PRC.map((p,i)=>`<div class="mc shp ${cl[i]}${c<p?" no":""}" data-b="${i}"><b style="font-size:1.5rem">${nm[i]}</b><small>${en?"Random player":"Joueur au hasard"}</small><span class="pr">⚽ ${p}</span></div>`).join("")}</div>${(()=>{const dl=P.dl||{},ok=dl.d==DK(0),st0=ok?dl.s:(dl.d==DK(1)?dl.s:0),di=dupInfo();return`<div class="card"><b>🎁 ${en?"Daily gift":"Cadeau quotidien"}</b> · ${en?"streak":"série"} ${st0}/7<div style="display:flex;gap:4px;margin:8px 0">${[1,2,3,4,5,6,7].map(n=>`<span style="flex:1;text-align:center;padding:4px 0;border-radius:8px;font-size:.75rem;background:${n<=st0?"var(--ac)":"rgba(128,128,128,.2)"};color:${n<=st0?"#fff":"inherit"}">${n==7?"💎":"⚽"}</span>`).join("")}</div><button class="btn" id="dly" ${ok?"disabled":""}>${ok?(en?"Come back tomorrow":"Reviens demain"):(en?"Claim":"Récupérer")+" · "+((st0%7)==6?(en?"free Gold card":"carte Or offerte"):"+"+DRW[st0%7]+" ⚽")}</button></div><div class="card" style="margin-top:8px"><b>♻️ ${en?"Recycle duplicates":"Recycler les doublons"}</b><div class="mu" style="margin:4px 0 8px">${di.ex.length?di.ex.length+(en?" duplicate cards":" cartes en double")+" → +"+di.v+" ⚽":(en?"No duplicates yet":"Aucun doublon pour l’instant")}</div><button class="btn o" id="rcy" ${di.ex.length?"":"disabled"}>${en?"Sell duplicates":"Vendre les doublons"}</button></div>`})()}<h2>🎁 ${en?"Bundles":"Lots de cartes"}</h2><div class="alb">${LOTS.map((l,i)=>`<div class="mc lot ${l.t[0]==3?"l":""}${c<l.p?" no":""}" data-l="${i}"><b style="font-size:1.3rem">${l.e}</b><b>${l.n}</b><small>${l.t.length} ${en?"players":"joueurs"} · <s>${l.o}</s></small><span class="pr">⚽ ${l.p}</span></div>`).join("")}<div class="mc l lsp${c<sp?" no":""}"><b style="font-size:1.3rem">💎💎 ⭐</b><b>Lot Spécial</b><small>${en?"2 Icons of your choice":"2 Icônes au choix"}${P.icoPromo?" · <s>1000</s>":""}</small><span class="pr">⚽ ${sp}</span></div></div><div id="lsel"></div><h2>${en?"How to earn ⚽":"Gagner des ⚽"}</h2><div class="card">${nm.map((n,i)=>`<div class="row"><span>${i==3?(en?"Perfect quiz":"Tout bon"):en?"Quiz → "+n+" card":"Quiz → carte "+n}</span><b>+${GAIN[i]} ⚽</b></div>`).join("")}</div>`;
 app.querySelectorAll(".shp").forEach(b=>b.onclick=()=>{const i=+b.dataset.b;if((P.coins||0)<PRC[i]){b.animate([{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"none"}],{duration:250});return}
  const k=$("#shp").value||ORD[Math.random()*ORD.length|0],pp=drawP(k,i);P.coins-=PRC[i];P.cards.push({k,s:0,ix:pp.ix,d:day(),p:pp.n+" "+pp.f,b:1});P.cards=P.cards.slice(-300);psave();st=Object.assign({},st,{k,pc:pp});tabShop();packAnim(true)});
 $("#dly").onclick=()=>{const dl=P.dl||{};if(dl.d==DK(0))return;const n=(dl.d==DK(1)?dl.s:0)%7+1;P.dl={d:DK(0),s:n};
  if(n<7){P.coins=(P.coins||0)+DRW[n-1];psave();toast("+"+DRW[n-1]+" ⚽");tabShop();return}
  const k=ORD[Math.random()*ORD.length|0],pp=drawP(k,2);P.cards.push({k,s:0,ix:pp.ix,d:day(),p:pp.n+" "+pp.f,b:1});psave();window.PQ=[];st=Object.assign({},st,{k,pc:pp});tabShop();packAnim(true)};
 $("#rcy").onclick=()=>{const di=dupInfo();if(!di.ex.length)return;const set=new Set(di.ex);P.cards=P.cards.filter((c,i)=>!set.has(i));P.coins=(P.coins||0)+di.v;psave();toast("+"+di.v+" ⚽");tabShop()};
 app.querySelectorAll(".lot").forEach(b=>b.onclick=()=>{const L=LOTS[+b.dataset.l];if((P.coins||0)<L.p){b.animate([{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"none"}],{duration:250});return}
  const k0=$("#shp").value,q=[];P.coins-=L.p;L.t.forEach(ix=>{const k=k0||ORD[Math.random()*ORD.length|0],pp=drawP(k,ix);P.cards.push({k,s:0,ix:pp.ix,d:day(),p:pp.n+" "+pp.f,b:1});q.push({k,pp})});
  P.cards=P.cards.slice(-300);psave();const f=q.shift();window.PQ=q;st=Object.assign({},st,{k:f.k,pc:f.pp});tabShop();packAnim(true)});
 app.querySelector(".lsp").onclick=()=>{const own=new Set(P.cards.map(c=>c.p)),seen={},L=[];
  ORD.forEach(k=>(PL[k].split(";")[3]||"").split(",").filter(Boolean).forEach(x=>{const i=x.lastIndexOf(" "),n=x.slice(0,i),f=x.slice(i+1);if(!seen[n]){seen[n]=1;L.push({n,f,k})}}));
  const sel=[],box=$("#lsel");
  const buy=()=>{if((P.coins||0)<sp){toast("Pas assez de ⚽");return}P.coins-=sp;P.icoPromo=0;const q=sel.map(i=>{const x=L[i],h=[...x.n].reduce((a,ch)=>a+ch.charCodeAt(0),0);P.cards.push({k:x.k,s:0,ix:3,d:day(),p:x.n+" "+x.f,b:1});return{k:x.k,pp:{n:x.n,f:x.f,ix:3,r:92+h%7}}});P.cards=P.cards.slice(-300);psave();const f=q.shift();window.PQ=q;st=Object.assign({},st,{k:f.k,pc:f.pp});tabShop();packAnim(true)};
  const draw=()=>{const o=box.querySelector("[data-sc]"),y=o?o.scrollTop:0;
   box.innerHTML=`<div class="card"><b>⭐ ${en?"Pick 2 Icons":"Choisis 2 Icônes"} (${sel.length}/2)</b><div data-sc style="max-height:260px;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0">${L.map((x,i)=>`<button class="btn o" data-i="${i}" style="${sel.includes(i)?"border-color:var(--ac);background:color-mix(in srgb,var(--ac) 18%,transparent)":""}">${x.f} ${E(x.n)}${own.has(x.n+" "+x.f)?" ✓":""}<small style="display:block;opacity:.7">${AB[x.k]}</small></button>`).join("")}</div><button class="btn" id="lok" ${sel.length==2?"":"disabled"}>${en?"Confirm":"Valider"} · ⚽ ${sp}</button></div>`;
   box.querySelector("[data-sc]").scrollTop=y;
   box.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=sel.indexOf(i);if(j>=0)sel.splice(j,1);else{if(sel.length>=2)sel.shift();sel.push(i)}draw()});
   $("#lok").onclick=buy};
  draw();box.scrollIntoView({behavior:"smooth",block:"center"})};
 const go=()=>{const v=$("#cdi").value.trim().toUpperCase().replace(/\s+/g,""),cd=CODES[v],m=$("#cdm");P.codes=P.codes||[];
  if(!v)return;if(!cd){m.textContent=en?"Invalid code.":"Code invalide.";return}
  if(P.codes.includes(v)){m.textContent=en?"Code already used.":"Code déjà utilisé.";return}
  const give=c=>{const pp={n:c.n,f:c.f,ix:c.ix,r:0};P.codes.push(v);P.cards.push({k:c.k,s:0,ix:c.ix,d:day(),p:c.n+" "+c.f,b:1});P.cards=P.cards.slice(-300);psave();st=Object.assign({},st,{k:c.k,pc:pp});tabShop();packAnim(true)};
  if(cd.disc){P.codes.push(v);P.icoPromo=1;psave();tabShop();setTimeout(()=>{const m2=$("#cdm");if(m2)m2.textContent=en?"Code applied: Special Bundle now 500 ⚽!":"Code activé : le Lot Spécial passe à 500 ⚽ !"},0);return}
  if(cd.coins){P.codes.push(v);P.coins=(P.coins||0)+cd.coins;psave();tabShop();setTimeout(()=>{const m2=$("#cdm");if(m2)m2.textContent=(en?"+":"+")+cd.coins+(en?" balls added!":" Ballons ajoutés !")},0);return}
  if(cd.ch){m.innerHTML=`<b>${en?"Choose your player:":"Choisis ton joueur :"}</b><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">${cd.ch.map((c,i)=>`<button class="btn o" data-c="${i}">${c.f} ${c.n}</button>`).join("")}</div>`;m.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>give(cd.ch[+b.dataset.c]));return}
  if(cd.pack!=null){const k=$("#shp").value||ORD[Math.random()*ORD.length|0],pp=drawP(k,cd.pack);give({n:pp.n,f:pp.f,ix:pp.ix,k});return}
  give(cd)};
 $("#cdb").onclick=go;$("#cdi").onkeydown=e=>{if(e.key=="Enter")go()};
 scrollTo(0,0)}
function tabCards(){
 cur=tabCards;dock.hidden=true;const t=T(),cl=["b","s","","l"],seen={},all=new Set();P.cards.filter(c=>c.p).forEach(c=>{if(!seen[c.p]||c.ix>seen[c.p].ix)seen[c.p]=c});ORD.forEach(k=>PL[k].split(/[;,]/).forEach(x=>all.add(x)));const arr=Object.values(seen).reverse();
 app.innerHTML=`<div class="sh"><b>🃏 Casier à cartes</b><p>Chaque quiz te donne un joueur connu de ton poste. Plus ta note est haute, plus il est rare !</p></div><p><b>${arr.length}/${all.size}</b> joueurs · <b>${P.cards.filter(c=>!c.b).length}</b> quiz · <button class="btn o" id="tsh">🛒 ${S.lg=="en"?"Shop":"Boutique"}</button></p><div class="alb">${arr.map(c=>{const i=c.p.lastIndexOf(" ");return`<div class="mc ${cl[c.ix]}" data-c="${enc({n:c.p.slice(0,i),f:c.p.slice(i+1),ix:c.ix,k:c.k})}" onclick="vc(this)" style="cursor:pointer"><img class="mp" src="${slug(c.p.slice(0,i))}.jpeg" data-s="${slug(c.p.slice(0,i))}.jpeg" alt="" onerror="PHE(this)"><b style="font-size:1.7rem">${c.p.slice(i+1)}</b><span style="font:800 .78rem/1.15 system-ui">${c.p.slice(0,i)}</span><small>${AB[c.k]} · ${t.tier[c.ix]}</small></div>`}).join("")||`<p class="mu">Aucun joueur pour l’instant : termine un quiz pour ouvrir ta première carte.</p>`}</div><p class="mu">Cartes de joueurs connus. Les photos s’affichent si tu ajoutes les fichiers dans le dossier « photos » de ton dépôt.</p>`;const tb=$("#tsh");if(tb)tb.onclick=tabShop;scrollTo(0,0)}
function PHE(i){if(!i.dataset.t){i.dataset.t=1;i.src="photos/"+i.dataset.s}else i.remove()}
const slug=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");


const XTS='<svg class="tl2" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="xfl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color:var(--tc);stop-opacity:.1"/><stop offset="1" style="stop-color:var(--tc);stop-opacity:.6"/></linearGradient><linearGradient id="xcl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" style="stop-color:var(--tc);stop-opacity:.15"/></linearGradient></defs><polygon points="0,100 45,52 55,52 100,100" fill="url(#xfl)"/><polygon points="0,0 45,48 55,48 100,0" fill="url(#xcl)"/><path d="M0 90L50 55M100 90L50 55M0 10L50 45M100 10L50 45M0 72L47 54M100 72L53 54M0 28L47 46M100 28L53 46"/></svg>';
const XPL=d=>`<div class="xpw" style="--wd:${d}ms"><i class="xsh"></i><svg class="xpl" viewBox="0 0 60 120"><defs><linearGradient id="xjs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--tc)"/><stop offset="1" stop-color="#0a0f1c"/></linearGradient></defs><g class="xar l" style="transform-origin:12px 27px"><rect x="7" y="25" width="9" height="32" rx="4.5"/></g><g class="xar r" style="transform-origin:48px 27px"><rect x="44" y="25" width="9" height="32" rx="4.5"/></g><g class="xlg l" style="transform-origin:24px 60px"><rect x="19" y="58" width="10" height="50" rx="5"/><rect x="17" y="106" width="15" height="8" rx="4" class="bt"/></g><g class="xlg r" style="transform-origin:37px 60px"><rect x="32" y="58" width="10" height="50" rx="5"/><rect x="29" y="106" width="15" height="8" rx="4" class="bt"/></g><rect x="17" y="22" width="26" height="40" rx="7" fill="url(#xjs)"/><circle cx="30" cy="12" r="9"/></svg></div>`;
const XL={G:"ARRÊT !",D:"TACLE !",LD:"CENTRE !",LG:"CENTRE !",MDC:"INTERCEPTION !",M:"PASSE !",MOC:"PASSE DÉCISIVE !",ALD:"DRIBBLE !",ALG:"DRIBBLE !",A:"TÊTE… BUT !",BU:"BUUUT !"};
function ACT(k,SD,ab){
 const s=(k=="LG"||k=="ALG")?-1:1,X=l=>s>0?l:74-l,
 w=a=>a.map((v,i)=>`--x${i+1}:${v[0]*s}vmin;--y${i+1}:${v[1]}vmin;--s${i+1}:${v[2]||1};--r${i+1}:${(v[3]||0)*s}deg;--o${i+1}:${v[4]??1}`).join(";"),
 e=(c,h,l,t,a)=>`<i class="xa ${c}" style="left:${X(l)}vmin;top:${t}vmin;${a?w(a):""}">${h}</i>`,
 B=(l,t,a)=>e("xb","⚽",l,t,a),M=(l,t,a,h)=>e("xm",h||ab,l,t,a),O=(l,t,a)=>e("xo","",l,t,a),T=(l,t,a)=>e("xt","",l,t,a),
 G=c=>`<i class="xa xg ${c||""}"></i>`,
 sc={
  G:()=>G()+O(35,40,[[2,-3],[0,0],[0,0]])+M(36,8,[[24,-6,1.3,50],[24,-6,1.3,50],[24,-6,1.3,50]],"🧤")+B(38,37,[[22,-31,.6],[-2,-16,.8],[-14,3]]),
  D:()=>O(4,30,[[22,-2],[28,0],[28,6,1,80]])+B(7,33,[[22,-2],[26,-3],[60,-36,.5,0,0]])+M(62,30,[[0,0],[-26,0,1.15,-25],[-26,0,1.15,-25]]),
  LD:()=>G()+M(66,38,[[0,-14],[0,-24],[0,-24]])+B(62,40,[[0,-14],[0,-24],[-26,-34,.55]]),
  MDC:()=>O(4,30)+O(66,28)+M(34,34,[[2,-2],[3,-6],[3,-26]])+B(8,32,[[26,-1],[27,-5],[30,-28,.8]]),
  M:()=>T(8,14)+T(64,10)+M(36,34,[[0,0],[4,-14],[8,-20]])+B(39,37,[[-30,-22],[3,-17],[26,-28]]),
  MOC:()=>G()+O(22,18,[[1,0],[2,0],[3,0]])+O(50,18,[[-1,0],[-2,0],[-3,0]])+T(35,26,[[0,0],[0,-8],[0,-20]])+M(34,36,[[0,-3],[0,-4],[0,-4]])+B(37,38,[[0,-6],[0,-8],[0,-34,.8]]),
  ALD:()=>G("hit")+O(50,22,[[0,0],[-3,1],[-3,2,1,70]])+M(64,36,[[-4,-6],[-12,-10],[-20,-14]])+B(61,39,[[-4,-6],[-14,-12],[-24,-34,.6]]),
  A:()=>G("hit")+O(44,22,[[0,0],[0,2],[0,2]])+M(34,24,[[0,0],[0,-8,1.2],[0,-3]])+B(68,38,[[-14,-30,.9],[-30,-20,.7],[-28,-32,.5]]),
  BU:()=>G("hit")+O(35,8,[[0,0],[-14,-2,1,-50],[-14,-2,1,-50]])+M(34,34,[[0,0],[1,-2],[0,-1]])+B(37,38,[[-1,-12],[16,-32,.6],[16,-32,.6]])
 };
 sc.LG=sc.LD;sc.ALG=sc.ALD;
 return `<div class="xact" style="--sd:${SD}ms">${(sc[k]||sc.M)()}<b class="xl">${XL[k]||""}</b></div>`}
function packAnim(force){
 const p=st.pc,k=st.k,ix=p.ix,col=["#cd7f32","#c0c8d0","#ff9f1c","#ffe9a8"][ix],pk=$("#pk"),t=T(),tm=[],sl=slug(p.n),d=ix==3?700:0;
 pk.className="t"+ix;pk.hidden=false;pk.style.setProperty("--rc",col);pk.style.setProperty("--tc",col);{const SPK=[["#a0522d","#e11d48"],["#cbd5e1","#f5c542"],["#ffe14d","#f5a300"],["#ffffff","#ffd76a"]][ix];pk.style.setProperty("--s1",SPK[0]);pk.style.setProperty("--s2",SPK[1])}
 pk.innerHTML=`<div class="sc"></div><div class="pkst"><div class="lite"><i></i><i></i><i></i></div></div><button class="pkskip">Passer ▸▸</button><button class="pkmu" onclick="event.stopPropagation();SND.tog(this)">${SND.on()?"🔊":"🔇"}</button>`;
 const show=h=>{$(".pkst").innerHTML=h},close=()=>{tm.forEach(clearTimeout);SND.stop();pk.hidden=true;pk.innerHTML="";if(window.PQ&&PQ.length){const n=PQ.shift();st=Object.assign({},st,{k:n.k,pc:n.pp});setTimeout(()=>packAnim(true),250)}},flash=()=>{pk.classList.remove("fl");void pk.offsetWidth;pk.classList.add("fl")},q=(f,ms)=>tm.push(setTimeout(f,ms)),
 sp=Array.from({length:ix==3?45:ix==2?18:ix==1?10:5},()=>`<i class="sp" style="left:${Math.random()*100}%;bottom:-10px;animation-delay:${Math.random()*2}s"></i>`).join(""),
 card=()=>{tm.forEach(clearTimeout);ped();flash();SND.rev(ix);show(`<div class="fcard r${ix}"><div class="fin"><div class="ftop"><b>${AB[k]}</b><span>${p.f}</span></div><div class="fph"><svg viewBox="0 0 100 100"><circle cx="50" cy="34" r="18"/><path d="M12 100c0-28 16-40 38-40s38 12 38 40z"/></svg><img src="${sl}.jpeg" data-s="${sl}.jpeg" alt="" onerror="PHE(this)"><b class="frt" data-r="${RTG(p.n,ix)}">0</b><span class="stars">${"★".repeat(ix+1)}</span></div><div class="fnm">${p.n}</div><div class="ftr">${t.tier[ix].toUpperCase()}</div></div><i class="holo"></i><i class="glare"></i><i class="sweep"></i></div><button class="btn" id="pkc">Continuer ▸</button>`);pk.insertAdjacentHTML("beforeend",sp);bst();fx4(pk,ix);$("#pkc").onclick=close;pk.onclick=e=>{if(e.target===pk)close()};$(".pkskip").hidden=true};
 const bst=()=>pk.insertAdjacentHTML("beforeend",Array.from({length:[12,18,28,48][ix]},()=>{const a=Math.random()*6.283,r=110+Math.random()*(ix>1?280:170);return `<i class="bst" style="--x:${Math.cos(a)*r|0}px;--y:${Math.sin(a)*r|0}px;--s:${3+Math.random()*7|0}px;animation-delay:${(Math.random()*.15).toFixed(2)}s" onanimationend="this.remove()"></i>`}).join(""));
 const fl=()=>show(`<div class="flg">${p.f}</div>`),ps=()=>show(`<div class="posb"><b>${AB[k]}</b><span>${pn(k)}</span></div>`),
 cf=()=>pk.insertAdjacentHTML("beforeend",Array.from({length:30},()=>`<i class="cf" style="left:${Math.random()*100}%;background:hsl(${Math.random()*360} 90% 60%);animation-delay:${Math.random()*2}s"></i>`).join("")),
 rg=()=>pk.insertAdjacentHTML("beforeend",'<i class="ring" onanimationend="this.remove()"></i><i class="ring" style="animation-delay:.25s" onanimationend="this.remove()"></i><i class="ring" style="animation-delay:.5s" onanimationend="this.remove()"></i>');
 const sx=S.ra==1?0:ix,TT=[1.2,1.7,2.1,2.6][sx],TD=TT*1000+300,SD=[900,1500,2100,2800][sx],T0=sx?900:600,
 sc=()=>pk.querySelector(".sc"),
 tun=()=>{sc().innerHTML=`<div class="tun" style="--tt:${TT}s">${XTS}${Array.from({length:9},(_,i)=>`<div class="fr" style="--i:${i}"><i class="st a"></i><i class="st b"></i></div>`).join("")}<div class="fgl" style="animation-duration:${TD}ms"></div><div class="ex">${p.f}</div>${XPL(TD)}</div>`},
 fz=c=>Array.from({length:[10,16,24,36][sx]},()=>`<i class="fz" style="--dx:${((Math.random()-.5)*120+(c=="l"?40:-40))|0}px;--dy:-${(120+Math.random()*(160+sx*50))|0}px;animation-delay:${(Math.random()*1.1).toFixed(2)}s"></i>`).join(""),
 std=()=>{const tx=`KICKAVIZ ★ ${pn(k).toUpperCase()} ★ ${t.tier[ix].toUpperCase()} ★ `;sc().innerHTML=`<div class="std ha"><div class="crowd c1"></div><div class="crowd c2"></div><div class="tw">${Array.from({length:34},()=>`<i style="left:${Math.random()*100}%;top:${14+Math.random()*44}%;animation-delay:${(Math.random()*1.4).toFixed(2)}s"></i>`).join("")}</div><div class="led"><span>${tx.repeat(8)}</span></div><div class="grass"></div><div class="cone l"></div><div class="cone r"></div><div class="fnt l">${fz("l")}</div><div class="fnt r">${fz("r")}</div><div class="emb"><b>${p.f}</b></div>${ACT(k,SD,AB[k])}</div>`},
 ped=()=>{const e=pk.querySelector(".emb");if(e)e.remove();if(!pk.querySelector(".ped")&&sc())sc().insertAdjacentHTML("beforeend",'<div class="ped"></div>')};
 if(S.ra!=2)SND.pack(sx);
 if(S.ra==2){q(card,50)}
 else{
  q(()=>{tun();show("")},T0);
  q(()=>{const e=pk.querySelector(".ex");if(e)e.classList.add("on")},T0+TD-1000);
  q(()=>{flash();ps()},T0+TD);
  q(()=>{flash();std();show("");if(sx>1)rg()},T0+TD+800);
  if(sx==3){q(()=>pk.classList.add("shk"),T0+TD+800+1200);q(()=>{flash();rg();show(`<div class="legt">${t.tier[3].toUpperCase()}</div>`)},T0+TD+800+SD);q(()=>{cf();card()},T0+TD+800+SD+1300)}
  else q(()=>{if(sx==2)cf();card()},T0+TD+800+SD)}
 $(".pkskip").onclick=card}
const phC=b=>{const w=b.split("-"),nm=[b,b.replace(/s$/,""),w[w.length-1]],c=[];nm.filter((n,i)=>n&&nm.indexOf(n)==i).forEach(n=>[n,n[0].toUpperCase()+n.slice(1)].forEach(m=>["","photos/"].forEach(d=>["jpeg","jpg","png"].forEach(e=>{const u=d+m+"."+e;if(!c.includes(u))c.push(u)}))));return c};
function PHE(i){const b=(i.dataset.s||"").replace(/\.\w+$/,""),c=phC(b),k=+(i.dataset.t||1);if(k<c.length){i.dataset.t=k+1;i.src=c[k]}else i.remove()}
// ---- QCM : mauvaises réponses cohérentes (même type de situation, même famille de poste, erreurs classiques du foot)
let ALQ=null;
const FAM={G:"G",D:"D",LD:"D",LG:"D",MDC:"M",M:"M",MOC:"M",ALD:"A",ALG:"A",A:"A",BU:"A"};
const TOP=[["corner"],["penalty","pénalty"],["coup franc","coup-franc"],["mur"],["tireur"],["hors-jeu","hors jeu","piege"],["poteau"],["gardien"],["surface"],["cloche","aerien"],["main"]];
const STOP=new Set("le la les un une des de du d l et ou en au aux a ton ta tes son sa ses te se ce que qui qu pour par sur sous vers avec sans dans entre est es sont pas plus puis tout tous toute si il elle ils elles lui leur leurs mais comme quand ne y fais fait faire quel quelle tu je on".split(" "));
const toks=s=>N(s).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOP.has(w));
const topics=s=>{const v=N(s);return TOP.map((g,i)=>g.some(w=>v.includes(N(w)))?i:-1).filter(i=>i>=0)};
const cpt=a=>{const v=N(a),tk=v.split(/[^a-z0-9]+/).filter(Boolean),r=new Set();SYN.forEach((g,i)=>{if(g.some(w=>wm(v,tk,w)))r.add(i)});return r};
const jac=(a,b)=>{const A=new Set(a),B=new Set(b);let i=0;A.forEach(w=>B.has(w)&&i++);return i/Math.max(1,A.size+B.size-i)};
const ERN=["Rester immobile et attendre que le ballon vienne jusqu’à toi.","Courir dans tous les sens sans regarder où sont tes partenaires.","Crier pour appeler le ballon ou une consigne sans te déplacer.","Ne pas regarder autour de toi et décider au dernier moment.","Rester loin du jeu, sans aider personne dans l’action.","Faire comme si l’action ne te concernait pas et attendre.","Suivre le ballon des yeux sans te soucier de ton adversaire ni de tes partenaires."];
const VD=new Set("revenir reculer ralentir fermer couper presser mettre marquer couvrir suivre coller redescendre repousser degager surveiller prendre venir sortir repartir glisser".split(" ")),VA=new Set("avancer jouer passer attaquer sprinter accelerer relancer servir lancer frapper conduire courir faire demarquer ecarter proposer tenter combiner appeler partir arriver changer controler deviner aller decaler monter".split(" "));
const dirOf=(a,c)=>{if(c=="Offensif")return"a";if(c=="Défensif")return"d";const w=N(a).split(/[^a-z]+/).filter(Boolean);let i=0;while(["te","se","t","s","ne"].includes(w[i])&&i<2)i++;return VD.has(w[i])?"d":VA.has(w[i])?"a":"n"};
function qcmPool(){if(ALQ)return;const m=new Map(),add=(x,ks)=>{let e=m.get(x.a);if(!e){e={x,ks:new Set(),tk:toks(x.a),cp:cpt(x.a),dr:dirOf(x.a,x.c),tp:topics(x.a).concat(topics(x.q))};m.set(x.a,e)}ks.forEach(k=>e.ks.add(k))};
ORD.forEach(k=>Q[k].l.forEach(x=>add(x,[k])));PF.forEach(x=>add(x,ORD.filter(k=>k!="G")));PG.forEach(x=>add(x,["G"]));ALQ=[...m.values()]}
const nk=(q,a)=>{const v=N(a),tk=v.split(/[^a-z0-9]+/).filter(Boolean);return q.k.map(g=>idea(v,tk,g)).filter(Boolean).length};
function qcmOpts(q){qcmPool();const sh=a=>[...a].sort(()=>Math.random()-.5),me=ALQ.find(e=>e.x.a===q.a),ks=me?me.ks:new Set(st&&st.k?[st.k]:ORD),fams=new Set([...ks].map(k=>FAM[k])),gk=fams.size==1&&fams.has("G"),
ctx=topics(q.q+" "+q.a),mc=cpt(q.a),dq=dirOf(q.a,q.c),isG=e=>e.ks.size>0&&[...e.ks].every(k=>k=="G"),ok=(a,cp)=>{if(nk(q,a)>=1)return 0;if(jac(toks(q.a),toks(a))>.45)return 0;const c=cp||cpt(a),s=[...c].filter(i=>mc.has(i)).length;return s<2&&s/Math.max(1,Math.min(c.size,mc.size))<=.5};
// 1) erreurs classiques du bon type de situation (gardien / joueur de champ)
const lib=sh(gk?(ERG[q.c]||[]):(dq=='n'?ERN:ERR[dq])).filter(a=>nk(q,a)<2&&jac(toks(q.a),toks(a))<=.45&&[...cpt(a)].filter(i=>mc.has(i)).length<2);
// 2) réponses d'autres situations du même poste (même famille) et du même type, sans rapport avec la bonne réponse
const pool=sh(ALQ.filter(e=>e.x.a!==q.a&&isG(e)==gk&&e.x.c===q.c&&(dq=='n'?e.dr=='n':e.dr==dq)&&e.tp.every(i=>ctx.includes(i))&&[...e.ks].some(k=>fams.has(FAM[k]))&&ok(e.x.a,e.cp)).map(e=>e.x.a));
const pick=[];const add=a=>{if(a&&pick.length<3&&pick.every(p=>jac(toks(p),toks(a))<.5))pick.push(a)};
add(pool[0]);lib.forEach(add);pool.slice(1).forEach(add);
if(pick.length<3)sh(ALQ.filter(e=>e.x.a!==q.a&&isG(e)==gk&&nk(q,e.x.a)<1)).forEach(e=>add(e.x.a));
if(pick.length<3)sh(ALQ.filter(e=>e.x.a!==q.a&&isG(e)==gk&&!pick.includes(e.x.a))).slice(0,3-pick.length).forEach(e=>pick.push(e.x.a));
return sh([{t:q.a,ok:true},...pick.map(t=>({t,ok:false}))])}
function qcmUI(q){
 const on=S.qm==2||((S.qm||0)==0&&st.lv==0);st.qc=on;if(!on)return;dock.hidden=true;const o=qcmOpts(q);
 $(".qc").insertAdjacentHTML("afterend",`<div class="qo">${o.map((x,i)=>`<button class="qb" data-o="${i}"><span class="kn">${i+1}</span>${x.t}</button>`).join("")}</div>`);
 const bs=app.querySelectorAll("[data-o]");
 bs.forEach(b=>b.onclick=()=>{const x=o[+b.dataset.o];clearInterval(tm);bs.forEach((y,j)=>{y.disabled=true;y.classList.add(o[j].ok?"qy":(y===b?"qn":"qx"))});
  if(!x.ok&&q.t){const qo=app.querySelector(".qo");qo&&qo.insertAdjacentHTML("afterend",`<p class="hint" style="margin:10px 0 0">💡 ${E(q.t)}</p>`)}
  setTimeout(()=>{st.r.push({a:x.t,p:x.ok?2:0,hit:q.k.map(()=>x.ok),bo:false});if(++st.i<10)ask();else end()},x.ok?600:(q.t?3000:1100))});
  const kf=e=>{if(!document.body.contains(bs[0])){document.removeEventListener("keydown",kf);return}const i="1234".indexOf(e.key);if(i>=0&&bs[i]&&!bs[i].disabled){document.removeEventListener("keydown",kf);bs[i].click()}};document.addEventListener("keydown",kf)}
const hsh=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function daily(){
 cur=daily;dock.hidden=true;const pos=P.pos||PK||"M",pool=[...Q[pos].l,...(pos=="G"?PG:PF)],q=pool[hsh(day()+pos)%pool.length],done=P.dd===day();
 st=Object.assign({},st,{k:pos});
 const res=(ok,pick)=>`<div class="card" style="margin-top:12px"><b>${ok?"✅ Bonne réponse ! +20 ⚽":"❌ Pas tout à fait"}</b>${pick?`<p class="mu">Ta réponse : ${pick}</p>`:""}<p><b>Réponse attendue :</b> ${q.a}</p><p>${q.t}</p><p>🔥 Série : ${P.dstreak||0} jour${(P.dstreak||0)>1?"s":""} · Reviens demain !</p><button class="btn" id="dn">Continuer ▸</button></div>`;
 const o=done?null:qcmOpts(q);
 app.innerHTML=`<div class="sh"><b>🔥 Défi du jour</b><p>Une question par jour : bonne réponse = +20 ⚽ et ta série continue.</p></div>${svg(q.s)}<div class="qc"><h2 style="margin:0">${q.q}</h2></div>${done?res(P.dok,"")  :`<div class="qo">${o.map((x,i)=>`<button class="qb" data-o="${i}">${x.t}</button>`).join("")}</div>`}`;
 const fin=()=>{const d=$("#dn");if(d)d.onclick=()=>P.done?home():onboard()};fin();
 if(!done)app.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const x=o[+b.dataset.o],y=new Date(Date.now()-864e5).toISOString().slice(0,10);
  P.dstreak=(P.dd===y?(P.dstreak||0):0)+1;P.dd=day();P.dok=x.ok;if(x.ok)P.coins=(P.coins||0)+20;psave();
  app.querySelectorAll("[data-o]").forEach((z,j)=>{z.disabled=true;z.classList.add(o[j].ok?"qy":(z===b?"qn":"qx"))});
  $(".qo").insertAdjacentHTML("afterend",res(x.ok,x.t));fin()});
 scrollTo(0,0)}
function hl(){
 const b=$("#ban");let h="",f=null;
 if(cur===onboard){h=`<div class="bn"><span><b>⚡ Pas sûr ?</b><br>Essaie une question avant de choisir.</span><button class="btn" id="bt">Essayer ▸</button></div>`;f=daily}
 else if(cur===home&&!P.done){h=`<div class="bn"><span><b>🎯 Détermine ton niveau</b><br>Passe les tests pour régler ton niveau et ta carte.</span><button class="btn" id="bt">Tests ▸</button></div>`;f=tabTests}
 else if(cur===home&&P.dd!==day()){h=`<div class="bn"><span><b>🔥 Défi du jour</b><br>1 question · +20 ⚽ · série ${P.dstreak||0}</span><button class="btn" id="bt">Jouer ▸</button></div>`;f=daily}
 b.innerHTML=h;const x=$("#bt");if(x&&f)x.onclick=f}
function openBk(){
 const t=T(),sh=$("#sheet"),code="KV1."+btoa(unescape(encodeURIComponent(JSON.stringify({p:P,h:load(),s:S,l:LV})))),ta="width:100%;font:inherit;padding:10px;border-radius:12px;border:1px solid #8886;background:transparent;color:inherit";
 sh.innerHTML=`<div><div class="row"><h2 style="margin:0">💾 Sauvegarde</h2><button class="btn o" id="cl">${t.done}</button></div><p class="mu">Copie ce code et garde-le : il contient tes cartes, ton niveau et tes ballons. Colle-le sur un autre téléphone pour tout retrouver.</p><textarea id="bkc" readonly rows="4" style="${ta}">${code}</textarea><div class="row" style="margin:8px 0"><button class="btn" id="bkcp">Copier mon code</button></div><b>Restaurer</b><textarea id="bki" rows="3" placeholder="Colle ton code ici" style="${ta}"></textarea><div class="row" style="margin-top:8px"><button class="btn o" id="bkr">Restaurer</button></div><p id="bkm" class="mu"></p></div>`;
 $("#cl").onclick=closeSet;
 $("#bkcp").onclick=()=>{const e=$("#bkc");try{e.select();navigator.clipboard.writeText(code)}catch(x){}$("#bkm").textContent="Copié ✅"};
 $("#bkr").onclick=()=>{try{const v=$("#bki").value.trim();if(v.indexOf("KV1.")!=0)throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(v.slice(4)))));if(!o||!o.p)throw 0;localStorage.setItem("vdjp",JSON.stringify(o.p));localStorage.setItem("vdj",JSON.stringify(o.h||[]));localStorage.setItem("vdjs",JSON.stringify(o.s||{}));localStorage.setItem("vdjlv",o.l==null?1:o.l);location.reload()}catch(e){$("#bkm").textContent="Code invalide."}}}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const ldImg=c=>new Promise(res=>{let k=0;const go=()=>{if(k>=c.length)return res(null);const im=new Image();im.onload=()=>res(im);im.onerror=go;im.src=c[k++]};go()});
async function shareCard(tot){
 const p=st.pc,ix=p.ix,W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 const bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#0b1220");bg.addColorStop(1,["#4a2c10","#2b3340","#3a2a06","#6b5418"][ix]);x.fillStyle=bg;x.fillRect(0,0,W,H);
 const cols=[["#f0c9a0","#cd7f32","#7a4a1c"],["#ffffff","#c0c8d0","#7b8794"],["#4a3510","#14110a","#2a1d06"],["#ffffff","#f3d98b","#e8c25f"]][ix],cg=x.createLinearGradient(190,170,890,1130);cg.addColorStop(0,cols[0]);cg.addColorStop(.5,cols[1]);cg.addColorStop(1,cols[2]);
 x.fillStyle=cg;rr(x,190,170,700,960,50);x.fill();const ink=ix==2?"#ffe29a":ix==3?"#4a3305":"#1b1300";x.fillStyle=ink;x.textAlign="center";
 x.font="800 56px Georgia, serif";x.fillText(T().tier[ix].toUpperCase()+" · "+AB[st.k],540,262);
 x.font="130px serif";x.fillText(p.f,540,420);
 x.globalAlpha=.25;x.beginPath();x.arc(540,640,90,0,7);x.fill();x.beginPath();x.ellipse(540,880,190,160,0,Math.PI,0);x.fill();x.globalAlpha=1;
 const im=await ldImg(phC(slug(p.n)));if(im){const bw=420,bh=500,s=Math.max(bw/im.width,bh/im.height),sw=bw/s,sh=bh/s;x.save();rr(x,330,470,bw,bh,30);x.clip();x.drawImage(im,(im.width-sw)/2,0,sw,sh,330,470,bw,bh);x.restore()}
 x.fillStyle=ink;x.font=`800 ${Math.min(76,Math.floor(640/(p.n.length*.55)))}px Georgia, serif`;x.fillText(p.n,540,1040);
 x.font="700 46px system-ui, sans-serif";x.fillText(tot+"/20 au quiz Kickaviz",540,1100);
 x.fillStyle="#ffffff";x.font="700 42px system-ui, sans-serif";x.fillText("kickaviz.pages.dev",540,1260);
 const blob=await new Promise(r=>c.toBlob(r,"image/png")),f=new File([blob],"kickaviz-carte.png",{type:"image/png"});
 try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],text:T().shtxt(tot,pn(st.k))+" kickaviz.pages.dev"});else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="kickaviz-carte.png";a.click()}}catch(e){}}
(()=>{const cal=()=>document.documentElement.hasAttribute("data-calm")||matchMedia("(prefers-reduced-motion:reduce)").matches,pick=a=>a[Math.random()*a.length|0];
const D={fr:{g:["🔥 GOLAZO !","⚽ Quel cerveau !","🧠 Lecture de jeu de ouf !","🎯 En pleine lucarne !","👏 Classe mondiale !"],m:["👍 Pas mal !","🙂 Tu y es presque !","💪 Bonne idée, continue !"],b:["😅 Aïe, on se relève !","🧐 Pas tout à fait…","🥅 Poteau rentrant !"],sr:"Série",ti:["🧠 Cerveau de Xavi","🎯 Chef d’orchestre","⚡ Joueur en feu","🌱 Pépite en progrès","📚 Apprenti du vestiaire"]},
en:{g:["🔥 WHAT A GOAL!","⚽ Big brain!","🧠 Elite game reading!","🎯 Top bins!","👏 World class!"],m:["👍 Not bad!","🙂 Almost there!","💪 Good idea, keep going!"],b:["😅 Ouch, shake it off!","🧐 Not quite…","🥅 Off the post!"],sr:"Streak",ti:["🧠 Xavi-level brain","🎯 Playmaker","⚡ On fire","🌱 Rising talent","📚 Locker-room rookie"]}};
const combo=()=>{let n=0;for(let i=st.r.length-1;i>=0&&st.r[i].p>=2;i--)n++;return n};
function fx(r){const d=D[S.lg=="en"?"en":"fr"],k=r.p>=2?"g":r.p>0?"m":"b",c=combo();let e=document.getElementById("fx");if(e)e.remove();e=document.createElement("div");e.id="fx";e.className="fx "+k;e.innerHTML=`<b>${pick(d[k])}</b>${k=="g"&&c>=2?`<span>🔥 ${d.sr} x${c}</span>`:""}`;document.body.appendChild(e);setTimeout(()=>e.remove(),1500);
 if(k=="g"&&!cal()){const n=14+Math.min(c,5)*4;for(let i=0;i<n;i++){const a=Math.random()*6.283,rr=70+Math.random()*150,f=document.createElement("i");f.className="fxc";f.style.cssText=`--x:${Math.cos(a)*rr|0}px;--y:${Math.sin(a)*rr*.8|0}px;--r:${Math.random()*540|0}deg;background:hsl(${Math.random()*360|0} 90% 60%);animation-delay:${(Math.random()*.1).toFixed(2)}s`;f.onanimationend=()=>f.remove();document.body.appendChild(f)}}
 try{if(navigator.vibrate&&!cal())navigator.vibrate(k=="g"?[25,40,25]:k=="b"?60:15)}catch(x){}}
const _ask=ask;ask=function(){_ask();if(st&&st.r&&st.i>0&&st._fx!==st.i&&st.r[st.i-1]){st._fx=st.i;fx(st.r[st.i-1])}};
const _re=renderEnd;renderEnd=function(){_re();const tot=st.r.reduce((a,r)=>a+r.p,0),d=D[S.lg=="en"?"en":"fr"],t=tot>=20?0:tot>=17?1:tot>=13?2:tot>=9?3:4,pc=document.querySelector("#app .pc");if(pc)pc.insertAdjacentHTML("afterend",`<div class="ttl">${d.ti[t]}</div>`)};
})();
(()=>{const SEL=".pc,.mc:not(.lk),.fcard";let el=null;
const calm=()=>document.documentElement.hasAttribute("data-calm")||matchMedia("(prefers-reduced-motion:reduce)").matches;
const rst=e=>["--rx","--ry","--mx","--my"].forEach(p=>e.style.removeProperty(p));
const mv=ev=>{if(calm())return;const e=ev.target.closest&&ev.target.closest(SEL);if(el&&el!==e){rst(el);el=null}if(!e)return;el=e;const r=e.getBoundingClientRect(),px=Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)),py=Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height));e.style.setProperty("--ry",((px-.5)*22).toFixed(1)+"deg");e.style.setProperty("--rx",((.5-py)*22).toFixed(1)+"deg");e.style.setProperty("--mx",(px*100|0)+"%");e.style.setProperty("--my",(py*100|0)+"%")};
document.addEventListener("pointermove",mv);document.addEventListener("pointerdown",mv);
const up=ev=>{if(el&&ev.pointerType!=="mouse"){rst(el);el=null}};document.addEventListener("pointerup",up);document.addEventListener("pointercancel",up);
document.addEventListener("pointerleave",()=>{if(el){rst(el);el=null}},true)})();
$("#mn").onclick=openMenu;
$("#set").onclick=openSet;$("#logo").onclick=home;apply();
$("#go").onclick=submit;inp.onkeydown=e=>{if(e.key=="Enter")submit()};boot();dailyBonus();
