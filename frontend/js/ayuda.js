// Funcionalidad para abrir/cerrar acordeón de FAQ
function toggleFaq(element) {
  const card = element.parentElement;
  const isActive = card.classList.contains('is-active');

  // Cerrar todos los demás activos para mantener orden
  const activeCards = document.querySelectorAll('.faq-card.is-active');
  activeCards.forEach(c => {
    if (c !== card) {
      c.classList.remove('is-active');
    }
  });

  // Alternar el actual
  if (isActive) {
    card.classList.remove('is-active');
  } else {
    card.classList.add('is-active');
  }
}

function hideToast() {
  document.getElementById('toastNotification').style.display = 'none';
}
