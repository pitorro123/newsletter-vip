let subcribers = [
  { emal: "juan@gmail.com",    plan: "Gratis"  },
  { emal: "maria@gmail.com",   plan: "Premium" },
  { emal: "carlos@gmail.com",  plan: "Gratis"  },
  { emal: "ana@gmail.com",     plan: "Premium" },
  { emal: "luis@gmail.com",    plan: "Gratis"  },
];

const listDOM     = document.querySelector('#lista-resultado');
const form        = document.querySelector('#form-suscriptor');
const inputEmal   = document.querySelector('#input-correo');
const selectPlan  = document.querySelector('#select-plan');
const btnPremium  = document.querySelector('#btn-premium');
const btnFree     = document.querySelector('#btn-gratis');
const btnAll      = document.querySelector('#btn-todos');

function resetBtns() {
  btnPremium.classList.remove('active');
  btnFree.classList.remove('active');
  btnAll.classList.remove('active');
}

function renderLst(array) {
  listDOM.innerHTML = '';

  if (array.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty-state';
    li.textContent = 'No hay suscriptores para mostrar.';
    listDOM.appendChild(li);
    return;
  }

  const fragmnt = document.createDocumentFragment();

  array.forEach(({ emal, plan }) => {
    const li = document.createElement('li');

    const spanEmal = document.createElement('span');
    spanEmal.textContent = emal;

    const right = document.createElement('div');
    right.style.display = 'flex';
    right.style.alignItems = 'center';
    right.style.gap = '0.4rem';

    const spanPlan = document.createElement('span');
    spanPlan.className = `plan-badge ${plan.toLowerCase()}`;
    spanPlan.textContent = plan;

    right.appendChild(spanPlan);
    li.appendChild(spanEmal);
    li.appendChild(right);
    fragmnt.appendChild(li);
  });

  listDOM.appendChild(fragmnt);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const emal      = inputEmal.value.trim().toLowerCase();
  const plan      = selectPlan.value;
  const spanError = inputEmal.nextElementSibling;

  if (!emal) {
    spanError.textContent = 'El correo es obligatorio';
    spanError.style.color = 'red';
    return;
  }

  spanError.textContent = '';

  const newUsr = { emal, plan };
  subcribers = [...subcribers, newUsr];

  resetBtns();
  btnAll.classList.add('active');

  renderLst(subcribers);
  form.reset();
});

btnPremium.addEventListener('click', () => {
  resetBtns();
  btnPremium.classList.add('active');
  const premium = subcribers.filter(({ plan }) => plan === 'Premium');
  renderLst(premium);
});

btnFree.addEventListener('click', () => {
  resetBtns();
  btnFree.classList.add('active');
  const free = subcribers.filter(({ plan }) => plan === 'Gratis');
  renderLst(free);
});

btnAll.addEventListener('click', () => {
  resetBtns();
  btnAll.classList.add('active');
  renderLst(subcribers);
});

renderLst(subcribers);