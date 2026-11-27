// Datos del negocio en un solo lugar para facilitar su actualización.
const DON_COURIER = {
  whatsapp: 'https://wa.me/593983929575',
  instagram: 'https://www.instagram.com/doncourier/',
  ratePerPound: 6.5,
  estimatedDays: 10,
  address: '8426 NW 70 St, Miami, Florida, 3166'
};

document.querySelectorAll('[data-wa]').forEach((link) => {
  link.href = DON_COURIER.whatsapp;
});
document.querySelectorAll('[data-instagram]').forEach((link) => {
  link.href = DON_COURIER.instagram;
});
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.getElementById('main-nav');
function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menú');
  mainNav.classList.remove('is-open');
}
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  mainNav.classList.toggle('is-open', !isOpen);
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 680) closeMenu();
});

const form = document.getElementById('calculator-form');
const weightInput = document.getElementById('weight');
const errorMessage = document.getElementById('weight-error');
const estimate = document.getElementById('estimate');
const estimateValue = document.getElementById('estimate-value');

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  weightInput.setAttribute('aria-invalid', 'true');
  estimate.hidden = true;
}
function clearError() {
  errorMessage.textContent = '';
  errorMessage.hidden = true;
  weightInput.removeAttribute('aria-invalid');
}

weightInput.addEventListener('input', clearError);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const weight = Number(weightInput.value);
  if (!weightInput.value.trim() || !Number.isFinite(weight) || weight <= 0) {
    showError('Ingresa un peso válido mayor que 0 libras.');
    weightInput.focus();
    return;
  }
  if (weight > 1000) {
    showError('Para pesos mayores a 1.000 lb, consulta directamente por WhatsApp.');
    weightInput.focus();
    return;
  }
  clearError();
  estimateValue.textContent = new Intl.NumberFormat('es-EC', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2
  }).format(weight * DON_COURIER.ratePerPound);
  estimate.hidden = false;
});
