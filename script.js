const aEl = document.getElementById('a');
const bEl = document.getElementById('b');
const hasilEl = document.getElementById('hasil');
const ops = document.querySelectorAll('.op-btn');

function parseInput(el){
  const v = el.value.trim();
  if (v === '') return NaN;
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : NaN;
}

function formatNumber(n){
  if (!Number.isFinite(n)) return String(n);
  if (Math.abs(n) >= 1e12 || (Math.abs(n) < 1e-9 && n !== 0)) {
    return n.toExponential(6);
  }
  if (Number.isInteger(n)) return String(n);
  return parseFloat(n.toFixed(10)).toString();
}

function showResult(value){
  hasilEl.textContent = formatNumber(value);
}

function showError(msg){
  hasilEl.innerHTML = `<span class="error">${msg}</span>`;
}

function compute(op){
  const a = parseInput(aEl);
  const b = parseInput(bEl);

  if (Number.isNaN(a) || Number.isNaN(b)){
    showError('Harap Masukkan 2 angka valid');
    return;
  }

  let res;
  switch(op){
    case '+': res = a + b; break;
    case '-': res = a - b; break;
    case '*': res = a * b; break;
    case '/':
      if (b === 0){
        showError('Tidak dapat dibagi 0');
        return;
      }
      res = a / b; break;
    default:
      showError('Operasi tidak dikenal'); return;
  }

  if (Object.is(res, -0)) res = 0;
  showResult(res);
}

ops.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.animate([{ transform: 'scale(0.98)' }, { transform: 'scale(1)' }], { duration:120 });
    compute(btn.dataset.op);
  });
});

bEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    compute('+');
  }
});

aEl.addEventListener('input', () => { hasilEl.textContent = '0'; });
bEl.addEventListener('input', () => { hasilEl.textContent = '0'; });

showResult(0);
