document.addEventListener('DOMContentLoaded', () => {
  // --- COUNTDOWN TIMER ---
  // Fecha objetivo: 7 de Noviembre de 2026 18:30:00 (Hora local de la boda)
  const targetDate = new Date('November 7, 2026 18:30:00').getTime();

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      // El gran día ha llegado
      document.getElementById('countdown').innerHTML = `<p style="font-family: 'Playfair Display', serif; font-size: 1.5rem; color: var(--accent-sage);">¡Hoy es el gran día!</p>`;
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Padding zeros
    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  // Actualizar el contador al instante y cada segundo
  updateCountdown();
  setInterval(updateCountdown, 1000);


  // --- TOAST NOTIFICATIONS ---
  const toast = document.getElementById('toastMessage');
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }


  // --- COPIAR ALIAS DE REGALO ---
  const btnCopiarCbu = document.getElementById('btnCopiarCbu');
  if (btnCopiarCbu) {
    btnCopiarCbu.addEventListener('click', () => {
      const aliasText = 'leandro.y.valentina.boda';
      navigator.clipboard.writeText(aliasText)
        .then(() => {
          showToast('¡Alias copiado al portapapeles!');
        })
        .catch(err => {
          console.error('Error al copiar: ', err);
          showToast('No se pudo copiar el alias. Cópialo manualmente.');
        });
    });
  }


  // --- FORMULARIO RSVP ---
  const rsvpForm = document.getElementById('rsvpForm');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('inputName').value;
      const asistencia = document.getElementById('selectAsistencia').value;
      const menu = document.getElementById('selectMenu').value;
      const email = document.getElementById('inputEmail').value;

      // Simulación de envío
      console.log('RSVP Enviado:', { name, asistencia, menu, email });

      if (asistencia === 'si') {
        showToast(`¡Gracias ${name}! Confirmamos tu asistencia.`);
      } else {
        showToast('Gracias por informarnos. Te extrañaremos.');
      }

      // Reiniciar formulario
      rsvpForm.reset();
    });
  }
});
