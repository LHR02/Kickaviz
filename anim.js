/* Animations complémentaires (terrain animé, ondulation au clic, compteurs) */
/* ===== V6 : animations complémentaires (terrain animé, ondulation au clic, compteurs) ===== */
(()=>{
const NS="http://www.w3.org/2000/svg",app=document.getElementById("app");
if(!app)return;
const calm=()=>document.documentElement.hasAttribute("data-calm")||matchMedia("(prefers-reduced-motion:reduce)").matches;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const mk=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};

/* Terrain : bandes de tonte, joueurs qui apparaissent puis suivent leurs flèches, ballon qui part */
function enhancePitch(sv){
  sv.dataset.fx="1";
  const first=sv.querySelector("rect");
  if(first){const g=mk("g",{class:"mow"});for(let i=0;i<8;i+=2)g.appendChild(mk("rect",{x:i*12.5,y:0,width:12.5,height:64,fill:"#fff",opacity:".06"}));first.after(g)}
  const circ=[...sv.querySelectorAll('circle[r="2.3"]')],lines=[...sv.querySelectorAll("line[stroke-dasharray]")],
        ballL=sv.querySelector('line[stroke="#000"]'),ballC=sv.querySelector('circle[r="1.5"]'),movers=[];
  let idx=0;
  circ.forEach(c=>{
    const txt=c.nextElementSibling,cx=+c.getAttribute("cx"),cy=+c.getAttribute("cy"),g=mk("g",{class:"pl"});
    g.style.setProperty("--d",(150+idx++*60)+"ms");
    c.before(g);g.appendChild(c);
    if(txt&&txt.tagName.toLowerCase()==="text")g.appendChild(txt);
    const ln=lines.find(l=>Math.abs(+l.getAttribute("x1")-cx)<.01&&Math.abs(+l.getAttribute("y1")-cy)<.01);
    if(ln)movers.push({g,dx:+ln.getAttribute("x2")-cx,dy:+ln.getAttribute("y2")-cy,s:0});
    else if(c.getAttribute("fill")==="#f5b301")g.before(mk("circle",{cx,cy,r:2.3,class:"pring"}));
  });
  if(ballC){
    const bx=+ballC.getAttribute("cx"),by=+ballC.getAttribute("cy"),g=mk("g",{class:"pl"});
    g.style.setProperty("--d","700ms");
    ballC.before(g);g.appendChild(ballC);
    if(ballL)movers.push({g,dx:+ballL.getAttribute("x2")-bx,dy:+ballL.getAttribute("y2")-by,s:.15});
  }
  return;
  const MV=2400,HOLD=1000,RS=700,TOT=MV+HOLD+RS,T0=performance.now()+1200;
  (function f(n){
    if(!sv.isConnected)return;
    let t=n-T0;if(t>=0)t%=TOT;
    movers.forEach(m=>{
      let e=0,op=1;
      if(t>=0){
        if(t<MV){const u=Math.min(1,Math.max(0,(t/MV-m.s)/(1-m.s)));e=ease(u)}
        else if(t<MV+HOLD)e=1;
        else{const r=(t-MV-HOLD)/RS;if(r<.5){e=1;op=1-r*2}else{e=0;op=(r-.5)*2}}
      }
      m.g.setAttribute("transform","translate("+(m.dx*e).toFixed(2)+" "+(m.dy*e).toFixed(2)+")");
      m.g.setAttribute("opacity",op.toFixed(2));
    });
    requestAnimationFrame(f);
  })(performance.now());
}

/* Notes de la carte de fin : compteur qui monte */
function countUp(el){
  if(el.dataset.cu)return;el.dataset.cu="1";
  const to=parseInt(el.textContent,10);if(isNaN(to)||calm())return;
  const t0=performance.now()+700;el.textContent="0";
  (function f(n){const q=Math.min(1,Math.max(0,(n-t0)/1100));el.textContent=Math.round(to*(1-Math.pow(1-q,3)));if(q<1&&el.isConnected)requestAnimationFrame(f)})(performance.now());
}

const run=()=>{
  app.querySelectorAll("svg.pitch:not([data-fx])").forEach(enhancePitch);
  app.querySelectorAll(".pc .st b").forEach(countUp);
};
new MutationObserver(run).observe(app,{childList:true});run();

/* Ondulation au toucher / clic */
document.addEventListener("pointerdown",e=>{
  if(calm())return;
  const t=e.target.closest&&e.target.closest(".btn,.cta,.qb,.seg button,.dot,.lkr,#bar button");
  if(!t||t.disabled)return;
  const r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,x=document.createElement("span");
  x.className="rpl";
  x.style.cssText="width:"+s+"px;height:"+s+"px;left:"+(e.clientX-r.left-s/2)+"px;top:"+(e.clientY-r.top-s/2)+"px";
  t.appendChild(x);
  x.addEventListener("animationend",()=>x.remove());setTimeout(()=>x.remove(),900);
},{passive:true});
})();
