const KEY = 'tasks';
const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const count = document.getElementById('count');

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}


function saveTasks() {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch (e) {
    console.warn('Could not save tasks', e);
  }
}

let tasks = loadTasks();


function render() {
  list.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';

    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = task.done;
    box.addEventListener('change', () => toggleTask(task.id));
    const text = document.createElement('span');
    text.textContent = task.text;
    label.append(box, text);

    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = 'Delete';
    del.addEventListener('click', () => deleteTask(task.id));

    li.append(label, del);
    list.append(li);
  });

  if (!tasks.length) {
    list.innerHTML = '<li class="empty">No tasks yet. Add your first one above.</li>';
  }
  const left = tasks.filter(t => !t.done).length;
  count.textContent = `${left} left, ${tasks.length - left} completed`;
}

function update() {
  saveTasks();
  render();
}

function addTask(text) {
  tasks.push({ id: Date.now(), text, done: false });
  update();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  update();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  update();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = '';
  input.focus();
});

render();
