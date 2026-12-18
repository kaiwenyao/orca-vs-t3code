const buttons = [...document.querySelectorAll('.choices button')];
const cases = [...document.querySelectorAll('.case')];
function choose(index) {
  buttons.forEach((button, i) => {
    button.setAttribute('aria-pressed', i === index);
    cases[i].hidden = i !== index;
  });
}
buttons.forEach((button, i) => button.addEventListener('click', () => choose(i)));
choose(0);
const all = [...document.querySelectorAll('details')];
const expand = document.querySelector('#expand');
function updateLabel(){
  expand.textContent = all.every(item => item.open) ? '收起全部 －' : '展开全部 ＋';
}
all.forEach(item => item.addEventListener('toggle', updateLabel));
expand.onclick = () => {
  const open = !all.every(item => item.open);
  all.forEach(item => item.open = open);
  updateLabel();
};
document.querySelector('.print').onclick = () => window.print();
let original;
window.addEventListener('beforeprint', () => {
  original = all.map(item => item.open);
  all.forEach(item => item.open = true);
});
window.addEventListener('afterprint', () => {
  if (original) all.forEach((item, i) => item.open = original[i]);
});
document.body.classList.add('ready');
