(()=>{var w="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600&display=swap";function x(){if(document.querySelector("link[data-mc-fonts-cifras]"))return;let e=document.createElement("link");e.rel="stylesheet",e.href=w,e.dataset.mcFontsCifras="",document.head.appendChild(e)}var f=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function c(e,t){let s=new IntersectionObserver(o=>{o.some(n=>n.isIntersecting)&&(s.disconnect(),t())},{rootMargin:"0px 0px -15% 0px"});return s.observe(e),()=>s.disconnect()}var d=[[30,0],[28,80],[26,160],[24,240],[25,320],[22,400],[20,480],[18,560],[16,640],[12,700],[10,760],[14,820],[22,880],[34,930],[52,968],[76,996],[96,992],[84,960],[70,930],[58,890],[48,840],[44,780],[46,720],[44,660],[48,600],[50,540],[52,480],[54,420],[56,360],[58,300],[60,240],[62,180],[63,120],[61,60],[60,0]],u=[["Arica",0],["Antofagasta",138],["Valpara\xEDso",392],["Santiago",404],["Los R\xEDos",576],["Los Lagos",622],["Ays\xE9n",732],["Magallanes",938]];function y(e,t){let s=!1;for(let o=0,n=d.length-1;o<d.length;n=o++){let[i,l]=d[o],[a,r]=d[n];l>t!=r>t&&e<(a-i)*(t-l)/(r-l)+i&&(s=!s)}return s}function A(e){let t=[];for(let s=0;s<=120;s++)y(s,e)&&t.push(s);return t.length?(t[0]+t[t.length-1])/2:40}var v=[];for(let e=4;e<1e3;e+=11)for(let t=2;t<120;t+=11)y(t,e)&&v.push([t,e]);var C=`
/* La caja puede quedar sobre el texto de la tarjeta: solo las regiones reciben el mouse. */
:host { pointer-events: none; display: block; position: relative; width: 100%; height: 100%; min-height: 200px;
  --cel: #75CEF5; --sede: #F2A03D; --txt: #CFE6F4; }
svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.d { fill: rgba(117, 206, 245, 0.4); }
.lin { stroke: rgba(117, 206, 245, 0.6); stroke-width: 2; transition: stroke .25s; }
.anillo { fill: none; stroke: var(--cel); stroke-width: 1.5; opacity: 0; transform-box: fill-box; transform-origin: center; }
.r { fill: var(--cel); filter: drop-shadow(0 0 7px rgba(117, 206, 245, 0.85)); transform-box: fill-box; transform-origin: center; transition: transform .3s cubic-bezier(.2, .7, .2, 1), fill .25s; }
.txt { fill: var(--txt); font: 600 30px 'Space Grotesk', system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; transition: fill .25s; }
.sede .r { fill: var(--sede); filter: drop-shadow(0 0 8px rgba(242, 160, 61, 0.9)); }
.sede .anillo { stroke: var(--sede); }
.sede .lin { stroke: rgba(242, 160, 61, 0.7); }
.pre { fill: var(--sede); }
.reg { cursor: default; pointer-events: auto; }
.reg:hover .r { transform: scale(1.5); fill: #fff; }
.reg:hover .txt, .reg:hover .pre { fill: #fff; }
.reg:hover .lin { stroke: #8FD8FF; }
.sede:hover .lin { stroke: #FFC37A; }
/* Entrada: los puntos de norte a sur y despu\xE9s las regiones (la maqueta: GSAP con stagger). */
.mov .d { opacity: 0; transition: opacity .4s ease-out; transition-delay: calc(var(--i) * 4ms); }
.mov .reg { opacity: 0; translate: -10px 0; transition: opacity .6s ease-out, translate .6s ease-out; transition-delay: calc(.6s + var(--i) * 120ms); }
.mov.on .d, .mov.on .reg { opacity: 1; translate: 0 0; }
.on .anillo { animation: pulso 3.6s ease-out infinite; animation-delay: calc(1.2s + var(--i) * 120ms); }
@keyframes pulso { from { transform: scale(0.8); opacity: 0.55; } to { transform: scale(1.9); opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .anillo { animation: none !important; opacity: .6; }
  .r, .txt, .lin { transition: none; }
}`,h=class extends HTMLElement{static get observedAttributes(){return["sedes","label-sede","label"]}connectedCallback(){this.root||(x(),this.root=this.attachShadow({mode:"open"}),this.still=matchMedia("(prefers-reduced-motion: reduce)").matches),this.render(),this.stopWatching=c(this,()=>this.svg?.classList.add("on"))}disconnectedCallback(){this.stopWatching?.(),this.stopWatching=null}attributeChangedCallback(){this.root&&this.render()}render(){let t=(this.getAttribute("sedes")??"Los Lagos,Ays\xE9n").split(",").map(i=>i.trim().toLowerCase()).filter(Boolean),s=this.getAttribute("label-sede")||"Sede";this.setAttribute("role","img"),this.setAttribute("aria-label",this.getAttribute("label")||`Mapa de Chile con ${u.length} regiones marcadas, de Arica a Magallanes; sedes en ${t.length?u.filter(([i])=>t.includes(i.toLowerCase())).map(([i])=>i).join(" y "):"ninguna"}`);let o=v.map(([i,l],a)=>`<circle class="d" cx="${i}" cy="${l}" r="3.4" style="--i:${a}"/>`).join(""),n=u.map(([i,l],a)=>{let r=Math.max(6,l),m=A(r),g=a===2?r-18:a===3?r+34:a===4?r-8:a===5?r+30:r+10,b=t.includes(i.toLowerCase()),k=b?" sede":"",$=(b?`<tspan class="pre">${f(s)} </tspan>`:"")+f(i);return`<g class="reg${k}" style="--i:${a}"><line class="lin" x1="${m}" y1="${r}" x2="-30" y2="${g-10}"/><circle class="anillo" cx="${m}" cy="${r}" r="10" style="--i:${a}"/><circle class="r" cx="${m}" cy="${r}" r="8"/><text class="txt" x="-40" y="${g}" text-anchor="end">${$}</text></g>`}).join("");this.root.innerHTML=`<style>${C}</style><svg viewBox="-370 -20 510 1040" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" class="${this.still?"":"mov"}">${o}${n}</svg>`,this.svg=this.root.querySelector("svg")}};var S=`
:host { display: block; --on: #00569A; --halo: rgba(36, 137, 204, .8); --anillo: rgba(36, 137, 204, .14); --off: rgba(8, 54, 90, .3); }
:host([theme="dark"]) { --on: #56ACDE; --halo: rgba(86, 172, 222, .6); --anillo: rgba(86, 172, 222, .14); --off: rgba(232, 241, 247, .3); }
/* Una sola fila siempre: el ancho lo da la tarjeta (10 puntos: 252 px, o 212 en celular). */
ol { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: nowrap; gap: 8px; }
li { flex: none; }
li { width: 18px; height: 18px; box-sizing: border-box; border-radius: 50%; border: 1px solid var(--off);
  transition: background-color .35s ease, border-color .35s ease, box-shadow .35s ease; }
li.on { background: var(--on); border-color: var(--on); box-shadow: 0 0 0 3px var(--anillo), 0 0 16px var(--halo); }
@media (max-width: 750px) { li { width: 14px; height: 14px; } }
@media (prefers-reduced-motion: reduce) { li { transition: none; } }`,p=class extends HTMLElement{static get observedAttributes(){return["on","total","theme"]}connectedCallback(){this.root||(this.root=this.attachShadow({mode:"open"}),this.still=matchMedia("(prefers-reduced-motion: reduce)").matches),this.setAttribute("aria-hidden","true"),this.render(),this.stopWatching=c(this,()=>this.light())}disconnectedCallback(){this.stopWatching?.(),this.timers?.forEach(clearTimeout)}attributeChangedCallback(){this.root&&(this.render(),this.lit&&this.light(!0))}count(t,s){let o=parseInt(this.getAttribute(t),10);return Number.isFinite(o)&&o>=0?o:s}render(){let t=Math.min(30,this.count("total",10));this.root.innerHTML=`<style>${S}</style><ol>${"<li></li>".repeat(t)}</ol>`,this.dots=[...this.root.querySelectorAll("li")]}light(t=!1){this.lit=!0,this.timers?.forEach(clearTimeout);let s=this.count("on",7);this.timers=this.dots.map((o,n)=>n>=s?0:t||this.still?(o.classList.add("on"),0):setTimeout(()=>o.classList.add("on"),n*90))}};customElements.get("mc-mapa-chile")||customElements.define("mc-mapa-chile",h);customElements.get("mc-puntos")||customElements.define("mc-puntos",p);})();
