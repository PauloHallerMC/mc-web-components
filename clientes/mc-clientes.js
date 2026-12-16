(()=>{var W=`
/* Wix le pone al Custom Element el ancho y el alto m\xEDnimo del editor (.DURcgf > :first-child { width:
   var(--custom-element-width); min-height: var(--custom-element-height) }), y dentro de su caja flex, sin ancho, mide lo
   de su contenido. Aqu\xED manda el contenido: todo el ancho y el alto que necesite. Con !important, la regla del componente
   gana a la de la p\xE1gina. */
:host { display: block; width: 100% !important; min-width: 0; min-height: 0 !important; position: relative; color: #E8F1F7; font: 400 16px/1.5 Inter, 'Open Sans', Arial, sans-serif;
  -webkit-tap-highlight-color: transparent; }
:host([hidden]) { display: none; }
*, ::before, ::after { box-sizing: border-box; }
img { display: block; }
/* Sin datos todav\xEDa (el c\xF3digo de Inicio los pone al cargar la p\xE1gina; en el editor no corre): se reserva el lugar. */
.wait { height: 420px; }
.m.wait { height: 400px; }

/* Vidrio: apariencia ligera, lectura firme (base azul que sostiene el texto blanco sobre la foto). */
.glass { background: linear-gradient(160deg, rgba(232,241,247,.12), rgba(232,241,247,.02) 55%), rgba(6,22,36,.56);
  border: 1px solid rgba(232,241,247,.2); -webkit-backdrop-filter: blur(14px) saturate(1.15); backdrop-filter: blur(14px) saturate(1.15);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 24px 60px -24px rgba(2,10,18,.5); color: #E8F1F7; }
/* Logos en blanco: vienen en color y con fondo transparente. */
.lo { width: auto; object-fit: contain; filter: brightness(0) invert(1); flex: none; user-select: none; -webkit-user-drag: none; }
.wm { display: flex; align-items: center; gap: 10px; min-height: 26px; color: #C9D8E2;
  font: 800 16px/1.2 Montserrat, Arial, sans-serif; letter-spacing: .02em; text-transform: uppercase; }
.wm .lo { height: 26px; max-width: 96px; opacity: .82; }
.av { width: 44px; height: 44px; flex: none; border-radius: 50%; display: grid; place-items: center; overflow: hidden;
  font: 700 13px Montserrat, Arial, sans-serif; color: #0A1A28; background: linear-gradient(150deg, #CFE3EF, #7FB6D8);
  box-shadow: 0 0 0 2px rgba(232,241,247,.18); }
.av img { width: 100%; height: 100%; object-fit: cover; }
.who { display: flex; align-items: center; gap: 12px; font: 600 14px/1.35 Inter, Arial, sans-serif; }
.who small { display: block; font-weight: 400; font-size: 12px; color: #A9C6D8; }
blockquote { quotes: "\xAB" "\xBB" "\u201C" "\u201D"; }
:host(:lang(en)) blockquote { quotes: "\u201C" "\u201D" "\u2018" "\u2019"; }
blockquote::before { content: open-quote; }
blockquote::after { content: close-quote; }
.gl { position: absolute; right: 26px; bottom: 20px; width: 40px; height: 34px; color: #E8F1F7; opacity: .16; pointer-events: none; }

/* Tarjeta del carrusel (cita o cliente). --kh: alto de todas, el de la cita m\xE1s larga (m\xEDnimo 330; 320 compacto). */
.k { position: absolute; top: 0; width: 400px; height: var(--kh, 330px); margin: 0; border-radius: 18px; padding: 28px 30px;
  display: flex; flex-direction: column; transition: scale .3s, translate .3s, border-color .3s, box-shadow .3s; }
.m .k { width: 282px; padding: 22px; }
.k blockquote { margin: auto 0; padding: 16px 0; font: 500 20px/1.45 Inter, Arial, sans-serif; letter-spacing: -.01em; color: #F2F7FA; }
.m .k blockquote { font-size: 16px; }
.k .who { padding-right: 56px; }
.m .gl { right: 18px; bottom: 16px; width: 30px; }

/* Carrusel plano. Recorta solo a lo ancho: as\xED la tarjeta que sube con el mouse no se corta arriba. */
.ringv { position: relative; height: var(--kh, 330px); overflow: hidden; touch-action: pan-y; cursor: grab; }
@supports (overflow: clip) { .ringv { overflow: visible; overflow-x: clip; } }
.ring { position: absolute; left: 50%; top: 0; width: 0; height: 100%; }
.ring .k { will-change: transform; }
.kc { align-items: center; justify-content: center; text-align: center; gap: 10px; }
.kc .lo { height: 66px; max-width: 220px; margin-bottom: 8px; opacity: .9; }
.kc b { font: 800 24px/1.2 Montserrat, Arial, sans-serif; letter-spacing: .02em; color: #E8F1F7; text-transform: uppercase; }
.kc small { font: 500 14px Inter, Arial, sans-serif; color: #A9C6D8; }
.m .kc .lo { height: 54px; max-width: 180px; }
.m .kc b { font-size: 20px; }
.cstat { display: flex; justify-content: center; gap: 28px; height: var(--kh, 330px); }
.cstat .k { position: relative; }
.m .cstat { gap: 16px; padding: 0 16px; }
.dragging { cursor: grabbing; }
.dragging * { user-select: none; -webkit-user-select: none; }

/* Puntos: botones de 24 px (\xE1rea t\xE1ctil m\xEDnima), con el punto de 7. */
.ctl { position: relative; display: flex; justify-content: center; margin-top: 18px; }
.dots { display: flex; }
.dots button { width: 24px; height: 24px; margin: 0; padding: 0; border: 0; background: none; display: grid; place-items: center;
  cursor: pointer; -webkit-appearance: none; appearance: none; }
.dots button::before { content: ''; width: 7px; height: 7px; border-radius: 4px; background: rgba(255,255,255,.5); transition: width .3s, background .3s; }
.dots button.on::before { width: 20px; background: #FFF; }
/* Con cambio autom\xE1tico, el punto activo es una barra que se llena en lo que falta para la siguiente cita. */
.tick .dots button.on::before { width: 28px; background: linear-gradient(90deg, #FFF calc(var(--mc-t, 0) * 100%), rgba(255,255,255,.35) 0); }
.ringv:focus-visible, .dest:focus-visible { outline: 3px solid #FFF; outline-offset: 4px; }
.dots button:focus-visible, .lg:focus-visible { outline: 2px solid #FFF; outline-offset: 2px; border-radius: 6px; }
:focus:not(:focus-visible) { outline: none; }

/* Tarjeta grande (hasta 4 tarjetas en el carrusel principal), alineada con el t\xEDtulo. */
.dest { position: relative; max-width: 900px; margin: 0 63px; border-radius: 22px; padding: 40px 44px 34px; }
.dest[tabindex] { cursor: grab; touch-action: pan-y; }
.m .dest { margin: 0 16px; padding: 26px 22px 24px; }
.dest blockquote { margin: 26px 0 30px; max-width: 760px; font: 500 30px/1.38 Inter, Arial, sans-serif; letter-spacing: -.015em; color: #F2F7FA; }
.m .dest blockquote { font-size: 19px; margin: 18px 0 22px; }
.dest .gl { width: 56px; height: 48px; right: 36px; bottom: 28px; }
/* Alto fijo con la tarjeta m\xE1s larga (lo mide clientes.js): al cambiar de cita no salta lo de abajo. */
.dq { min-height: 232px; display: flex; flex-direction: column; justify-content: center; }
.m .dq { min-height: 300px; }
.dest.isc .gl { opacity: 0; }
.dcl { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.dcl .lo { height: 64px; max-width: 240px; margin-bottom: 6px; }
.dcl b { font: 800 34px/1.2 Montserrat, Arial, sans-serif; letter-spacing: .02em; color: #F2F7FA; text-transform: uppercase; }
.dcl small { font: 500 16px Inter, Arial, sans-serif; color: #A9C6D8; }
.m .dcl b { font-size: 24px; }
.m .dcl .lo { height: 52px; max-width: 200px; }
.fade { transition: opacity .4s; }
.fade.out { opacity: 0; }

/* Fila de clientes: una sola, nunca doble. Sin cajas, sobre una banda oscura muy suave que llega de borde a borde de
   la pantalla (tambi\xE9n en pantallas de m\xE1s de 1600 px, donde la secci\xF3n deja de crecer). Quieta si cabe; si no,
   avanza hacia la derecha, al rev\xE9s que el carrusel. */
.lgs { position: relative; isolation: isolate; margin-top: 18px; padding: 24px 63px; }
.lgs::before { content: ''; position: absolute; z-index: -1; top: 0; bottom: 0; left: calc(50% - 50vw); right: calc(50% - 50vw);
  pointer-events: none; background: linear-gradient(180deg, rgba(6,22,36,0), rgba(6,22,36,.22) 30%, rgba(6,22,36,.22) 70%, rgba(6,22,36,0)); }
.lgs.solo { margin-top: 8px; }
.lgs.mv { padding-inline: 0; }
.lr { display: flex; justify-content: center; gap: 16px; }
.mv .lr { display: block; position: relative; height: 56px; overflow: hidden; touch-action: pan-y; cursor: grab;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
@supports (overflow: clip) { .mv .lr { overflow: clip; } }
.mv .lg { position: absolute; left: 0; top: 4px; will-change: transform; }
.lg { position: relative; display: flex; align-items: center; gap: 12px; flex: none; margin: 0; padding: 8px 14px; border-radius: 999px;
  border: 1px solid transparent; background: none; color: #F5F9FB; font: inherit; text-align: left;
  transition: scale .25s, background .25s, border-color .25s; }
.lg .lo { height: 32px; max-width: 96px; }
.lg span { font: 800 16px/1.1 Montserrat, Arial, sans-serif; letter-spacing: .02em; white-space: nowrap; text-transform: uppercase; }
.lg small { display: block; margin-top: 3px; font: 500 11.5px/1.3 Inter, Arial, sans-serif; letter-spacing: 0; color: #DCE9F1; text-transform: none; }
/* Comilla de cierre (Paulo, 2026-12-16): el mismo dibujo girado media vuelta. */
.lg .qd { width: 14px; height: 12px; color: #56ACDE; margin-left: 2px; flex: none; transform: rotate(180deg); }
button.lg { cursor: pointer; -webkit-appearance: none; appearance: none; }
/* El cliente de la cita que se est\xE1 viendo arriba va subrayado. */
.lg.on::after { content: ''; position: absolute; left: 14px; right: 14px; bottom: 1px; height: 2px; border-radius: 2px; background: #56ACDE; }
.m .lgs { margin-top: 14px; padding: 18px 12px; }
.m .lgs.mv { padding-inline: 0; }
.m .lg { gap: 9px; padding: 8px 10px; }
.m .lg .lo { height: 26px; max-width: 80px; }
.m .lg span { font-size: 13.5px; }
.m .lg small { font-size: 10.5px; }

/* Hover solo donde hay mouse (en el celular el \xABhover\xBB queda pegado despu\xE9s de tocar). La tarjeta sube un poco, se
   agranda apenas y el borde toma el celeste de la marca. scale y translate son propiedades aparte del transform: no
   pisan la posici\xF3n del carrusel. */
@media (hover: hover) {
  .k:hover { scale: 1.035; translate: 0 -6px; border-color: rgba(86,172,222,.7);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 0 0 1px rgba(86,172,222,.35), 0 34px 70px -24px rgba(2,10,18,.65); }
  .ring .k:hover { z-index: 2; }
  .lg:hover { scale: 1.06; }
}
@media (prefers-reduced-motion: reduce) {
  .fade, .dots button::before, .lg, .k { transition: none; }
  .lg:hover, .k:hover { scale: none; translate: none; }
}
`;var _={clients:60,testimonials:24},M=(t,e)=>typeof t=="string"?t.replace(/\s+/g," ").trim().slice(0,e):"";function U(t){if(typeof t!="string"||!t)return null;let e=/^wix:image:\/\/v1\/([\w.~-]+)\/[^#?]*(?:#(.*))?$/.exec(t);if(e){let o=new URLSearchParams(e[2]||"");return{media:e[1],w:+o.get("originWidth")||0,h:+o.get("originHeight")||0}}return e=/^wix:vector:\/\/v1\/([\w.~-]+\.svg)\//.exec(t),e?{url:`https://static.wixstatic.com/shapes/${e[1]}`,w:0,h:0}:/^https:\/\/[^\s"'<>]+$/.test(t)?{url:t,w:0,h:0}:null}function z(t,e){if(!t)return"";if(t.url)return t.url;let o=(/\.(\w+)$/.exec(t.media)||[,"png"])[1].toLowerCase();return`https://static.wixstatic.com/media/${t.media}/v1/${e},enc_auto/i.${o}`}var B=t=>t.split(" ").filter(Boolean).slice(0,2).map(e=>e[0]).join("").toUpperCase();function G(t){if(t==null)return null;let e;try{e=JSON.parse(t)}catch{return null}if(!e||typeof e!="object")return null;let o=[],a=new Set;for(let n of Array.isArray(e.clients)?e.clients:[]){if(!n||typeof n!="object")continue;let d=M(String(n.id??""),80)||`c${o.length}`,r={id:d,name:M(n.name,80),industry:M(n.industry,60),logo:U(n.logo)};if(!(a.has(d)||!r.name&&!r.logo)&&(a.add(d),o.push(r),o.length>=_.clients))break}let s=[];for(let n of Array.isArray(e.testimonials)?e.testimonials:[]){if(!n||typeof n!="object")continue;let d=M(n.quote,600).replace(/^["“”«»'‘’\s]+|["“”«»'‘’\s]+$/g,"");if(d&&(s.push({client:M(String(n.client??""),80),quote:d,name:M(n.name,80),role:M(n.role,80),photo:U(n.photo)}),s.length>=_.testimonials))break}return{clients:o,testimonials:s}}function V({clients:t,testimonials:e}){let o=new Map(t.map(l=>[l.id,l])),a=e.map((l,f)=>({type:"t",t:l,i:f,c:o.get(l.client)||null})),s=new Set(a.filter(l=>l.c).map(l=>l.c.id)),n=t.filter(l=>!s.has(l.id)).map(l=>({type:"c",c:l})),d=a.length+n.length;if(!d)return{mode:"empty",items:[],row:[],cited:s};let r=d>=6;if(!a.length)return{mode:r?"row":"cards",items:r?[]:n,row:r?t:[],cited:s};let p=r?a:dt(a,n);return{mode:p.length<=4?"featured":"ring",items:p,row:r?t:[],cited:s}}function dt(t,e){let o=[];return t.forEach((a,s)=>{o.push(a);let n=Math.floor(s*e.length/t.length),d=Math.floor((s+1)*e.length/t.length);o.push(...e.slice(n,d))}),o}var X={es:{both:"Clientes y testimonios",testimonials:"Testimonios",clients:"Clientes",hint:"Arrastra o usa las flechas del teclado.",carousel:"carrusel",card:(t,e,o)=>`Tarjeta ${t} de ${e}${o?`: ${o}`:""}`,seeQuote:t=>`Ver el testimonio de ${t}`},en:{both:"Clients and testimonials",testimonials:"Testimonials",clients:"Clients",hint:"Drag or use the arrow keys.",carousel:"carousel",card:(t,e,o)=>`Card ${t} of ${e}${o?`: ${o}`:""}`,seeQuote:t=>`See the testimonial from ${t}`}},N=t=>X[String(t||"").slice(0,2).toLowerCase()]||X.es;var pt="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800&display=swap",Q=(t,e)=>[...document.fonts].some(o=>{if(o.family.replace(/["']/g,"").toLowerCase()!==t)return!1;let[a,s=a]=String(o.weight).split(" ").map(Number);return e>=a&&e<=s});function J(){if(document.querySelector("link[data-mc-fonts-clientes]")||Q("inter",500)&&Q("montserrat",800))return;let t=document.createElement("link");t.rel="stylesheet",t.href=pt,t.dataset.mcFontsClientes="",document.head.appendChild(t)}var b=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),T=(t="gl")=>`<svg class="${t}" viewBox="0 0 40 34" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 34V20C0 9 5 2 15 0l2 5c-5 2-8 6-8 11h8v18zm23 0V20c0-11 5-18 15-20l2 5c-5 2-8 6-8 11h8v18z"/></svg>`;function I(t){let e=t&&z(t,"fit/w_480,h_144,q_90");if(!e)return"";let o=t.w&&t.h?` width="${t.w}" height="${t.h}"`:"";return`<img class="lo" src="${b(e)}" alt=""${o} decoding="async" draggable="false">`}function ht(t){let e=t.photo&&z(t.photo,"fill/w_96,h_96,al_c,q_85");return`<span class="av" aria-hidden="true">${e?`<img src="${b(e)}" alt="" decoding="async" draggable="false">`:b(B(t.name))}</span>`}function Y(t){let e=t.t,o=[e.role,t.c?.name].filter(Boolean).join(" \xB7 ");return!e.name&&!o?"":`${e.name||e.photo?ht(e):""}<span>${b(e.name)}${o?`<small>${b(o)}</small>`:""}</span>`}var Z=t=>t?`<span class="wm">${I(t.logo)}${t.name?`<span>${b(t.name)}</span>`:""}</span>`:"";function K(t){let e=Y(t);return`<figure class="k glass">${Z(t.c)}<blockquote>${b(t.t.quote)}</blockquote>${e?`<figcaption class="who">${e}</figcaption>`:""}${T()}</figure>`}var P=t=>`<div class="k glass kc">${I(t.logo)}${t.name?`<b>${b(t.name)}</b>`:""}${t.industry?`<small>${b(t.industry)}</small>`:""}</div>`;function H(t){if(t.type==="c"){let o=t.c;return`<div class="dcl">${I(o.logo)}${o.name?`<b>${b(o.name)}</b>`:""}${o.industry?`<small>${b(o.industry)}</small>`:""}</div>`}let e=Y(t);return`${Z(t.c)}<blockquote>${b(t.t.quote)}</blockquote>${e?`<div class="who">${e}</div>`:""}`}function tt(t,e,o,a){let s=`${I(t.logo)}<span>${b(t.name)}${t.industry?`<small>${b(t.industry)}</small>`:""}</span>`;if(e){let n=a?' tabindex="-1" aria-hidden="true"':` aria-label="${b(o.seeQuote(t.name))}"`;return`<button type="button" class="lg" data-c="${b(t.id)}"${n}>${s}${T("qd")}</button>`}return`<div class="lg"${a?' aria-hidden="true"':""}>${s}</div>`}var O=(t,e)=>`<div class="ctl"><div class="dots">${t.map((o,a)=>`<button type="button"${a?"":' class="on" aria-current="true"'} aria-label="${b(e.card(a+1,t.length,o))}"></button>`).join("")}</div></div>`;function C(t,e,o){let a=null,s=0,n=!1;t.addEventListener("pointerdown",r=>{r.button>0||(a=r.clientX,s=0,n=!1)}),t.addEventListener("pointermove",r=>{if(a===null)return;if(r.pointerType==="mouse"&&!(r.buttons&1)){a=null;return}let p=r.clientX-a;if(a=r.clientX,s+=Math.abs(p),!n&&s>4){n=!0,t.dragging=!0;try{t.setPointerCapture(r.pointerId)}catch{}t.classList.add("dragging")}n&&e(p)});let d=()=>{a!==null&&(a=null,t.moved=s,n&&(n=!1,t.dragging=!1,t.classList.remove("dragging"),o?.()))};t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d),t.addEventListener("click",r=>{t.moved>6&&(r.stopPropagation(),r.preventDefault()),t.moved=0},!0),t.addEventListener("dragstart",r=>r.preventDefault())}function L(t){t.hold=!1,t.addEventListener("pointerenter",()=>{t.hold=!0}),t.addEventListener("pointerleave",()=>{t.hold=!1}),t.addEventListener("focusin",()=>{t.hold=!0}),t.addEventListener("focusout",()=>{t.hold=!1})}function R(t,e,o){t.addEventListener("keydown",a=>{a.key==="ArrowRight"&&(o(),a.preventDefault()),a.key==="ArrowLeft"&&(e(),a.preventDefault())})}var ut=.03,gt=.12,mt="linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)";function et({view:t,track:e,items:o,gap:a,auto:s,still:n,onFront:d,steppers:r}){let p=o.length,l=t.clientWidth,f=e.firstElementChild.offsetWidth,y=f+a,u=Math.max(1,Math.ceil((l+f+y)/(p*y)));if(u>1){let m=e.innerHTML;for(let h=1;h<u;h++)e.insertAdjacentHTML("beforeend",m);[...e.children].slice(p).forEach(h=>h.setAttribute("aria-hidden","true"))}let v=[...e.children],k=v.length*y;for(let m of v){let h=m.style;h.marginLeft=`${-f/2}px`,h.webkitMaskImage=h.maskImage=mt,h.webkitMaskSize=h.maskSize=`${l}px 100%`,h.webkitMaskRepeat=h.maskRepeat="no-repeat"}let w=0,$=null,F=-1,q=m=>((m*y-w)%k+k+k/2)%k-k/2,g=()=>{let m=0,h=1/0;for(let i=0;i<v.length;i++){let c=Math.abs(q(i));c<h&&(h=c,m=i)}return m},A=m=>{let h=m,i=1/0;for(let c=0;c<u;c++){let x=Math.abs(q(m+c*p));x<i&&(i=x,h=m+c*p)}return h},E=m=>{$=w+q(m)},S=m=>E((g()+m+v.length)%v.length);return L(t),C(t,m=>{$=null,w-=m},()=>E(g())),R(t,()=>S(-1),()=>S(1)),r.push(m=>{$!==null?(w+=($-w)*gt,Math.abs($-w)<.5&&(w=$,$=null)):s&&!n&&!t.hold&&!t.dragging&&(w+=m*ut);for(let i=0;i<v.length;i++){let c=q(i),x=v[i].style;x.transform=`translate3d(${c.toFixed(1)}px,0,0)`,x.opacity=(1-.3*Math.min(1,Math.abs(c)/(l/2))).toFixed(3),x.webkitMaskPosition=x.maskPosition=`${(f/2-l/2-c).toFixed(1)}px 0`}let h=g();h!==F&&(F=h,d(h%p))}),{to:m=>E(A(m)),toClient:m=>{let h=o.findIndex(i=>i.type==="t"&&i.c?.id===m);h>=0&&E(A(h))}}}var ot=6e3,ft=350,nt=60;function it(t,e,o,a){let s=document.createElement("div");s.className="dq",Object.assign(s.style,{position:"absolute",left:"0",top:"0",width:`${e.clientWidth}px`,minHeight:"0",visibility:"hidden",pointerEvents:"none"}),s.setAttribute("aria-hidden","true"),t.appendChild(s);let n=parseFloat(getComputedStyle(e).minHeight)||0;for(let d of o)s.innerHTML=a(d),n=Math.max(n,s.offsetHeight);s.remove(),e.style.minHeight=`${Math.ceil(n)}px`}function at({box:t,content:e,items:o,html:a,auto:s,still:n,onShow:d,steppers:r}){let p=o.length,l=0,f=0,y=0,u=0,v=0,k=()=>{e.innerHTML=a(o[l]),t.classList.toggle("isc",o[l].type==="c")},w=t.closest(".cx"),$=()=>w?.style.setProperty("--mc-t",(u/ot).toFixed(3)),F=g=>{if(u=0,$(),g=(g%p+p)%p,g!==f){if(f=g,d(f),clearTimeout(v),n){l=f,k();return}e.classList.add("out"),v=setTimeout(()=>{l=f,k(),e.classList.remove("out")},ft)}};k(),d(0);let q={to:F,toClient:g=>{let A=o.findIndex(E=>E.type==="t"&&E.c?.id===g);A>=0&&F(A)},stop:()=>clearTimeout(v)};return p<2||(L(t),C(t,g=>{y+=g,e.style.transform=`translateX(${(y*.35).toFixed(1)}px)`},()=>{let g=y;y=0,e.style.transform="",g<-nt?F(f+1):g>nt&&F(f-1)}),R(t,()=>F(f-1),()=>F(f+1)),s&&!n&&w?.classList.add("tick"),r.push(g=>{!s||n||t.hold||t.dragging||(u+=g,u>=ot?F(f+1):$())})),q}var xt=.022;function st(t){let e=[...t.children],o=parseFloat(getComputedStyle(t).columnGap)||0;return e.reduce((s,n)=>s+n.offsetWidth,0)+o*(e.length-1)<=t.clientWidth}var rt=(t,e,o)=>{let a=t.reduce((s,n)=>s+n+e,0);return Math.max(1,Math.ceil((o+Math.max(...t)+e)/a))};function lt({lr:t,gap:e,still:o,steppers:a}){let s=[...t.children],n=s.map(u=>u.offsetWidth),d=[],r=0;for(let u of n)d.push(r),r+=u+e;let p=Math.max(...n)+e,l=0,f=u=>((d[u]+l)%r+r)%r-p,y=()=>{for(let u=0;u<s.length;u++)s[u].style.transform=`translate3d(${f(u).toFixed(1)}px,0,0)`};L(t),C(t,u=>{l+=u}),t.addEventListener("focusin",u=>{t.scrollLeft=0;let v=s.indexOf(u.target.closest(".lg"));if(v<0)return;let k=t.clientWidth,w=f(v);(w<0||w+n[v]>k)&&(l+=(k-n[v])/2-w,y())}),a.push(u=>{!o&&!t.hold&&!t.dragging&&(l+=u*xt),y()})}var bt=751,vt=4e3,ct={desk:{side:63,card:400,gap:28,kh:330,rowGap:16},m:{side:16,card:282,gap:16,kh:320,rowGap:8}},D=class extends HTMLElement{static get observedAttributes(){return["data","lang"]}connectedCallback(){this.root||(J(),this.root=this.attachShadow({mode:"open"}),this.steppers=[]),this.width=this.clientWidth,this.sizer=new ResizeObserver(()=>{Math.abs(this.clientWidth-this.width)<1||(cancelAnimationFrame(this.pending),this.pending=requestAnimationFrame(()=>this.render()))}),this.sizer.observe(this),this.watcher=new IntersectionObserver(e=>{this.visible=e.some(o=>o.isIntersecting),this.visible?this.start():this.stop()},{rootMargin:"150px 0px"}),this.watcher.observe(this),this.update(),document.fonts?.ready.then(()=>{this.isConnected&&this.render()})}disconnectedCallback(){this.sizer?.disconnect(),this.watcher?.disconnect(),cancelAnimationFrame(this.pending),this.teardown()}attributeChangedCallback(e,o,a){o!==a&&this.root&&this.update()}update(){this.data=G(this.getAttribute("data")),this.hasAttribute("data")&&!this.data&&console.warn("mc-clientes: el atributo data no es un JSON v\xE1lido"),this.t=N(this.getAttribute("lang")||document.documentElement.lang),this.imagesReady=!1,this.render()}start(){if(this.raf||!this.steppers.length)return;let e=performance.now(),o=a=>{let s=Math.min(64,a-e);e=a;for(let n of this.steppers)n(s);this.raf=requestAnimationFrame(o)};this.raf=requestAnimationFrame(o)}stop(){cancelAnimationFrame(this.raf),this.raf=0}teardown(){this.stop(),this.api?.stop?.(),this.api=null,this.steppers=[]}render(){this.teardown();let e=this.clientWidth;this.width=e;let o=e>0&&e<bt,a=o?ct.m:ct.desk,s=this.t,n=`<style>${W}</style>`;if(!this.data){this.root.innerHTML=`${n}<div class="cx wait${o?" m":""}"></div>`;return}let d=V(this.data);if(d.mode==="empty"){this.root.innerHTML=n;return}let r=matchMedia("(prefers-reduced-motion: reduce)").matches,p=d.items,l=d.mode,f=!o;if(l==="cards"){let i=p.length;l=i*a.card+(i-1)*a.gap<=e-2*a.side?"static":"ring",f=!0}let y=p.some(i=>i.type==="t"),u=p.some(i=>i.type==="c"),v=y&&u?s.both:y?s.testimonials:s.clients,k=`tabindex="0" role="region" aria-roledescription="${b(s.carousel)}" aria-label="${b(`${v}. ${s.hint}`)}"`,w=p.map(i=>i.type==="c"?i.c.name:i.c?.name||i.t.name),$="";if(l==="ring")$=`<div class="ringv" ${k}><div class="ring">${p.map(i=>i.type==="t"?K(i):P(i.c)).join("")}</div></div>${O(w,s)}`;else if(l==="static")$=`<div class="cstat">${p.map(i=>P(i.c)).join("")}</div>`;else if(l==="featured"){let i=p.length>1;$=`<div class="dest glass"${i?` ${k}`:""}><div class="dq fade"></div>${T()}</div>${i?O(w,s):""}`}let F=i=>{let c="";for(let x=0;x<i;x++)for(let j of d.row)c+=tt(j,d.cited.has(j.id),s,x>0);return c},q=d.row.length?`<div class="lgs${l==="row"?" solo":""}"><div class="lr" role="group" aria-label="${b(s.clients)}">${F(1)}</div></div>`:"";this.root.innerHTML=`${n}<div class="cx${o?" m":""}">${$}${q}</div>`;let g=this.root.querySelector(".cx"),A=[...g.querySelectorAll(".k")];if(A.length){A.forEach(c=>{c.style.height="auto"});let i=Math.max(...A.map(c=>c.offsetHeight));A.forEach(c=>{c.style.height=""}),g.style.setProperty("--kh",`${Math.max(a.kh,Math.ceil(i))}px`)}let E=g.querySelector(".lgs");if(E){let i=E.querySelector(".lr");if(!st(i)){let c=[...i.children].map(x=>x.offsetWidth);E.classList.add("mv"),i.innerHTML=F(rt(c,a.rowGap,i.clientWidth)),lt({lr:i,gap:a.rowGap,still:r,steppers:this.steppers})}i.addEventListener("click",c=>{let x=c.target.closest("button.lg");x&&this.api?.toClient(x.dataset.c)}),this.waitForLogos(E)}let S=[...g.querySelectorAll(".dots button")],m=[...g.querySelectorAll(".lg[data-c]")],h=i=>{S.forEach((x,j)=>{x.classList.toggle("on",j===i),j===i?x.setAttribute("aria-current","true"):x.removeAttribute("aria-current")});let c=p[i]?.type==="t"?p[i].c?.id:null;m.forEach(x=>x.classList.toggle("on",!!c&&x.dataset.c===c))};if(l==="ring")this.api=et({view:g.querySelector(".ringv"),track:g.querySelector(".ring"),items:p,gap:a.gap,auto:f,still:r,onFront:h,steppers:this.steppers});else if(l==="featured"){let i=g.querySelector(".dest"),c=i.querySelector(".dq");it(i,c,p,H),this.api=at({box:i,content:c,items:p,html:H,auto:f,still:r,onShow:h,steppers:this.steppers})}S.forEach((i,c)=>i.addEventListener("click",()=>this.api?.to(c)));for(let i of this.steppers)i(0);this.visible&&this.start()}waitForLogos(e){if(this.imagesReady)return;let o=[...e.querySelectorAll("img.lo:not([width])")].filter(n=>!n.complete);if(!o.length){this.imagesReady=!0;return}let a=this.data,s=new Promise(n=>setTimeout(n,vt));Promise.race([Promise.all(o.map(n=>n.decode().catch(()=>{}))),s]).then(()=>{this.data!==a||!this.isConnected||(this.imagesReady=!0,this.render())})}};customElements.get("mc-clientes")||customElements.define("mc-clientes",D);})();
