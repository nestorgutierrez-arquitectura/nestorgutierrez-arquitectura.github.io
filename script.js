// ===== Menú en celular: el botón ☰ muestra u oculta los enlaces =====
const botonMenu = document.querySelector('.menu-boton');
if (botonMenu) {
  botonMenu.addEventListener('click', function () {
    document.querySelector('.menu nav').classList.toggle('abierto');
  });
}

// ===== Pestañas de Formación =====
// Cada botón .pestana guarda en data-panel el id del panel que debe mostrar.
document.querySelectorAll('.pestana').forEach(function (boton) {
  boton.addEventListener('click', function () {
    // 1) quitar "activa" a todos los botones y ocultar todos los paneles
    document.querySelectorAll('.pestana').forEach(function (b) { b.classList.remove('activa'); });
    document.querySelectorAll('.panel').forEach(function (p) { p.hidden = true; });
    // 2) activar el botón pulsado y mostrar su panel
    boton.classList.add('activa');
    document.getElementById(boton.dataset.panel).hidden = false;
  });
});

// ===== Visor de imágenes (galería) =====
// Solo existe en Arquitectura y Urbanismo; en las otras páginas se salta todo este bloque.
if (document.getElementById('visor')) {
// Cuando haces clic en una tarjeta, este código lee su atributo data-galeria,
// guarda la lista de imágenes y muestra la primera en pantalla completa.

const visor = document.getElementById('visor');        // el fondo oscuro
const visorImg = document.getElementById('visor-img');  // la imagen grande
const contador = document.getElementById('visor-contador');
const visorVideo = document.getElementById('visor-video');  // reproductor para los recorridos

let imagenes = [];  // lista de rutas del proyecto abierto
let actual = 0;     // posición de la imagen que se está viendo

// Muestra la imagen número "i" de la lista
function mostrar(i) {
  // % hace que al pasar la última vuelva a la primera (y al revés)
  actual = (i + imagenes.length) % imagenes.length;
  const ruta = imagenes[actual];
  const esVideo = ruta.endsWith('.mp4');       // ¿el elemento es un video?
  visorVideo.pause();
  visorImg.hidden = esVideo;                    // muestra la imagen o el video, no ambos
  visorVideo.hidden = !esVideo;
  if (esVideo) { visorVideo.src = ruta; visorVideo.play(); }
  else { visorImg.src = ruta; }
  contador.textContent = (actual + 1) + ' / ' + imagenes.length;
}

// 1) A cada tarjeta le agregamos el evento "clic"
document.querySelectorAll('.tarjeta[data-galeria]').forEach(function (tarjeta) {
  tarjeta.addEventListener('click', function () {
    imagenes = tarjeta.dataset.galeria.split(',');  // texto -> lista
    mostrar(0);
    visor.hidden = false;                           // aparece el visor
  });
});

// 2) Botones del visor
function cerrar() { visor.hidden = true; visorVideo.pause(); }
document.querySelector('.visor-cerrar').addEventListener('click', cerrar);
document.querySelector('.visor-flecha.izq').addEventListener('click', function () { mostrar(actual - 1); });
document.querySelector('.visor-flecha.der').addEventListener('click', function () { mostrar(actual + 1); });

// Clic en el fondo oscuro (fuera de la imagen) también cierra
visor.addEventListener('click', function (e) { if (e.target === visor) cerrar(); });

// 3) Teclado: Esc cierra, flechas cambian de imagen
document.addEventListener('keydown', function (e) {
  if (visor.hidden) return;
  if (e.key === 'Escape') cerrar();
  if (e.key === 'ArrowLeft') mostrar(actual - 1);
  if (e.key === 'ArrowRight') mostrar(actual + 1);
});
}
