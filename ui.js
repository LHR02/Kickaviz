/* Écran de démarrage, navigation et barre du bas */
setTimeout(()=>{const e=document.getElementById("splash");if(e){e.classList.add("x");setTimeout(()=>e.remove(),600)}},1100);

(()=>{const nav=document.getElementById("nav");if(nav)nav.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;nav.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))});
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".mc");if(!c||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");c.style.transform=`perspective(600px) rotateY(${(x-.5)*16}deg) rotateX(${(.5-y)*16}deg) scale(1.04)`});
document.addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".mc");if(c&&!c.contains(e.relatedTarget))c.style.transform=""});
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest(".btn");if(!b)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)/3,i=document.createElement("i");i.className="rip";i.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),600)})})();

(()=>{const tb=document.getElementById("tb"),nav=document.getElementById("nav"),app=document.getElementById("app");if(!tb)return;
const go=[()=>home(),()=>tabCards(),()=>daily(),()=>tabShop(),()=>openMenu()];
tb.querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}go[i]();scrollTo(0,0)});
const sync=()=>{tb.hidden=false;let i=-1;try{i=cur===home?0:cur===tabCards?1:cur===tabShop?3:-1}catch(e){}
 tb.classList.toggle("no",i<0);if(i>=0)tb.style.setProperty("--i",i);
 tb.querySelectorAll("button").forEach((b,j)=>b.classList.toggle("on",j==i));
 const c=tb.querySelector(".cn");try{c.textContent="⚽ "+(P.coins||0)}catch(e){}};
new MutationObserver(sync).observe(app,{childList:true});new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:["hidden"]});sync()})()
