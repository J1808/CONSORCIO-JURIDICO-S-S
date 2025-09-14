/* ====== SCROLL SUAVE PARA ENLACES ====== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

/* ====== TARJETAS DE SERVICIOS ====== */
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const img = card.dataset.img;
    if(img) card.style.backgroundImage = `url(${img})`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.backgroundImage = '';
  });
});

/* ====== ANIMACIÓN DE TITULOS SOBRE MÍ ====== */
const titulos = document.querySelectorAll('.titulo-rectangulo');

function aparecerScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  titulos.forEach(titulo => {
    const tituloTop = titulo.getBoundingClientRect().top;

    if(tituloTop < triggerBottom){
      titulo.style.opacity = 1;
      titulo.style.transform = 'translateY(0)';
    }
  });
}

window.addEventListener('scroll', aparecerScroll);
window.addEventListener('load', aparecerScroll);
