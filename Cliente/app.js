const original = [
  { name: 'Lasanha', number: 45 },
  { name: 'Salada', number: 12 },
  { name: 'Hambúrguer', number: 30 },
  { name: 'Omelete', number: 8 },
  { name: 'Strogonoff', number: 27 },
];

// Assim como no programa em C, primeiro ordenamos o prefixo n − 1.
function* insertionSort(orders, n) {
  if (n <= 1) {
    if (n === 1) yield { orders: [...orders], key: orders[0], count: 1 };
    return;
  }
  yield* insertionSort(orders, n - 1);
  const key = orders[n - 1];
  let j = n - 2;
  while (j >= 0 && orders[j].number > key.number) {
    orders[j + 1] = orders[j];
    j--;
  }
  orders[j + 1] = key;
  yield { orders: [...orders], key, count: n };
}

const incoming = document.querySelector('#incoming');
const outgoing = document.querySelector('#outgoing');
const empty = document.querySelector('#empty');
const status = document.querySelector('#status');
const step = document.querySelector('#step');
const stepLabel = step.querySelector('span');
const run = document.querySelector('#run');
const reset = document.querySelector('#reset');
let trace;
const ticket = ({ number }) => `#${String(number).padStart(2, '0')}`;

function render(list, orders, active) {
  list.replaceChildren(...orders.map((order, index) => {
    const item = document.createElement('li');
    item.className = order === active ? 'order active' : 'order';
    for (const [className, text] of [['position', String(index + 1).padStart(2, '0')], ['dish', order.name], ['ticket', ticket(order)]]) {
      const label = document.createElement('span');
      label.className = className;
      label.textContent = text;
      if (className === 'position') label.setAttribute('aria-hidden', 'true');
      item.append(label);
    }
    return item;
  }));
}

function report(message) {
  const dot = document.createElement('span');
  dot.className = 'dot';
  status.replaceChildren(dot, message);
}

function restart() {
  trace = insertionSort([...original], original.length);
  render(outgoing, []);
  outgoing.hidden = true;
  empty.hidden = false;
  run.disabled = step.disabled = false;
  stepLabel.textContent = 'Passo a passo';
  report(`${original.length} comandas aguardando ordenação`);
}

function show(frame, highlight) {
  const { orders, key, count } = frame;
  const complete = count === original.length;
  empty.hidden = true;
  outgoing.hidden = false;
  render(outgoing, orders, highlight ? key : undefined);
  report(complete
    ? 'Comandas ordenadas! A fila está pronta para a cozinha.'
    : count === 1
      ? `Etapa 1 de ${original.length}: ${ticket(key)} é o caso base.`
      : `Etapa ${count} de ${original.length}: ${ticket(key)} inserida no trecho ordenado.`);
  stepLabel.textContent = complete ? 'Passo a passo' : 'Próximo passo';
  if (complete) {
    if (document.activeElement === step || document.activeElement === run) reset.focus();
    step.disabled = run.disabled = true;
  }
}

step.addEventListener('click', () => {
  const { value, done } = trace.next();
  if (!done) show(value, true);
});
run.addEventListener('click', () => {
  let last;
  for (const frame of trace) last = frame;
  if (last) show(last, false);
});
reset.addEventListener('click', restart);
render(incoming, original);
restart();
