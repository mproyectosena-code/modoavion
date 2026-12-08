
// ===== ANIMACION DE ENTRADA - MODO AVION =====
document.addEventListener('DOMContentLoaded', function() {
  const intro = document.getElementById('intro-video');
  const videoIntro = document.getElementById('videoIntro');
  const btn = document.getElementById('btnDespegar');
  if (intro && videoIntro && btn) {
    function mostrarBoton() {
      btn.classList.add('mostrar');
    }
    function entrarPagina() {
      intro.classList.add('oculto');
      setTimeout(function(){ intro.style.display = 'none'; }, 600);
    }
    // Cuando termina la animación M-O-D-O-A-V-I-O-N, aparece DESPEGAR
    videoIntro.addEventListener('ended', mostrarBoton);
    // Por si acaso, a los 4 segundos igual aparece el botón
    setTimeout(mostrarBoton, 4000);
    // SOLO cuando le dan clic al botón, entra
    btn.addEventListener('click', entrarPagina);
    videoIntro.play().catch(function(){});
  }
});

const API_URL = "https://script.google.com/macros/s/AKfycbwTdIBnhfdFF77fJxrFTVEW71W-4M3SdMWNmrP98cAkiT9d6JhRREkvAk2VImxARGWChg/exec";

function initRetos() {
  const fraseBox = document.getElementById("frase-box");
  if(!fraseBox) return;
}
function iniciarContador() {
  window.timerInterval = setInterval(() => {}, 1000);
}

document.addEventListener('DOMContentLoaded', function(){
  const s = document.getElementById('seccion-transmedia');
  if(!s) return;
  s.querySelectorAll('.tarjeta').forEach(function(t){
    t.addEventListener('click', function(){ t.classList.toggle('volteada'); });
  });
});

// --- MURO CONECTADO A LA NUBE ---
const TOTAL=60;
const COLORES=['#F5B7B3','#F6DCD5','#84B6CB','#B3D9EB'];
const EMOJIS_DATA=[
  {e:'🌱', significado:'Crecimiento'},
  {e:'☀️', significado:'Esperanza'},
  {e:'🌧️', significado:'Tristeza'},
  {e:'🌻', significado:'Florecer'},
  {e:'🧠', significado:'Proceso'},
  {e:'🕯️', significado:'Renacer'},
  {e:'🌈', significado:'Superación'},
  {e:'🦋', significado:'Transformación'},
  {e:'❤️', significado:'Sanar'}
];

let colorSel=COLORES[0]; 
let emojiSel=EMOJIS_DATA[0].e; 
let idSel=null;
let datosMuro={historias:{},reacciones:{}};

async function cargarMuroDesdeNube(){
  try {
    let res = await fetch(API_URL);
    let lista = await res.json();
    datosMuro = {historias:{}, reacciones:{}};
    lista.forEach(item => {
      datosMuro.historias[item.id] = {texto: item.texto, color: item.color, emoji: item.emoji};
      datosMuro.reacciones[item.id] = {abrazo: Number(item.abrazo)||0, identifico: Number(item.identifico)||0, gracias: Number(item.gracias)||0};
    });
  } catch(e){ console.log("Sin conexión, muro vacío"); }
  crearMuro();
}

function crearSelectoresMuro(){
  const sC=document.getElementById("selectorColores"); 
  const sE=document.getElementById("selectorEmojis");
  if(!sC||!sE) return; 
  sC.innerHTML=""; sE.innerHTML="";
  COLORES.forEach(c=>{
    const d=document.createElement('div'); 
    d.className='color-opcion'; d.style.background=c;
    if(c===colorSel) d.classList.add('seleccionado');
    d.onclick=()=>{
      colorSel=c; 
      actualizarPreviaMuro();
      document.querySelectorAll('.color-opcion').forEach(x=>x.classList.remove('seleccionado'));
      d.classList.add('seleccionado');
    };
    sC.appendChild(d);
  });
  EMOJIS_DATA.forEach(item=>{
    const d=document.createElement('div'); 
    d.className='emoji-opcion'; 
    d.innerHTML = `<span class="emoji">${item.e}</span><span class="palabra">${item.significado}</span>`;
    if(item.e===emojiSel) d.classList.add('seleccionado');
    d.onclick=()=>{
      emojiSel=item.e; 
      actualizarPreviaMuro();
      document.querySelectorAll('.emoji-opcion').forEach(x=>x.classList.remove('seleccionado'));
      d.classList.add('seleccionado');
    };
    sE.appendChild(d);
  });
}

function actualizarPreviaMuro(){
  const fp=document.getElementById("fichaPrevia"); 
  if(!fp) return;
  fp.style.background=colorSel; 
  fp.textContent=emojiSel;
  const modal = document.querySelector('#modalEscribir .modal-contenido-muro');
  if(modal) modal.style.background = colorSel;
}

function crearMuro(){
  const muro=document.getElementById("muro"); const cont=document.getElementById("contador");
  if(!muro) return; muro.innerHTML="";
  for(let id=1; id<=TOTAL; id++){
    const ficha=document.createElement("button"); ficha.className="ficha"; ficha.dataset.id=id;
    if(datosMuro.historias[id]){
      const h=datosMuro.historias[id];
      ficha.classList.add("sellada");
      ficha.style.background=h.color;
      ficha.textContent=h.emoji;
      ficha.style.boxShadow=`0 0 12px ${h.color}`;
      ficha.addEventListener("click",()=>leerHistoria(id));
    } else {
      ficha.classList.add("disponible");
      ficha.addEventListener("click",()=>abrirEscritura(id));
    }
    muro.appendChild(ficha);
  }
  if(cont) cont.textContent=Object.keys(datosMuro.historias).length;
}

function abrirEscritura(id){
  idSel=id;
  const txt=document.getElementById("textoPensamiento"); if(txt) txt.value="";
  const cc=document.getElementById("contadorCaracteres"); if(cc) cc.textContent="0/120 palabras";
  crearSelectoresMuro(); actualizarPreviaMuro();
  document.getElementById("modalEscribir")?.classList.add("activo");
}

async function sellarHistoria(){
  const txt=document.getElementById("textoPensamiento"); if(!txt) return;
  const v=txt.value.trim(); if(v.length<5) return alert("Escribe al menos 5 caracteres");
  const btn=document.getElementById("botonSellar"); if(btn) btn.textContent="Sellando...";
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ accion:"guardar", id:idSel, texto:v, color:colorSel, emoji:emojiSel })
    });
    datosMuro.historias[idSel]={texto:v,color:colorSel,emoji:emojiSel};
    datosMuro.reacciones[idSel]={abrazo:0,identifico:0,gracias:0};
  } catch(e){ alert("Error de conexión, intenta de nuevo"); }
  if(btn) btn.textContent="Sellar historia";
  crearMuro(); cerrarModalEscritura();
}

function leerHistoria(id){
  idSel=id; 
  const h=datosMuro.historias[id]; 
  const r=datosMuro.reacciones[id]||{abrazo:0,identifico:0,gracias:0};
  const pm=document.getElementById("pensamientoMostrado"); 
  if(pm){pm.textContent=h.texto; pm.style.borderLeft=`5px solid ${h.color}`;}
  const ca=document.getElementById("c-abrazo"); if(ca) ca.textContent=r.abrazo;
  const ci=document.getElementById("c-identifico"); if(ci) ci.textContent=r.identifico;
  const cg=document.getElementById("c-gracias"); if(cg) cg.textContent=r.gracias;
  document.getElementById("modalLectura")?.classList.add("activo");
}

async function darReaccion(tipo){
  if(!idSel) return;
  if(!datosMuro.reacciones[idSel]) datosMuro.reacciones[idSel]={abrazo:0,identifico:0,gracias:0};
  datosMuro.reacciones[idSel][tipo]++;
  const map={abrazo:"c-abrazo",identifico:"c-identifico",gracias:"c-gracias"};
  const el=document.getElementById(map[tipo]); if(el) el.textContent=datosMuro.reacciones[idSel][tipo];
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ accion:"reaccion", id:idSel, tipo:tipo })
  });
}

function cerrarModalEscritura(){document.getElementById("modalEscribir")?.classList.remove("activo");}
function cerrarModalLectura(){document.getElementById("modalLectura")?.classList.remove("activo");}

document.addEventListener('DOMContentLoaded', () => {
  initRetos();
  crearSelectoresMuro(); crearMuro(); actualizarPreviaMuro();
  cargarMuroDesdeNube();
  document.getElementById("botonSellar")?.addEventListener("click", sellarHistoria);
  document.querySelectorAll(".boton-reaccion").forEach(b=>{
    b.addEventListener("click",()=>darReaccion(b.dataset.tipo));
  });
  document.getElementById("cerrarEscritura")?.addEventListener("click", cerrarModalEscritura);
  document.getElementById("cerrarLectura")?.addEventListener("click", cerrarModalLectura);
  document.getElementById("botonCerrarLectura")?.addEventListener("click", cerrarModalLectura);
  const t=document.getElementById("textoPensamiento");
  if(t) t.addEventListener("input",()=>{
    let palabras = t.value.trim().split(/\s+/).filter(p => p.length > 0);
    if(palabras.length > 120){
      t.value = palabras.slice(0,120).join(" ") + " ";
      palabras = palabras.slice(0,120);
    }
    const cc=document.getElementById("contadorCaracteres"); if(cc) cc.textContent=`${palabras.length}/120 palabras`;
  });
  window.addEventListener("click",(e)=>{
    if(e.target.id==="modalEscribir") cerrarModalEscritura();
    if(e.target.id==="modalLectura") cerrarModalLectura();
  });
  document.querySelectorAll('nav a[href^="#"]').forEach(enlace=>{
    enlace.addEventListener('click',function(e){
      e.preventDefault();
      const sec=document.querySelector(this.getAttribute('href'));
      if(sec) sec.scrollIntoView({behavior:'smooth'});
      const navEl=document.getElementById('nav'); if(navEl) navEl.classList.remove('activo');  
    });
  });

  const carruselODS = document.querySelector('.carrusel-ods');
  if(carruselODS){
    document.querySelectorAll('.carta-ods').forEach(c=>c.classList.remove('activa'));
    let presionado = false, inicioX = 0, scrollInicio = 0;
    carruselODS.addEventListener('mousedown', (e)=>{
      presionado = true;
      inicioX = e.pageX;
      scrollInicio = carruselODS.scrollLeft;
    });
    window.addEventListener('mousemove', (e)=>{
      if(!presionado) return;
      carruselODS.scrollLeft = scrollInicio - (e.pageX - inicioX);
    });
    window.addEventListener('mouseup', ()=> presionado = false);
  }

  const slider = document.getElementById('merchaScroll')
  if(slider){
    slider.addEventListener('wheel',(e)=>{ e.preventDefault(); slider.scrollLeft+=e.deltaY; },{passive:false});
    let isDown = false, startX, scrollLeft;
    slider.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX - slider.offsetLeft; scrollLeft = slider.scrollLeft; });
    slider.addEventListener('mouseleave', () => isDown = false);
    slider.addEventListener('mouseup', () => isDown = false);
    slider.addEventListener('mousemove', (e) => { if(!isDown) return; e.preventDefault(); const x = e.pageX - slider.offsetLeft; slider.scrollLeft = scrollLeft - (x - startX) * 2; });
  }
  const menuToggle=document.getElementById('menu-toggle'); const nav=document.getElementById('nav');
  if(menuToggle&&nav){ menuToggle.addEventListener('click',()=>{nav.classList.toggle('activo');}); }
});
