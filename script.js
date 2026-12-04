const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const empty = document.getElementById('empty');
const count = document.getElementById('count');
const clearDone = document.getElementById('clear-done');
const filterBtns = document.querySelectorAll('.filter');
const barFill = document.getElementById('bar-fill');
const progressText = document.getElementById('progress-text');

const KEY = 'todos-v1';
let todos = load();
let filter = 'all';

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(todos));
}

function render() {
  list.innerHTML = '';

  const visible = todos.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  visible.forEach(t => {
    const li = document.createElement('li');
    li.className = 'item' + (t.done ? ' done' : '');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = t.done;
    cb.setAttribute('aria-label', 'Mark done');
    cb.addEventListener('change', () => {
      t.done = cb.checked;
      save();
      render();
    });

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = t.text;

    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = '🗑️';
    del.setAttribute('aria-label', 'Delete task');
    del.addEventListener('click', () => {
      todos = todos.filter(x => x.id !== t.id);
      save();
      render();
    });

    li.append(cb, span, del);
    list.appendChild(li);
  });

  empty.hidden = visible.length > 0;
  const left = todos.filter(t => !t.done).length;
  count.textContent = '🎯 ' + left + (left === 1 ? ' task left' : ' tasks left');

  const total = todos.length;
  const doneCount = total - left;
  barFill.style.width = total ? (doneCount / total) * 100 + '%' : '0%';

  if (total === 0) progressText.textContent = "Let's get things done ✨";
  else if (left === 0) progressText.textContent = '🎉 All done! Great job!';
  else progressText.textContent = '🚀 ' + doneCount + ' of ' + total + ' completed';
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.unshift({ id: Date.now(), text, done: false });
  input.value = '';
  save();
  render();
});

clearDone.addEventListener('click', () => {
  todos = todos.filter(t => !t.done);
  save();
  render();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    render();
  });
});

render();
