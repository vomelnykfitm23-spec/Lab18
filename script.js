const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

let todos = [
  { id: 1, text: 'Сходити в магазин', checked: true },
  { id: 2, text: 'Виконати лаб.18', checked: true },
  { id: 3, text: 'Скинути готове завдання', checked: false }
];

function newTodo() {
  const text = prompt('Введіть нову справу:');
  if (text) {
    const newItem = {
      id: Date.now(),
      text,
      checked: false
    };
    todos.push(newItem);
    render();
    updateCounter();
  }
}

function renderTodo(todo) {
  return `
    <li class="list-group-item">
      <input type="checkbox" class="form-check-input me-2" id="${todo.id}" ${todo.checked ? 'checked' : ''} onChange="checkTodo(${todo.id})" />
      <label for="${todo.id}">
        <span class="${todo.checked ? 'text-success text-decoration-line-through' : ''}">${todo.text}</span>
      </label>
      <button class="btn btn-danger btn-sm float-end" onClick="deleteTodo(${todo.id})">delete</button>
    </li>
  `;
}

function render() {
  list.innerHTML = '';
  todos.forEach(todo => {
    list.insertAdjacentHTML('beforeend', renderTodo(todo));
  });
}

function updateCounter() {
  itemCountSpan.textContent = todos.length;
  uncheckedCountSpan.textContent = todos.filter(todo => !todo.checked).length;
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  render();
  updateCounter();
}

function checkTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.checked = !todo.checked;
    render();
    updateCounter();
  }
}


render();
updateCounter();