(()=>{var g=`
:host { display: block; width: 0; height: 0; overflow: visible; }
* { box-sizing: border-box; }
dialog {
  /* La ventana vive en la capa de arriba del navegador; pointer-events se hereda del elemento, que en la p\xE1gina no
     recibe clics. */
  pointer-events: auto;
  width: min(1180px, 94vw);
  max-width: none;
  max-height: 92vh;
  max-height: 92dvh;
  margin: auto;
  padding: 0;
  border: 1px solid rgba(169, 198, 216, 0.34);
  border-radius: 0;
  background: #06121C;
  color: #E8F1F7;
  overflow: auto;
  overscroll-behavior: contain;
  font: 400 16px/1.6 Inter, Arial, sans-serif;
}
dialog::backdrop { background: rgba(2, 8, 14, 0.88); }
dialog[open] { animation: entra 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
@keyframes entra { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

.cuerpo { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); }
.visor { position: relative; aspect-ratio: 16 / 10; background: #000; overflow: hidden; }
.visor video, .visor img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
/* Flechas al centro de los lados y contador arriba a la izquierda. La maqueta los ten\xEDa abajo, encima de los controles
   del video (pausa, tiempo, sonido, pantalla completa y la barra de avance), que quedaban tapados. Van en el mismo lugar
   con fotos y con video: al pasar de uno a otro, la flecha no se mueve bajo el mouse. */
.flechas { position: absolute; inset: 0; pointer-events: none; }
.flechas[hidden] { display: none; }
.flechas button {
  position: absolute; top: 50%; transform: translateY(-50%);
  pointer-events: auto;
  width: 40px; height: 40px; display: grid; place-items: center; padding: 0;
  border: 1px solid rgba(232, 241, 247, 0.4); border-radius: 0;
  background: rgba(3, 8, 13, 0.5); color: #fff;
  font: 400 18px/1 Inter, Arial, sans-serif; cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
}
.flechas button:hover { border-color: #56ACDE; color: #56ACDE; }
.ant { left: 12px; }
.sig { right: 12px; }
.cuenta {
  position: absolute; left: 14px; top: 14px;
  font: 500 12px/1 "Space Grotesk", Montserrat, Arial, sans-serif; letter-spacing: 0.12em; color: #fff;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6); font-variant-numeric: tabular-nums;
}

.texto { padding: 28px 28px 32px; display: grid; gap: 14px; align-content: start; min-width: 0; }
.eti {
  margin: 0; padding-right: 44px;
  font: 500 12px/1.2 Inter, Arial, sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: #56ACDE;
}
.eti:empty { display: none; }
h3 {
  margin: 0; padding-right: 44px;
  font: 700 28px/1.1 Montserrat, Arial, sans-serif; letter-spacing: -0.01em; color: #E8F1F7;
  text-wrap: balance;
}
.relato { display: grid; gap: 10px; color: #A9C6D8; font-size: 15px; line-height: 1.6; }
.relato:empty { display: none; }
.relato p, .relato ul, .relato ol { margin: 0; }
.relato ul, .relato ol { padding-left: 1.2em; }
.relato strong, .relato b { color: #E8F1F7; font-weight: 600; }
.relato a { color: #8FD0F2; }
dl { margin: 0; display: grid; border-top: 1px solid rgba(169, 198, 216, 0.16); }
dl:empty { display: none; }
dl div {
  display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 12px;
  padding: 9px 0; border-bottom: 1px solid rgba(169, 198, 216, 0.16); font-size: 14px; line-height: 1.45;
}
dt { color: #7F98AA; }
dd { margin: 0; color: #E8F1F7; }
.cotizar {
  justify-self: start; display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  min-height: 48px; padding: 0 22px; border: 0; border-radius: 999px;
  background: #E8F1F7; color: #00365F; font: 600 15px/1 Inter, Arial, sans-serif; cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.cotizar:hover { background: #FFFFFF; color: #00569A; }
.cotizar[hidden] { display: none; }

.cerrar {
  position: absolute; right: 10px; top: 10px; z-index: 2;
  width: 40px; height: 40px; display: grid; place-items: center; padding: 0;
  border: 0; border-radius: 0; background: rgba(3, 8, 13, 0.6); color: #fff;
  font: 400 22px/1 Inter, Arial, sans-serif; cursor: pointer;
}
.cerrar:hover { color: #56ACDE; }
button:focus-visible, a:focus-visible { outline: 2px solid #56ACDE; outline-offset: 2px; }
.visor button:focus-visible { outline-offset: -2px; }

@media (max-width: 860px) {
  .cuerpo { grid-template-columns: minmax(0, 1fr); }
  .texto { padding: 22px 20px 26px; }
  h3 { font-size: 24px; padding-right: 0; }
  .eti { padding-right: 0; }
}
@media (prefers-reduced-motion: reduce) {
  dialog[open] { animation: none; }
  .flechas button, .cotizar { transition: none; }
}
`;var b={es:{close:"Cerrar",prev:"Anterior",next:"Siguiente",viewer:"Fotos y video del caso",item:(r,e)=>`${r} de ${e}`,video:"Video del caso",client:"Cliente",place:"Lugar",depth:"Profundidad",equipment:"Equipo",quote:"Cotizar un trabajo as\xED",decimal:","},en:{close:"Close",prev:"Previous",next:"Next",viewer:"Photos and video of the job",item:(r,e)=>`${r} of ${e}`,video:"Video of the job",client:"Client",place:"Location",depth:"Depth",equipment:"Equipment",quote:"Request a quote for a job like this",decimal:"."}};function y(r){return b[r]||b.es}var a=(r,e=240)=>typeof r=="string"?r.replace(/\s+/g," ").trim().slice(0,e):"",S=r=>typeof r=="number"&&Number.isFinite(r)?r:null;function x(r,e="fit/w_1600,h_1000,q_85"){if(typeof r!="string")return"";let t=/^wix:image:\/\/v1\/([\w.~-]+)\//.exec(r);if(t){let o=(/\.(\w+)$/.exec(t[1])||[,"jpg"])[1].toLowerCase();return`https://static.wixstatic.com/media/${t[1]}/v1/${e},enc_auto/i.${o}`}return/^https:\/\/[^\s"'<>]+$/.test(r)?r:""}var C=["720p","1080p","480p","360p"];function k(r){if(typeof r!="string")return null;let e=/^wix:video:\/\/v1\/([\w.~-]+)\/[^#?]*(?:#(.*))?$/.exec(r);if(e){let o=new URLSearchParams(e[2]||"").get("posterUri");return{urls:C.map(i=>`https://video.wixstatic.com/video/${e[1]}/${i}/mp4/file.mp4`),poster:o&&/^[\w.~-]+$/.test(o)?`https://static.wixstatic.com/media/${o}`:""}}return/^https:\/\/[^\s"'<>]+\.(mp4|webm)(\?[^\s"'<>]*)?$/i.test(r)?{urls:[r],poster:""}:null}var A=new Set(["P","BR","STRONG","B","EM","I","UL","OL","LI","A"]);function v(r){if(typeof r!="string"||!r.trim())return null;let e=new DOMParser().parseFromString(`<body>${r}</body>`,"text/html"),t=document.createDocumentFragment(),o=(i,n)=>{for(let s of i.childNodes)if(s.nodeType===Node.TEXT_NODE)n.appendChild(document.createTextNode(s.textContent));else if(s.nodeType===Node.ELEMENT_NODE){if(s.tagName==="SCRIPT"||s.tagName==="STYLE"||s.tagName==="TEMPLATE")continue;if(!A.has(s.tagName)){o(s,n);continue}let l=document.createElement(s.tagName.toLowerCase());if(s.tagName==="A"){let c=s.getAttribute("href")||"";if(!/^https:\/\/[^\s"'<>]+$/.test(c)){o(s,n);continue}l.href=c,l.target="_blank",l.rel="noopener noreferrer"}o(s,l),n.appendChild(l)}};return o(e.body,t),t.textContent.trim()?t:null}function w(r){if(r==null||r==="")return null;let e;try{e=JSON.parse(r)}catch{return null}if(!e||typeof e!="object")return null;let t=a(e.title,160);if(!t)return null;let o=[];for(let i of Array.isArray(e.media)?e.media:[])if(!(!i||typeof i!="object")){if(i.type==="video"){let n=k(i.src);n&&o.push({type:"video",urls:n.urls,poster:x(i.poster)||n.poster})}else{let n=x(i.src);n&&o.push({type:"image",src:n,alt:a(i.alt,200)})}if(o.length>=24)break}return{t:e.t,slug:a(e.slug,120),title:t,sector:a(e.sector,80),place:a(e.place,120),client:a(e.client,120),depthM:S(e.depthM),equipment:(Array.isArray(e.equipment)?e.equipment:[]).map(i=>a(i,80)).filter(Boolean).slice(0,8),summary:a(e.summary,1200),body:typeof e.body=="string"?e.body.slice(0,2e4):"",media:o,quote:e.quote===!0}}var F=[{family:"inter",weights:[400,500,600],query:"Inter:wght@400;500;600"},{family:"montserrat",weights:[700],query:"Montserrat:wght@700"},{family:"space grotesk",weights:[500],query:"Space+Grotesk:wght@500"}],L=(r,e)=>[...document.fonts].some(t=>{if(t.family.replace(/["']/g,"").toLowerCase()!==r)return!1;let[o,i=o]=String(t.weight).split(" ").map(Number);return e>=o&&e<=i});function E(){if(document.querySelector("link[data-mc-fonts-caso]"))return;let r=F.filter(({family:t,weights:o})=>o.some(i=>!L(t,i)));if(!r.length)return;let e=document.createElement("link");e.rel="stylesheet",e.href=`https://fonts.googleapis.com/css2?${r.map(t=>`family=${t.query}`).join("&")}&display=swap`,e.dataset.mcFontsCaso="",document.head.appendChild(e)}var q=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,$=15e3,p=class extends HTMLElement{static get observedAttributes(){return["caso","lang"]}constructor(){super(),this.attachShadow({mode:"open"}),this.item=null,this.index=0,this.lastT=void 0}connectedCallback(){if(this.dialog)return;E();let e=this.shadowRoot;e.innerHTML=`<style>${g}</style>
      <dialog aria-labelledby="titulo">
        <button type="button" class="cerrar">\xD7</button>
        <div class="cuerpo">
          <div class="visor" role="group">
            <div class="flechas" hidden>
              <button type="button" class="ant">\u2190</button>
              <span class="cuenta" aria-live="polite"></span>
              <button type="button" class="sig">\u2192</button>
            </div>
          </div>
          <div class="texto">
            <p class="eti"></p>
            <h3 id="titulo"></h3>
            <div class="relato"></div>
            <dl></dl>
            <button type="button" class="cotizar" hidden></button>
          </div>
        </div>
      </dialog>`,this.dialog=e.querySelector("dialog"),this.viewer=e.querySelector(".visor"),e.querySelector(".cerrar").addEventListener("click",()=>this.dialog.close()),e.querySelector(".ant").addEventListener("click",()=>this.step(-1)),e.querySelector(".sig").addEventListener("click",()=>this.step(1)),e.querySelector(".cotizar").addEventListener("click",()=>{this.dispatchEvent(new CustomEvent("cotizar",{detail:{slug:this.item?.slug||"",title:this.item?.title||""}})),this.dialog.close()}),this.dialog.addEventListener("click",o=>{o.target===this.dialog&&this.dialog.close()}),this.dialog.addEventListener("keydown",o=>{o.key==="ArrowLeft"&&(o.preventDefault(),this.step(-1)),o.key==="ArrowRight"&&(o.preventDefault(),this.step(1))}),this.dialog.addEventListener("close",()=>{this.viewer.querySelectorAll("video").forEach(o=>o.pause()),this.unlockScroll(),this.dispatchEvent(new CustomEvent("cerrado"))}),this.applyTexts();let t=this.getAttribute("caso");t&&this.isFresh(t)&&this.open(t)}isFresh(e){try{let t=JSON.parse(e).t;return typeof t=="number"&&Math.abs(Date.now()-t)<$}catch{return!1}}disconnectedCallback(){this.unlockScroll()}attributeChangedCallback(e,t,o){this.dialog&&(e==="lang"&&this.applyTexts(),e==="caso"&&o&&this.open(o))}get t(){return y(this.getAttribute("lang")||document.documentElement.lang?.slice(0,2)||"es")}applyTexts(){let e=this.t,t=this.shadowRoot;t.querySelector(".cerrar").setAttribute("aria-label",e.close),t.querySelector(".ant").setAttribute("aria-label",e.prev),t.querySelector(".sig").setAttribute("aria-label",e.next),this.viewer.setAttribute("aria-label",e.viewer),t.querySelector(".cotizar").textContent=e.quote}open(e){let t=w(e);t&&(t.t!==void 0&&t.t===this.lastT||(this.lastT=t.t,this.item=t,this.index=0,this.fillText(),this.paint(),this.dialog.open||(this.dialog.showModal(),this.lockScroll()),this.dialog.scrollTop=0,this.shadowRoot.querySelector(".cerrar").focus()))}fillText(){let e=this.t,t=this.item,o=this.shadowRoot;o.querySelector(".eti").textContent=t.sector,o.querySelector("h3").textContent=t.title;let i=o.querySelector(".relato");i.replaceChildren();let n=v(t.body);if(n)i.appendChild(n);else if(t.summary){let d=document.createElement("p");d.textContent=t.summary,i.appendChild(d)}let s=t.depthM===null?"":`${String(t.depthM).replace(".",e.decimal)} m`,l=[[e.client,t.client],[e.place,t.place],[e.depth,s],[e.equipment,t.equipment.join(" \xB7 ")]],c=o.querySelector("dl");c.replaceChildren();for(let[d,u]of l){if(!u)continue;let h=document.createElement("div"),m=document.createElement("dt"),f=document.createElement("dd");m.textContent=d,f.textContent=u,h.append(m,f),c.appendChild(h)}o.querySelector(".cotizar").hidden=!t.quote}step(e){let t=this.item?this.item.media.length:0;t<2||(this.index=(this.index+e+t)%t,this.paint())}paint(){let e=this.t,t=this.item.media;this.viewer.querySelectorAll("video, img").forEach(s=>s.remove());let o=this.shadowRoot.querySelector(".flechas");o.hidden=t.length<2,this.shadowRoot.querySelector(".cuenta").textContent=`${this.index+1} / ${t.length}`;let i=t[this.index];if(!i)return;let n;if(i.type==="video"){n=document.createElement("video"),n.muted=!0,n.loop=!0,n.playsInline=!0,n.controls=!0,n.preload="metadata",i.poster&&(n.poster=i.poster),n.setAttribute("aria-label",e.video);let s=0;n.addEventListener("error",()=>{++s<i.urls.length&&(n.src=i.urls[s],q()||n.play().catch(()=>{}))}),n.src=i.urls[0],q()||(n.autoplay=!0,n.play().catch(()=>{}))}else n=document.createElement("img"),n.src=i.src,n.alt=i.alt||(t.length>1?`${this.item.title}, ${e.item(this.index+1,t.length)}`:this.item.title),n.decoding="async";this.viewer.prepend(n)}lockScroll(){let e=document.documentElement,t=document.body&&getComputedStyle(e).overflowY==="visible"?document.body:e;if(this.locked||getComputedStyle(t).overflowY==="hidden")return;let o=innerWidth-e.clientWidth,i=t.style;this.locked={target:t,x:i.overflowX,y:i.overflowY,padding:i.paddingRight},i.overflowX="hidden",i.overflowY="hidden",o>0&&(i.paddingRight=`${o}px`)}unlockScroll(){if(!this.locked)return;let{target:e,x:t,y:o,padding:i}=this.locked;e.style.overflowX=t,e.style.overflowY=o,e.style.paddingRight=i,this.locked=null}};customElements.get("mc-caso-completo")||customElements.define("mc-caso-completo",p);})();
