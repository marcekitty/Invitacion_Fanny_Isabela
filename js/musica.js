{
  const boton = document.querySelector('.music');
  const icono = boton.querySelector('use');
  const estado = document.querySelector('.music-status');
  const audio = document.getElementById('musica-fondo');

  function actualizarBoton() {
    const reproduciendo = !audio.paused && !audio.ended && !audio.error;
    icono.setAttribute('href', reproduciendo ? '#pause' : '#note');
    boton.setAttribute('aria-label', reproduciendo ? 'Pausar música' : 'Reproducir música');
  }

  function mostrarError() {
    actualizarBoton();
    estado.textContent = 'No se pudo reproducir la música.';
  }

  audio.addEventListener('play', actualizarBoton);
  audio.addEventListener('pause', actualizarBoton);
  audio.addEventListener('ended', actualizarBoton);
  audio.addEventListener('error', mostrarError);

  boton.addEventListener('click', async () => {
    if (!audio.paused && !audio.error) {
      audio.pause();
      return;
    }

    estado.textContent = '';
    try {
      if (audio.error) {
        audio.load();
      }
      await audio.play();
    } catch (error) {
      if (error.name !== 'AbortError') {
        mostrarError();
      }
    }
  });
}
