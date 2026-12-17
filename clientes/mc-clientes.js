(()=>{var T=`
/* Wix le pone al Custom Element el ancho y el alto m\xEDnimo del editor (.DURcgf > :first-child { width:
   var(--custom-element-width); min-height: var(--custom-element-height) }), y dentro de su caja flex, sin ancho, mide lo
   de su contenido. Aqu\xED manda el contenido: todo el ancho y el alto que necesite. Con !important, la regla del componente
   gana a la de la p\xE1gina. */
:host { display: block; width: 100% !important; min-width: 0; min-height: 0 !important; position: relative; color: #1C2B36;
  font: 400 16px/1.5 Inter, 'Open Sans', Arial, sans-serif; -webkit-tap-highlight-color: transparent; }
:host([hidden]) { display: none; }
*, ::before, ::after { box-sizing: border-box; }
img { display: block; }
/* Sin datos todav\xEDa (el c\xF3digo de Inicio los pone al cargar la p\xE1gina; en el editor no corre): se reserva el lugar. */
.wait { height: 690px; }
.m.wait { height: 640px; }

/* ---------- Carrusel ---------- */
/* Recorta solo a lo ancho: las citas vecinas se cortan en el borde, pero la sombra de la tarjeta no. */
.stage { position: relative; height: var(--sh, 505px); touch-action: pan-y; cursor: grab; user-select: none; -webkit-user-select: none; overflow-x: clip; }
.stage.one { cursor: auto; }
.dragging { cursor: grabbing; }
/* Manchas de color detr\xE1s de la tarjeta: sin algo con color detr\xE1s, el vidrio sobre fondo claro no se nota. Van con
   el desenfoque en ellas y sin m\xE1scara en ning\xFAn ancestro: con una m\xE1scara, el vidrio deja de ver lo de atr\xE1s. */
.blob { position: absolute; z-index: 0; border-radius: 50%; filter: blur(40px); pointer-events: none; opacity: .6; }
.b1 { width: 420px; height: 300px; left: calc(50% + 40px); top: 10px; background: rgba(86,172,222,.55); }
.b2 { width: 320px; height: 240px; left: calc(50% + 300px); top: 200px; background: rgba(0,86,154,.35); }
.b3 { width: 260px; height: 200px; left: calc(50% - 160px); top: 250px; background: rgba(86,172,222,.35); }
.track { position: absolute; z-index: 1; left: 50%; top: 0; width: 0; height: 100%; }
.sl { position: absolute; top: 0; left: calc(var(--sw) / -2); width: var(--sw); height: 100%; display: flex; align-items: flex-start;
  transition: transform .6s cubic-bezier(.2,.7,.2,1), opacity .6s; will-change: transform; }
.dragging .sl { transition: none; }
/* Las vecinas asoman enteras (foto, vidrio y texto) pero apagadas, igual a los dos lados. Antes iban sin texto: la de la
   izquierda deja ver solo su tarjeta y quedaba como una caja vac\xEDa sobre el fondo claro (Paulo, 2026-12-16). */
.sl:not(.on) { opacity: .3; }

/* Foto de faena: alta (505 px o m\xE1s, si una cita larga lo pide) y con la correcci\xF3n justa para que fotos de distinto
   color convivan: se bajan solo las saturaciones fuertes, sin te\xF1irlas. */
.ph { position: relative; flex: none; width: var(--pw, 400px); height: var(--ph, 505px); margin: 0; border-radius: 24px; overflow: hidden; background: #DDEEF8; }
.ph img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.82) contrast(1.03); -webkit-user-drag: none; }
.ph::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 55%, rgba(0,30,55,.45)); }

/* Vidrio claro refinado: celeste muy p\xE1lido al 80 %, desenfoque de 12 px, borde blanco fino con un contorno azul apenas
   visible y una sombra corta y oscura justo bajo la tarjeta. Se monta sobre la foto y arranca 52 px bajo su borde. */
.card { position: relative; z-index: 1; flex: 1; min-width: 0; margin: 52px 0 0 calc(var(--ov, 40px) * -1); min-height: var(--ch, 340px);
  padding: 40px var(--cp, 52px) 34px; border-radius: 24px; display: flex; flex-direction: column;
  background: linear-gradient(160deg, rgba(255,255,255,.55), rgba(255,255,255,0) 60%), rgba(235,245,251,.8);
  -webkit-backdrop-filter: blur(12px) saturate(1.3); backdrop-filter: blur(12px) saturate(1.3);
  border: 1px solid rgba(255,255,255,.95);
  box-shadow: 0 0 0 1px rgba(0,86,154,.14), 0 2px 4px rgba(0,30,55,.07), 0 22px 30px -20px rgba(0,30,55,.40); }
.ch { display: flex; align-items: center; gap: 12px; min-height: 26px; }
.ch .lo { height: 26px; width: auto; max-width: 96px; object-fit: contain; filter: grayscale(1) brightness(.6); opacity: .85; }
.ch b { font: 800 16px/1.2 Montserrat, Arial, sans-serif; letter-spacing: .03em; text-transform: uppercase; color: #0A2A44; }
.card blockquote { margin: 40px 0 30px; max-width: 640px; font: 500 var(--fq, 27px)/1.42 Inter, Arial, sans-serif; letter-spacing: -.015em; color: #0A2A44; }
.card blockquote:first-child { margin-top: 0; }
blockquote { quotes: "\xAB" "\xBB" "\u201C" "\u201D"; }
:host(:lang(en)) blockquote { quotes: "\u201C" "\u201D" "\u2018" "\u2019"; }
blockquote::before { content: open-quote; }
blockquote::after { content: close-quote; }
.who { margin: auto 0 0; padding-right: 70px; display: flex; align-items: center; gap: 14px; }
.av { width: 48px; height: 48px; flex: none; border-radius: 50%; display: grid; place-items: center; overflow: hidden;
  font: 700 14px Montserrat, Arial, sans-serif; color: #fff; background: linear-gradient(150deg, #56ACDE, #00569A); }
.av img, .faces img { width: 100%; height: 100%; object-fit: cover; }
.who b { display: block; font: 700 17px/1.3 Inter, Arial, sans-serif; color: #0A2A44; }
.who small { display: block; margin-top: 2px; font: 400 15px/1.45 Inter, Arial, sans-serif; color: #24384A; }
/* La comilla grande remata la cita: es la de cierre. */
.gl { position: absolute; right: 36px; bottom: 28px; width: 58px; height: 50px; color: #00569A; opacity: .10; transform: rotate(180deg); pointer-events: none; }

/* P\xEDldora: quienes opinan, entera dentro de la foto y centrada en ella (a la izquierda, con pocas caras quedaba
   corrida; Paulo, 2026-12-17). Fija: no se va con el arrastre; marca la cita que se ve. */
.pill { position: absolute; z-index: 3; left: calc(50% - var(--sw) / 2 + var(--pw, 400px) / 2); transform: translateX(-50%); bottom: 22px; display: flex; align-items: center; gap: 12px;
  max-width: calc(var(--pw, 400px) - 40px); padding: 7px 7px 7px 16px; border-radius: 999px; background: rgba(255,255,255,.82);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,.9);
  box-shadow: 0 10px 30px -12px rgba(0,30,55,.5); cursor: auto; }
.pt { font: 600 13px Inter, Arial, sans-serif; color: #00365F; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
/* Foto angosta (tablet): solo las caras. */
.narrow .pt { display: none; }
.narrow .pill { padding-left: 7px; }
.faces { display: flex; flex: none; }
.faces button, .faces .mas { width: 36px; height: 36px; margin: 0 0 0 -7px; padding: 0; border: 2px solid #fff; border-radius: 50%; overflow: hidden;
  display: grid; place-items: center; font: 700 10px Montserrat, Arial, sans-serif; color: #fff; background: linear-gradient(150deg, #7FC3EA, #2E7EB8); }
.faces button { cursor: pointer; -webkit-appearance: none; appearance: none; transition: transform .25s, box-shadow .25s; }
.faces > :first-child { margin-left: 0; }
.faces button.on { position: relative; z-index: 1; transform: translateY(-3px); box-shadow: 0 0 0 2px #56ACDE; }
.faces .mas { background: #00569A; }

/* Puntos: botones de 26 \xD7 24 (\xE1rea t\xE1ctil), con el punto de 7. Con cambio autom\xE1tico, el activo es una barra que se
   llena en lo que falta para la siguiente cita. */
.ctl { display: flex; justify-content: center; margin-top: 26px; }
.dots { display: flex; }
.dots button { width: 26px; height: 24px; margin: 0; padding: 0; border: 0; background: none; display: grid; place-items: center; cursor: pointer;
  -webkit-appearance: none; appearance: none; }
.dots button::before { content: ''; width: 7px; height: 7px; border-radius: 4px; background: rgba(0,86,154,.25); transition: width .3s; }
.dots button.on::before { width: 30px; background: #00569A; }
.tick .dots button.on::before { background: linear-gradient(90deg, #00569A calc(var(--t, 0) * 100%), rgba(0,86,154,.2) 0); }

/* ---------- Fila de clientes: una sola, siempre abajo ---------- */
/* Quieta si cabe; si no, avanza hacia la derecha, al rev\xE9s que el carrusel. Los logos en gris; el cliente de la cita
   que se ve, en color, con el nombre en azul y una l\xEDnea azul MC fina. */
.row { position: relative; margin: 40px 63px 0; padding: 26px 0 30px; }
.row.solo { margin-top: 0; }
.row::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px;
  background: linear-gradient(90deg, rgba(0,86,154,0), rgba(0,86,154,.25) 20%, rgba(0,86,154,.25) 80%, rgba(0,86,154,0)); }
.lr { display: flex; justify-content: center; gap: 40px; }
.mv .lr { display: block; position: relative; height: 62px; overflow: hidden; touch-action: pan-y; cursor: grab;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
@supports (overflow: clip) { .mv .lr { overflow: clip; } }
.mv .lg { position: absolute; left: 0; top: 4px; will-change: transform; }
.lg { position: relative; display: flex; align-items: center; gap: 14px; flex: none; margin: 0; padding: 10px 6px; border: 0; border-radius: 8px;
  background: none; color: inherit; font: inherit; text-align: left; }
.lg .lo { height: 32px; width: auto; max-width: 110px; object-fit: contain; flex: none; filter: grayscale(1); opacity: .9; transition: filter .25s, opacity .25s;
  -webkit-user-drag: none; user-select: none; }
.lg span { font: 800 16px/1.1 Montserrat, Arial, sans-serif; letter-spacing: .02em; white-space: nowrap; text-transform: uppercase; color: #3A4B58; transition: color .25s; }
.lg small { display: block; margin-top: 4px; font: 500 12.5px/1.3 Inter, Arial, sans-serif; letter-spacing: 0; text-transform: none; color: #5C6B76; }
.lg .qd { width: 14px; height: 12px; flex: none; margin-left: -4px; color: #56ACDE; transform: rotate(180deg); }
button.lg { cursor: pointer; -webkit-appearance: none; appearance: none; }
.lg.on .lo { filter: none; opacity: 1; }
.lg.on span { color: #00365F; }
.lg.on::after { content: ''; position: absolute; left: 6px; right: 6px; bottom: -4px; height: 2px; border-radius: 2px; background: #00569A; }
.mv .lg.on::after { bottom: 0; }
@media (hover: hover) {
  .lg:hover .lo { filter: none; opacity: 1; }
  .lg:hover span { color: #00365F; }
}

/* ---------- Foco visible ---------- */
.stage:focus-visible { outline: 3px solid #00569A; outline-offset: 4px; border-radius: 24px; }
.dots button:focus-visible, .lg:focus-visible, .faces button:focus-visible { outline: 2px solid #00569A; outline-offset: 2px; }
:focus:not(:focus-visible) { outline: none; }

/* ---------- Compacto (celular) ---------- */
/* Foto arriba, a todo el ancho, con la p\xEDldora centrada arriba; la tarjeta entra 56 px sobre la foto. La persona y la
   fila mantienen el tama\xF1o de escritorio (maqueta). */
.m .sl { flex-direction: column; align-items: stretch; }
.m .ph { width: 100%; height: 230px; }
.m .card { flex: none; margin: -56px 12px 0; min-height: var(--ch, 0px); padding: 24px 22px 22px;
  background: linear-gradient(160deg, rgba(255,255,255,.55), rgba(255,255,255,0) 60%), rgba(235,245,251,.9); }
.m .ch b { font-size: 14px; }
.m .card blockquote { margin: 30px 0 20px; font-size: 18px; }
.m .card blockquote:first-child { margin-top: 0; }
.m .who { padding-right: 44px; }
.m .gl { width: 36px; height: 32px; right: 20px; bottom: 20px; }
.m .pill { left: 50%; transform: translateX(-50%); top: 16px; bottom: auto; max-width: calc(100% - 32px); padding-left: 12px; }
.m .pt { font-size: 12px; }
.m .faces button, .m .faces .mas { width: 30px; height: 30px; }
.m .b1 { left: -40px; top: 220px; width: 300px; }
.m .b2 { left: 160px; top: 330px; width: 240px; }
.m .b3 { display: none; }
.m .row { margin: 28px 0 0; padding: 20px 0 24px; }
.m .lr { gap: 28px; }

@media (prefers-reduced-motion: reduce) {
  .sl, .card > *, .faces button, .dots button::before, .lg .lo, .lg span { transition: none; }
}
`;var H={clients:60,testimonials:24},M=(t,e)=>typeof t=="string"?t.replace(/\s+/g," ").trim().slice(0,e):"";function P(t){if(typeof t!="string"||!t)return null;let e=/^wix:image:\/\/v1\/([\w.~-]+)\/[^#?]*(?:#(.*))?$/.exec(t);if(e){let o=new URLSearchParams(e[2]||"");return{media:e[1],w:+o.get("originWidth")||0,h:+o.get("originHeight")||0}}return e=/^wix:vector:\/\/v1\/([\w.~-]+\.svg)\//.exec(t),e?{url:`https://static.wixstatic.com/shapes/${e[1]}`,w:0,h:0}:/^https:\/\/[^\s"'<>]+$/.test(t)?{url:t,w:0,h:0}:null}function F(t,e){if(!t)return"";if(t.url)return t.url;let o=(/\.(\w+)$/.exec(t.media)||[,"png"])[1].toLowerCase();return`https://static.wixstatic.com/media/${t.media}/v1/${e},enc_auto/i.${o}`}var R=t=>t.split(" ").filter(Boolean).slice(0,2).map(e=>e[0]).join("").toUpperCase();function D(t){if(t==null)return null;let e;try{e=JSON.parse(t)}catch{return null}if(!e||typeof e!="object")return null;let o=[],a=new Set;for(let n of Array.isArray(e.clients)?e.clients:[]){if(!n||typeof n!="object")continue;let p=M(String(n.id??""),80)||`c${o.length}`,s={id:p,name:M(n.name,80),industry:M(n.industry,60),logo:P(n.logo)};if(!(a.has(p)||!s.name&&!s.logo)&&(a.add(p),o.push(s),o.length>=H.clients))break}let r=[];for(let n of Array.isArray(e.testimonials)?e.testimonials:[]){if(!n||typeof n!="object")continue;let p=M(n.quote,600).replace(/^["“”«»'‘’\s]+|["“”«»'‘’\s]+$/g,"");if(p&&(r.push({client:M(String(n.client??""),80),quote:p,name:M(n.name,80),role:M(n.role,80),photo:P(n.photo),scene:P(n.scene)}),r.length>=H.testimonials))break}return{clients:o,testimonials:r}}var O={es:{pill:"Lo dicen nuestros clientes",testimonials:"Testimonios",clients:"Clientes",hint:"Arrastra o usa las flechas del teclado.",carousel:"carrusel",slide:"testimonio",card:(t,e,o)=>`Testimonio ${t} de ${e}${o?`: ${o}`:""}`,seeQuote:t=>`Ver el testimonio de ${t}`,more:t=>`y ${t} m\xE1s`},en:{pill:"In our clients\u2019 words",testimonials:"Testimonials",clients:"Clients",hint:"Drag or use the arrow keys.",carousel:"carousel",slide:"testimonial",card:(t,e,o)=>`Testimonial ${t} of ${e}${o?`: ${o}`:""}`,seeQuote:t=>`See the testimonial from ${t}`,more:t=>`and ${t} more`}},W=t=>O[String(t||"").slice(0,2).toLowerCase()]||O.es;var rt="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800&display=swap",B=(t,e)=>[...document.fonts].some(o=>{if(o.family.replace(/["']/g,"").toLowerCase()!==t)return!1;let[a,r=a]=String(o.weight).split(" ").map(Number);return e>=a&&e<=r});function V(){if(document.querySelector("link[data-mc-fonts-clientes]")||B("inter",700)&&B("montserrat",800))return;let t=document.createElement("link");t.rel="stylesheet",t.href=rt,t.dataset.mcFontsClientes="",document.head.appendChild(t)}var f=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),st="https://cdn.jsdelivr.net/gh/PauloHallerMC/mc-web-components@1b92394b7eee6d0b6e4e7daea9296ccfcefad136/clientes-ejemplo/faena-ejemplo-1.webp",N=t=>`<svg class="${t}" viewBox="0 0 48 40" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 40V24.6C0 11.5 6.4 3.3 19.2 0l2.4 5.2C14.8 7.6 11.2 12 10.8 18.4H20V40H0Zm26 0V24.6C26 11.5 32.4 3.3 45.2 0l2.4 5.2C40.8 7.6 37.2 12 36.8 18.4H46V40H26Z"/></svg>`;function X(t){let e=t&&F(t,"fit/w_480,h_144,q_90");if(!e)return"";let o=t.w&&t.h?` width="${t.w}" height="${t.h}"`:"";return`<img class="lo" src="${f(e)}" alt=""${o} decoding="async" draggable="false">`}function U(t,e){let o=t.photo&&F(t.photo,`fill/w_${e},h_${e},al_c,q_85`);return o?`<img src="${f(o)}" alt="" decoding="async" draggable="false">`:f(R(t.name||"?"))}function lt(t,e,o){let a=t.scene?F(t.scene,e?"fill/w_760,h_500,al_c,q_80":"fill/w_800,h_1200,al_c,q_80"):st;return`<figure class="ph"><img src="${f(a)}" alt=""${o?"":' loading="lazy"'} decoding="async" draggable="false"></figure>`}function Q(t,e,o,a){let{t:r,c:n}=t,p=n?`<div class="ch">${X(n.logo)}${n.name?`<b>${f(n.name)}</b>`:""}</div>`:"",s=[r.role,n?.name].filter(Boolean).join(" \xB7 "),m=r.name||s?`<figcaption class="who"><span class="av" aria-hidden="true">${U(r,96)}</span><span>${r.name?`<b>${f(r.name)}</b>`:""}${s?`<small>${f(s)}</small>`:""}</span></figcaption>`:"";return`<div class="sl"${a?' data-copy=""':""} aria-hidden="true">${lt(r,e,o)}<figure class="card">${p}<blockquote>${f(r.quote)}</blockquote>${m}${N("gl")}</figure></div>`}var ct=4;function G(t,e){let o=t.slice(0,ct),a=t.length-o.length,r=o.map((p,s)=>`<button type="button" data-k="${s}" aria-label="${f(e.seeQuote(p.t.name||p.c?.name||String(s+1)))}">${U(p.t,72)}</button>`).join(""),n=a>0?`<span class="mas" role="img" aria-label="${f(e.more(a))}">+${a}</span>`:"";return`<div class="pill"><span class="pt">${f(e.pill)}</span><div class="faces">${r}${n}</div></div>`}var J=(t,e)=>`<div class="ctl"><div class="dots">${t.map((o,a)=>`<button type="button" data-k="${a}" aria-label="${f(e.card(a+1,t.length,o.c?.name||o.t.name))}"></button>`).join("")}</div></div>`;function Y(t,e,o,a){let r=`${X(t.logo)}<span>${f(t.name)}${t.industry?`<small>${f(t.industry)}</small>`:""}</span>`;if(e){let n=a?' tabindex="-1" aria-hidden="true"':` aria-label="${f(o.seeQuote(t.name))}"`;return`<button type="button" class="lg" data-c="${f(t.id)}"${n}>${r}${N("qd")}</button>`}return`<div class="lg"${a?' aria-hidden="true"':""}>${r}</div>`}function j(t,e,o){let a=null,r=0,n=!1;t.addEventListener("pointerdown",s=>{s.button>0||(a=s.clientX,r=0,n=!1)}),t.addEventListener("pointermove",s=>{if(a===null)return;if(s.pointerType==="mouse"&&!(s.buttons&1)){a=null;return}let m=s.clientX-a;if(a=s.clientX,r+=Math.abs(m),!n&&r>4){n=!0,t.dragging=!0;try{t.setPointerCapture(s.pointerId)}catch{}t.classList.add("dragging")}n&&e(m)});let p=()=>{a!==null&&(a=null,t.moved=r,n&&(n=!1,t.dragging=!1,t.classList.remove("dragging"),o?.()))};t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p),t.addEventListener("click",s=>{t.moved>6&&(s.stopPropagation(),s.preventDefault()),t.moved=0},!0),t.addEventListener("dragstart",s=>s.preventDefault())}function _(t){t.hold=!1,t.addEventListener("pointerenter",()=>{t.hold=!0}),t.addEventListener("pointerleave",()=>{t.hold=!1}),t.addEventListener("focusin",()=>{t.hold=!0}),t.addEventListener("focusout",()=>{t.hold=!1})}function Z(t,e,o){t.addEventListener("keydown",a=>{a.key==="ArrowRight"&&(o(),a.preventDefault()),a.key==="ArrowLeft"&&(e(),a.preventDefault())})}var K=6e3,tt=60;function et({box:t,slides:e,len:o,start:a,gap:r,auto:n,onShow:p,steppers:s,bar:m}){let g=e.length,l=a%o,$=0,d=0,w=()=>m?.style.setProperty("--t",(d/K).toFixed(3)),k=()=>{let v=e[0].offsetWidth;e.forEach((u,A)=>{let i=(A-l+g)%g;i>g/2&&(i-=g),u.style.transform=`translate3d(${(i*(v+r)+$).toFixed(1)}px,0,0)`,u.style.visibility=Math.abs(i)>1?"hidden":"",u.classList.toggle("on",i===0),i===0&&!u.hasAttribute("data-copy")?u.removeAttribute("aria-hidden"):u.setAttribute("aria-hidden","true")})},y=v=>{l=(v%g+g)%g,d=0,w(),k(),p(l%o)},C=v=>{let u=v,A=1/0;for(let i=v;i<g;i+=o){let h=Math.min((i-l+g)%g,(l-i+g)%g);h<A&&(A=h,u=i)}y(u)};y(l);let S={to:C,current:()=>l%o,stop:()=>{}};return o<2||(_(t),j(t,v=>{$+=v,k()},()=>{let v=$;$=0,v<-tt?y(l+1):v>tt?y(l-1):k()}),Z(t,()=>y(l-1),()=>y(l+1)),s.push(v=>{!n||t.hold||t.dragging||(d+=v,d>=K?y(l+1):w())})),S}var dt=.022;function ot(t){let e=[...t.children],o=parseFloat(getComputedStyle(t).columnGap)||0;return e.reduce((r,n)=>r+n.offsetWidth,0)+o*(e.length-1)<=t.clientWidth}var at=(t,e,o)=>{let a=t.reduce((r,n)=>r+n+e,0);return Math.max(1,Math.ceil((o+Math.max(...t)+e)/a))};function nt({lr:t,gap:e,still:o,steppers:a}){let r=[...t.children],n=r.map(d=>d.offsetWidth),p=[],s=0;for(let d of n)p.push(s),s+=d+e;let m=Math.max(...n)+e,g=m,l=d=>((p[d]+g)%s+s)%s-m,$=()=>{for(let d=0;d<r.length;d++)r[d].style.transform=`translate3d(${l(d).toFixed(1)}px,0,0)`};_(t),j(t,d=>{g+=d}),t.addEventListener("focusin",d=>{t.scrollLeft=0;let w=r.indexOf(d.target.closest(".lg"));if(w<0)return;let k=t.clientWidth,y=l(w);(y<0||y+n[w]>k)&&(g+=(k-n[w])/2-y,$())}),a.push(d=>{!o&&!t.hold&&!t.dragging&&(g+=d*dt),$()})}var pt=751,ht=4e3,ut=505,ft=52,gt=24,mt=22,xt=340,it=230,bt=56;function wt(t,e){if(e)return{sw:t-56,gap:14};let o=t>=1200?72:40,a=Math.max(560,Math.min(1100,t-2*(o+56))),r=a/1100,n=Math.round(Math.max(240,400*r));return{sw:a,gap:o,pw:n,ov:Math.round(40*r),cp:a>=1e3?52:36,fq:a>=1e3?27:a>=800?24:21,narrow:n<360}}var I=class extends HTMLElement{static get observedAttributes(){return["data","lang"]}connectedCallback(){this.root||(V(),this.root=this.attachShadow({mode:"open"}),this.steppers=[],this.current=0),this.width=this.clientWidth,this.sizer=new ResizeObserver(()=>{Math.abs(this.clientWidth-this.width)<1||(cancelAnimationFrame(this.pending),this.pending=requestAnimationFrame(()=>this.render()))}),this.sizer.observe(this),this.watcher=new IntersectionObserver(e=>{this.visible=e.some(o=>o.isIntersecting),this.visible?this.start():this.stop()},{rootMargin:"150px 0px"}),this.watcher.observe(this),this.update(),document.fonts?.ready.then(()=>{this.isConnected&&this.render()})}disconnectedCallback(){this.sizer?.disconnect(),this.watcher?.disconnect(),cancelAnimationFrame(this.pending),this.teardown()}attributeChangedCallback(e,o,a){o!==a&&this.root&&this.update()}update(){this.data=D(this.getAttribute("data")),this.hasAttribute("data")&&!this.data&&console.warn("mc-clientes: el atributo data no es un JSON v\xE1lido"),this.t=W(this.getAttribute("lang")||document.documentElement.lang),this.imagesReady=!1,this.current=0,this.render()}start(){if(this.raf||!this.steppers.length)return;let e=performance.now(),o=a=>{let r=Math.min(64,a-e);e=a;for(let n of this.steppers)n(r);this.raf=requestAnimationFrame(o)};this.raf=requestAnimationFrame(o)}stop(){cancelAnimationFrame(this.raf),this.raf=0}teardown(){this.stop(),this.api=null,this.steppers=[]}render(){this.teardown();let e=this.clientWidth;this.width=e;let o=e>0&&e<pt,a=this.t,r=`<style>${T}</style>`;if(!this.data){this.root.innerHTML=`${r}<div class="cx wait${o?" m":""}"></div>`;return}let{clients:n,testimonials:p}=this.data;if(!n.length&&!p.length){this.root.innerHTML=r;return}let s=new Map(n.map(i=>[i.id,i])),m=p.map(i=>({t:i,c:s.get(i.client)||null})),g=new Set(m.map(i=>i.c?.id).filter(Boolean)),l=m.length,$=matchMedia("(prefers-reduced-motion: reduce)").matches,d=!o&&!$&&l>1,w=wt(e,o),k=Math.min(this.current,Math.max(0,l-1)),y="";if(l){let i=l===2?[0,1,0,1]:m.map((c,L)=>L),h=i.length,x=c=>Math.min((c-k+h)%h,(k-c+h)%h)<=1,b=i.map((c,L)=>Q(m[c],o,x(L),L>=l)).join(""),q=l>1?` tabindex="0" role="region" aria-roledescription="${f(a.carousel)}" aria-label="${f(`${a.testimonials}. ${a.hint}`)}"`:` role="region" aria-label="${f(a.testimonials)}"`;y=`<div class="stage${l<2?" one":""}${w.narrow?" narrow":""}"${q}><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><div class="track">${b}</div>${G(m,a)}</div>${l>1?J(m,a):""}`}let C=i=>{let h="";for(let x=0;x<i;x++)for(let b of n)h+=Y(b,g.has(b.id),a,x>0);return h},S=n.length?`<div class="row${l?"":" solo"}"><div class="lr" role="group" aria-label="${f(a.clients)}">${C(1)}</div></div>`:"",v=Object.entries({sw:w.sw,pw:w.pw,ov:w.ov,cp:w.cp,fq:w.fq}).filter(([,i])=>i!=null).map(([i,h])=>`--${i}:${h}px`).join(";");this.root.innerHTML=`${r}<div class="cx${o?" m":""}${d?" tick":""}" style="${v}">${y}${S}</div>`;let u=this.root.querySelector(".cx");if(l){let i=[...u.querySelectorAll(".card")];i.forEach(c=>{c.style.minHeight="0"});let h=Math.ceil(Math.max(...i.map(c=>c.offsetHeight)));i.forEach(c=>{c.style.minHeight=""});let x=Math.max(o?0:xt,h),b,q;if(o)b=it,q=it-bt+x;else{let c=u.querySelector(".pill").offsetHeight;b=Math.max(ut,ft+x+gt+c+mt),q=b}u.style.setProperty("--ch",`${x}px`),u.style.setProperty("--ph",`${b}px`),u.style.setProperty("--sh",`${q}px`)}let A=u.querySelector(".row");if(A){let i=A.querySelector(".lr");if(!ot(i)){let h=parseFloat(getComputedStyle(i).columnGap)||0,x=[...i.children].map(b=>b.offsetWidth);A.classList.add("mv"),i.innerHTML=C(at(x,h,i.clientWidth)),nt({lr:i,gap:h,still:$,steppers:this.steppers})}i.addEventListener("click",h=>{let x=h.target.closest("button.lg"),b=x?m.findIndex(q=>q.c?.id===x.dataset.c):-1;b>=0&&this.api?.to(b)}),this.waitForLogos(A)}if(l){let i=u.querySelector(".stage"),h=[...u.querySelectorAll(".faces button")],x=[...u.querySelectorAll(".dots button")],b=[...u.querySelectorAll(".lg[data-c]")],q=c=>{this.current=c,h.forEach(E=>E.classList.toggle("on",+E.dataset.k===c)),x.forEach((E,z)=>{E.classList.toggle("on",z===c),z===c?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current")});let L=m[c].c?.id;b.forEach(E=>E.classList.toggle("on",!!L&&E.dataset.c===L))};this.api=et({box:i,slides:[...i.querySelectorAll(".sl")],len:l,start:k,gap:w.gap,auto:d,onShow:q,steppers:this.steppers,bar:u}),h.forEach(c=>c.addEventListener("click",()=>this.api?.to(+c.dataset.k))),x.forEach(c=>c.addEventListener("click",()=>this.api?.to(+c.dataset.k)))}for(let i of this.steppers)i(0);this.visible&&this.start()}waitForLogos(e){if(this.imagesReady)return;let o=[...e.querySelectorAll("img.lo:not([width])")].filter(n=>!n.complete);if(!o.length){this.imagesReady=!0;return}let a=this.data,r=new Promise(n=>setTimeout(n,ht));Promise.race([Promise.all(o.map(n=>n.decode().catch(()=>{}))),r]).then(()=>{this.data!==a||!this.isConnected||(this.imagesReady=!0,this.render())})}};customElements.get("mc-clientes")||customElements.define("mc-clientes",I);})();
