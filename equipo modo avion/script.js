 document.addEventListener("DOMContentLoaded", () => {
  const membersData = {
    dana: {
      photos: ["img/dana blanco.jpg","img/dana rosa.jpg", "img/dana azul.jpeg"],
      colors: ["#FFFFFF","#F4A6A6", "#84B6CB" ]
    },
    alexa: {
      photos: ["img/alexa rosa.jpg", "img/alexa azul.jpg", "img/alexa blanco.jpg"],
      colors: ["#F4A6A6", "#84B6CB", "#FFFFFF"]
    },
    camila: {

      photos : ["img/camila azul.jpg","img/camila rosa.jpg", "img/camila blanco.jpg"],
      colors: [ "#84B6CB","#F4A6A6", "#FFFFFF"]
    },
    marbel: {
      photos: ["img/marbel blanco.jpg","img/marbel rosa.jpeg", "img/marbel azul.jpg"],
      colors: [ "#FFFFFF","#F4A6A6", "#84B6CB"]
    }
  };

  document.querySelectorAll('.team-card').forEach(card => {
    const member = card.dataset.member;
    const data = membersData[member];
    if (!data) return;

    const wrap = card.querySelector('.photo-wrap');
    const img = wrap.querySelector('img');
    const name = card.querySelector('h2');
    let index = 0;

    wrap.style.borderColor = data.colors[0];
    wrap.style.boxShadow = `0 0 50px ${data.colors[0]}`;
    name.style.color = data.colors[0];

    wrap.addEventListener('click', () => {
      index = (index + 1) % data.photos.length;
      img.src = data.photos[index];
      const color = data.colors[index];
      wrap.style.borderColor = color;
      wrap.style.boxShadow = `0 0 60px ${color}`;
      name.style.color = color;
    });
  });
});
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