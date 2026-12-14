(()=>{var $="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600&display=swap";function y(){if(document.querySelector("link[data-mc-fonts-cifras]"))return;let e=document.createElement("link");e.rel="stylesheet",e.href=$,e.dataset.mcFontsCifras="",document.head.appendChild(e)}var h=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function m(e,t){let s=new IntersectionObserver(o=>{o.some(r=>r.isIntersecting)&&(s.disconnect(),t())},{rootMargin:"0px 0px -15% 0px"});return s.observe(e),()=>s.disconnect()}var p=[[30,0],[28,80],[26,160],[24,240],[25,320],[22,400],[20,480],[18,560],[16,640],[12,700],[10,760],[14,820],[22,880],[34,930],[52,968],[76,996],[96,992],[84,960],[70,930],[58,890],[48,840],[44,780],[46,720],[44,660],[48,600],[50,540],[52,480],[54,420],[56,360],[58,300],[60,240],[62,180],[63,120],[61,60],[60,0]],f=[["Arica",0],["Antofagasta",138],["Valpara\xEDso",392],["Santiago",404],["Los R\xEDos",576],["Los Lagos",622],["Ays\xE9n",732],["Magallanes",938]];function v(e,t){let s=!1;for(let o=0,r=p.length-1;o<p.length;r=o++){let[d,c]=p[o],[i,l]=p[r];c>t!=l>t&&e<(i-d)*(t-c)/(l-c)+d&&(s=!s)}return s}function A(e){let t=[];for(let s=0;s<=120;s++)v(s,e)&&t.push(s);return t.length?(t[0]+t[t.length-1])/2:40}var k=[];for(let e=4;e<1e3;e+=11)for(let t=2;t<120;t+=11)v(t,e)&&k.push([t,e]);var w=`
:host { display: block; position: relative; width: 100%; height: 100%; min-height: 200px;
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
.sede .txt { fill: #FFD29A; }
.reg { cursor: default; }
.reg:hover .r { transform: scale(1.5); fill: #fff; }
.reg:hover .txt { fill: #fff; }
.reg:hover .lin { stroke: #8FD8FF; }
.sede:hover .lin { stroke: #FFC37A; }
.ley { font: 600 22px 'Space Grotesk', system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; fill: var(--txt); }
/* Entrada: los puntos de norte a sur y despu\xE9s las regiones (la maqueta: GSAP con stagger). */
.mov .d { opacity: 0; transition: opacity .4s ease-out; transition-delay: calc(var(--i) * 4ms); }
.mov .reg, .mov .ley-g { opacity: 0; translate: -10px 0; transition: opacity .6s ease-out, translate .6s ease-out; transition-delay: calc(.6s + var(--i) * 120ms); }
.mov.on .d, .mov.on .reg, .mov.on .ley-g { opacity: 1; translate: 0 0; }
.on .anillo { animation: pulso 3.6s ease-out infinite; animation-delay: calc(1.2s + var(--i) * 120ms); }
@keyframes pulso { from { transform: scale(0.8); opacity: 0.55; } to { transform: scale(1.9); opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .anillo { animation: none !important; opacity: .6; }
  .r, .txt, .lin { transition: none; }
}`,g=class extends HTMLElement{static get observedAttributes(){return["sedes","label-sedes","label-clientes","label"]}connectedCallback(){this.root||(y(),this.root=this.attachShadow({mode:"open"}),this.still=matchMedia("(prefers-reduced-motion: reduce)").matches),this.render(),this.stopWatching=m(this,()=>this.svg?.classList.add("on"))}disconnectedCallback(){this.stopWatching?.(),this.stopWatching=null}attributeChangedCallback(){this.root&&this.render()}render(){let t=(this.getAttribute("sedes")??"Los Lagos,Ays\xE9n").split(",").map(i=>i.trim().toLowerCase()).filter(Boolean),s=this.getAttribute("label-sedes")||"Sedes",o=this.getAttribute("label-clientes")||"Clientes";this.setAttribute("role","img"),this.setAttribute("aria-label",this.getAttribute("label")||`Mapa de Chile con ${f.length} regiones marcadas, de Arica a Magallanes; sedes en ${t.length?f.filter(([i])=>t.includes(i.toLowerCase())).map(([i])=>i).join(" y "):"ninguna"}`);let r=k.map(([i,l],n)=>`<circle class="d" cx="${i}" cy="${l}" r="3.4" style="--i:${n}"/>`).join(""),d=f.map(([i,l],n)=>{let a=Math.max(6,l),x=A(a),b=n===2?a-18:n===3?a+34:n===4?a-8:n===5?a+30:a+10;return`<g class="reg${t.includes(i.toLowerCase())?" sede":""}" style="--i:${n}"><line class="lin" x1="${x}" y1="${a}" x2="-30" y2="${b-10}"/><circle class="anillo" cx="${x}" cy="${a}" r="10" style="--i:${n}"/><circle class="r" cx="${x}" cy="${a}" r="8"/><text class="txt" x="-40" y="${b}" text-anchor="end">${h(i)}</text></g>`}).join(""),c=`<g class="ley-g" style="--i:${f.length}"><circle cx="-260" cy="822" r="8" fill="var(--sede)"/><text class="ley" x="-240" y="830">${h(s)}</text><circle cx="-260" cy="862" r="8" fill="var(--cel)"/><text class="ley" x="-240" y="870">${h(o)}</text></g>`;this.root.innerHTML=`<style>${w}</style><svg viewBox="-290 -20 430 1040" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" class="${this.still?"":"mov"}">${r}${d}${c}</svg>`,this.svg=this.root.querySelector("svg")}};var C=`
:host { display: block; --on: #00569A; --halo: rgba(36, 137, 204, .8); --anillo: rgba(36, 137, 204, .14); --off: rgba(8, 54, 90, .3); }
:host([theme="dark"]) { --on: #56ACDE; --halo: rgba(86, 172, 222, .6); --anillo: rgba(86, 172, 222, .14); --off: rgba(232, 241, 247, .3); }
/* Una sola fila siempre: el ancho lo da la tarjeta (10 puntos: 252 px, o 212 en celular). */
ol { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: nowrap; gap: 8px; }
li { flex: none; }
li { width: 18px; height: 18px; box-sizing: border-box; border-radius: 50%; border: 1px solid var(--off);
  transition: background-color .35s ease, border-color .35s ease, box-shadow .35s ease; }
li.on { background: var(--on); border-color: var(--on); box-shadow: 0 0 0 3px var(--anillo), 0 0 16px var(--halo); }
@media (max-width: 750px) { li { width: 14px; height: 14px; } }
@media (prefers-reduced-motion: reduce) { li { transition: none; } }`,u=class extends HTMLElement{static get observedAttributes(){return["on","total","theme"]}connectedCallback(){this.root||(this.root=this.attachShadow({mode:"open"}),this.still=matchMedia("(prefers-reduced-motion: reduce)").matches),this.setAttribute("aria-hidden","true"),this.render(),this.stopWatching=m(this,()=>this.light())}disconnectedCallback(){this.stopWatching?.(),this.timers?.forEach(clearTimeout)}attributeChangedCallback(){this.root&&(this.render(),this.lit&&this.light(!0))}count(t,s){let o=parseInt(this.getAttribute(t),10);return Number.isFinite(o)&&o>=0?o:s}render(){let t=Math.min(30,this.count("total",10));this.root.innerHTML=`<style>${C}</style><ol>${"<li></li>".repeat(t)}</ol>`,this.dots=[...this.root.querySelectorAll("li")]}light(t=!1){this.lit=!0,this.timers?.forEach(clearTimeout);let s=this.count("on",7);this.timers=this.dots.map((o,r)=>r>=s?0:t||this.still?(o.classList.add("on"),0):setTimeout(()=>o.classList.add("on"),r*90))}};customElements.get("mc-mapa-chile")||customElements.define("mc-mapa-chile",g);customElements.get("mc-puntos")||customElements.define("mc-puntos",u);})();
