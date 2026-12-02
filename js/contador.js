const fechaEvento = Date.parse('2026-12-12T21:00:00-07:00');
const unidades = [
  { elemento: document.getElementById('dias'), segundos: 86400 },
  { elemento: document.getElementById('horas'), segundos: 3600 },
  { elemento: document.getElementById('minutos'), segundos: 60 },
  { elemento: document.getElementById('segundos'), segundos: 1 },
];

function actualizarContador() {
  const total = Math.max(0, Math.ceil((fechaEvento - Date.now()) / 1000));
  let restantes = total;

  for (const { elemento, segundos } of unidades) {
    elemento.textContent = String(Math.floor(restantes / segundos)).padStart(2, '0');
    restantes %= segundos;
  }

  return total;
}

if (actualizarContador() > 0) {
  const intervalo = setInterval(() => {
    if (actualizarContador() === 0) {
      clearInterval(intervalo);
    }
  }, 1000);
}
