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
const enviar = document.getElementById('enviar');

// Dominios mal tipeados que se ven seguido.
const TIPEOS = {
  'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com', 'yaho.com': 'yahoo.com'
};

function revisar(campo) {
  const valor = campo.value.trim();
  if (!valor) return campo.required ? 'Completá este campo.' : '';

  if (campo.type === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return 'Revisá el email: le falta algo.';
    const dominio = valor.split('@')[1].toLowerCase();
    if (TIPEOS[dominio]) return `¿Quisiste escribir @${TIPEOS[dominio]}?`;
  }
  if (campo.id === 'tienda' && valor.length < 4) return 'Poné la dirección de tu tienda.';
  return '';
}

function pintar(campo) {
  const error = revisar(campo);
  const caja = document.getElementById('err-' + campo.id);
  if (caja) caja.textContent = error;
  campo.closest('.form__row').toggleAttribute('data-mal', Boolean(error));
  campo.setAttribute('aria-invalid', error ? 'true' : 'false');
  return !error;
}

const campos = [...form.querySelectorAll('input')];
campos.forEach(campo => {
  // Avisamos al salir del campo, no mientras escribe.
  campo.addEventListener('blur', () => pintar(campo));
  // Si ya estaba marcado, lo limpiamos apenas lo corrige.
  campo.addEventListener('input', () => {
    if (campo.closest('.form__row').hasAttribute('data-mal')) pintar(campo);
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const malos = campos.filter(campo => !pintar(campo));
  if (malos.length) {
    status.removeAttribute('data-ok');
    status.textContent = malos.length === 1
      ? 'Falta corregir un campo.'
      : `Faltan corregir ${malos.length} campos.`;
    malos[0].focus();
    return;
  }

  enviar.setAttribute('aria-busy', 'true');
  enviar.disabled = true;
  enviar.textContent = 'Enviando…';
  status.removeAttribute('data-ok');
  status.textContent = '';

  // Acá iría el envío real. Ver README.
  setTimeout(() => {
    enviar.textContent = 'Pedido enviado';
    enviar.removeAttribute('aria-busy');
    status.setAttribute('data-ok', '');
    status.textContent = 'Listo. Te escribimos a ' + form.email.value.trim() + ' en 48 horas hábiles.';
  }, 700);
});
