const skills = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js'];
const outputEl = document.getElementById('output');
const inputEl = document.getElementById('itemInput');

function render(lastAction) {
  outputEl.textContent =
    'Action: ' + lastAction + '\n' +
    'Array: ' + JSON.stringify(skills) + '\n' +
    'Length: ' + skills.length + '\n' +
    'First [0]: ' + (skills[0] ?? 'empty') + '\n' +
    'Last [length - 1]: ' + (skills[skills.length - 1] ?? 'empty') + '\n' +
    'Slice(0, 3): ' + JSON.stringify(skills.slice(0, 3));
}

window.pushItem = function () {
  const val = inputEl.value.trim();
  if (!val) return;
  skills.push(val);
  inputEl.value = '';
  render('push("' + val + '")');
};

window.popItem = function () {
  const removed = skills.pop();
  render('pop() -> removed ' + JSON.stringify(removed));
};

window.unshiftItem = function () {
  const val = inputEl.value.trim();
  if (!val) return;
  skills.unshift(val);
  inputEl.value = '';
  render('unshift("' + val + '")');
};

window.shiftItem = function () {
  const removed = skills.shift();
  render('shift() -> removed ' + JSON.stringify(removed));
};

render('Initial array');
