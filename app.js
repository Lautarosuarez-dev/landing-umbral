// Calculadora: inversion x (3 - ROAS) x 12 meses.
const TARGET_ROAS = 3;

const pesos = new Intl.NumberFormat('es-AR', {
  style: 'currency', currency: 'ARS', maximumFractionDigits: 0
});

const spend = document.getElementById('spend');
const roas = document.getElementById('roas');
const spendOut = document.getElementById('spend-out');
const roasOut = document.getElementById('roas-out');
const gap = document.getElementById('gap');
const gapCaption = document.getElementById('gap-caption');

function render() {
  const inversion = Number(spend.value);
  const actual = Number(roas.value);

  spendOut.value = pesos.format(inversion);
  roasOut.value = actual.toLocaleString('es-AR', { minimumFractionDigits: 1 }) + '×';

  const brecha = Math.max(0, (TARGET_ROAS - actual)) * inversion * 12;

  if (brecha > 0) {
    gap.hidden = false;
    gap.textContent = pesos.format(brecha);
    gapCaption.textContent = `de facturación que queda sobre la mesa en doce meses si llevás esa cuenta a ROAS ${TARGET_ROAS}.`;
  } else {
    gap.hidden = true;
    gapCaption.textContent = `Tu cuenta ya rinde por encima de ROAS ${TARGET_ROAS}. Ahí la auditoría sirve para encontrar el techo, no para apagar un incendio.`;
  }
}

[spend, roas].forEach(el => el.addEventListener('input', render));
render();

// Formulario. Todavía no está conectado a ningún servicio: ver README.
const form = document.getElementById('form');
const status = document.getElementById('status');

form.addEventListener('submit', event => {
  event.preventDefault();

  const faltan = [...form.querySelectorAll('[required]')].filter(campo => !campo.value.trim());
  if (faltan.length) {
    status.removeAttribute('data-ok');
    status.textContent = 'Completá nombre, tienda y email para poder responderte.';
    faltan[0].focus();
    return;
  }

  status.setAttribute('data-ok', '');
  status.textContent = 'Pedido tomado. Te escribimos a ' + form.email.value + ' en 48 horas hábiles.';
  form.querySelector('button').disabled = true;
});
