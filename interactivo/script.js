const STORAGE_KEY = "muro_esperanza_v4";
const muro = document.getElementById("muro");
const contador = document.getElementById("contador");
const modalEscribir = document.getElementById("modalEscribir");
const modalLectura = document.getElementById("modalLectura");
const textoPensamiento = document.getElementById("textoPensamiento");
const pensamientoMostrado = document.getElementById("pensamientoMostrado");
const contadorCaracteres = document.getElementById("contadorCaracteres");
const selectorColores = document.getElementById("selectorColores");
const selectorEmojis = document.getElementById("selectorEmojis");
const fichaPrevia = document.getElementById("fichaPrevia");

let datos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || { historias: {}, reacciones: {} };
const TOTAL = 160;
const COLORES = ['#F5B7B3', '#F6DCD5', '#619196', '#84B6CB', '#B3D9EB'];
const EMOJIS = ['🌱', '☀️', '🌧️', '🌻', '🧠', '🕯️', '🌈', '🦋', '❤️', '✨'];

let colorSeleccionado = COLORES[0];
let emojiSeleccionado = EMOJIS[0];
let idSeleccionado = null;

function crearSelectores() {
    if(!selectorColores ||!selectorEmojis) return;
    selectorColores.innerHTML = ""; selectorEmojis.innerHTML = "";
    COLORES.forEach(c => {
        const d = document.createElement('div'); d.className = 'color-opcion'; d.style.background = c;
        if (c === colorSeleccionado) d.classList.add('seleccionado');
        d.onclick = () => { colorSeleccionado = c; actualizarPrevia(); document.querySelectorAll('.color-opcion').forEach(x=>x.classList.remove('seleccionado')); d.classList.add('seleccionado'); };
        selectorColores.appendChild(d);
    });
    EMOJIS.forEach(e => {
        const d = document.createElement('div'); d.className = 'emoji-opcion'; d.textContent = e;
        if (e === emojiSeleccionado) d.classList.add('seleccionado');
        d.onclick = () => { emojiSeleccionado = e; actualizarPrevia(); document.querySelectorAll('.emoji-opcion').forEach(x=>x.classList.remove('seleccionado')); d.classList.add('seleccionado'); };
        selectorEmojis.appendChild(d);
    });
}
function actualizarPrevia() {
    if(!fichaPrevia) return;
    fichaPrevia.style.background = colorSeleccionado;
    fichaPrevia.textContent = emojiSeleccionado;
    fichaPrevia.style.boxShadow = `0 0 15px ${colorSeleccionado}`;
}

function crearMuro() {
    if(!muro) return;
    muro.innerHTML = "";
    for (let id = 1; id <= TOTAL; id++) {
        const ficha = document.createElement("button"); ficha.className = "ficha"; ficha.dataset.id = id;
        if (datos.historias[id]) {
            const h = datos.historias[id]; ficha.classList.add("sellada"); ficha.style.background = h.color; ficha.textContent = h.emoji;
            ficha.style.setProperty('--c', h.color); ficha.style.boxShadow = `0 0 15px ${h.color}`;
            ficha.addEventListener("click", () => leerHistoria(id));
        } else { ficha.classList.add("disponible"); ficha.addEventListener("click", () => abrirEscritura(id)); }
        muro.appendChild(ficha);
    }
}
function abrirEscritura(id) { idSeleccionado = id; if(textoPensamiento) textoPensamiento.value = ""; if(contadorCaracteres) contadorCaracteres.textContent = "0/500"; crearSelectores(); actualizarPrevia(); if(modalEscribir) modalEscribir.classList.add("activo"); }
function sellarHistoria() {
    const txt = textoPensamiento.value.trim(); if (txt.length < 5) return alert("Escribe al menos 5 caracteres");
    datos.historias[idSeleccionado] = { texto: txt, color: colorSeleccionado, emoji: emojiSeleccionado };
    datos.reacciones[idSeleccionado] = { abrazo: 0, identifico: 0, gracias: 0 };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(datos)); crearMuro(); cerrarModalEscritura(); actualizarContador();
}
function leerHistoria(id) {
    idSeleccionado = id; const h = datos.historias[id]; const r = datos.reacciones[id] || { abrazo: 0, identifico: 0, gracias: 0 };
    if(pensamientoMostrado){ pensamientoMostrado.textContent = h.texto; pensamientoMostrado.style.borderLeft = `5px solid ${h.color}`; pensamientoMostrado.style.boxShadow = `0 0 25px ${h.color}77`; }
    const ca = document.getElementById("c-abrazo"); if(ca) ca.textContent = r.abrazo;
    const ci = document.getElementById("c-identifico"); if(ci) ci.textContent = r.identifico;
    const cg = document.getElementById("c-gracias"); if(cg) cg.textContent = r.gracias;
    if(modalLectura) modalLectura.classList.add("activo");
}
function darReaccion(tipo, boton) {
    if (!idSeleccionado) return;
    if (!datos.reacciones[idSeleccionado]) datos.reacciones[idSeleccionado] = { abrazo: 0, identifico: 0, gracias: 0 };
    datos.reacciones[idSeleccionado][tipo]++;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
    const map = { abrazo: "c-abrazo", identifico: "c-identifico", gracias: "c-gracias" };
    const el = document.getElementById(map[tipo]); if(el) el.textContent = datos.reacciones[idSeleccionado][tipo];
    boton.classList.remove("animado"); void boton.offsetWidth; boton.classList.add("animado");
}
function cerrarModalEscritura() { if(modalEscribir) modalEscribir.classList.remove("activo"); }
function cerrarModalLectura() { if(modalLectura) modalLectura.classList.remove("activo"); }
if(textoPensamiento) textoPensamiento.addEventListener("input", () => { contadorCaracteres.textContent = `${textoPensamiento.value.length}/500`; });
function actualizarContador() { if(contador) contador.textContent = Object.keys(datos.historias).length; }

const bSellar = document.getElementById("botonSellar"); if(bSellar) bSellar.addEventListener("click", sellarHistoria);
document.querySelectorAll(".boton-reaccion").forEach(b => { b.addEventListener("click", () => darReaccion(b.dataset.tipo, b)); });
const bCerrarE = document.getElementById("cerrarEscritura"); if(bCerrarE) bCerrarE.addEventListener("click", cerrarModalEscritura);
const bCerrarL = document.getElementById("cerrarLectura"); if(bCerrarL) bCerrarL.addEventListener("click", cerrarModalLectura);
const bCerrarL2 = document.getElementById("botonCerrarLectura"); if(bCerrarL2) bCerrarL2.addEventListener("click", cerrarModalLectura);
window.addEventListener("click", (e) => { if (e.target === modalEscribir) cerrarModalEscritura(); if (e.target === modalLectura) cerrarModalLectura(); });

const botonEsquina = document.getElementById("botonEsquina");
const botonVolver = document.getElementById("botonVolver");
if (botonEsquina && botonVolver) {
  botonEsquina.addEventListener("click", (e) => {
    e.stopPropagation();
    botonVolver.classList.toggle("oculto");
  });
  document.addEventListener("click", (e) => {
    if (e.target!== botonEsquina && e.target!== botonVolver) {
      botonVolver.classList.add("oculto");
    }
  });
}

crearSelectores(); crearMuro(); actualizarContador(); actualizarPrevia();