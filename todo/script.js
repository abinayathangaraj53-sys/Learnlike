const addTaskBtn = document.getElementById('add-task-btn');
const newTaskInput = document.getElementById('new-task');
const taskList = document.getElementById('task-list');
const searchInput = document.getElementById('search');

function createTask(text) {
  const card = document.createElement('div');
  card.className = 'task-card';

  const taskRow = document.createElement('div');
  taskRow.className = 'task-row';

  const taskLeft = document.createElement('div');
  taskLeft.className = 'task-left';

  const checkbox = document.createElement('div');
  checkbox.className = 'checkbox';
  checkbox.addEventListener('click', () => {
    checkbox.classList.toggle('checked');
    taskText.classList.toggle('completed');
  });

  const taskText = document.createElement('div');
  taskText.className = 'task-text';
  taskText.textContent = text;

  taskLeft.append(checkbox, taskText);

  const taskActions = document.createElement('div');
  taskActions.className = 'task-actions';

  const editBtn = document.createElement('button');
  editBtn.className = 'icon-btn edit';
  editBtn.textContent = '✏️';
  editBtn.title = 'Edit Task';
  editBtn.addEventListener('click', () => {
    const newText = prompt('Edit task:', taskText.textContent);
    if (newText) taskText.textContent = newText;
  });

  const addSubBtn = document.createElement('button');
  addSubBtn.className = 'icon-btn';
  addSubBtn.textContent = '+';
  addSubBtn.title = 'Add Subtask';
  addSubBtn.addEventListener('click', () => {
    subContainer.style.display = subContainer.style.display === 'flex' ? 'none' : 'flex';
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'icon-btn';
  deleteBtn.textContent = '🗑️';
  deleteBtn.title = 'Delete Task';
  deleteBtn.addEventListener('click', () => {
    card.remove();
    checkEmpty();
  });

  taskActions.append(editBtn, addSubBtn, deleteBtn);
  taskRow.append(taskLeft, taskActions);

  const subContainer = document.createElement('div');
  subContainer.className = 'add-sub children';
  subContainer.style.display = 'none';

  const subInput = document.createElement('input');
  subInput.type = 'text';
  subInput.placeholder = 'Add subtask...';

  const subAddBtn = document.createElement('button');
  subAddBtn.textContent = '+';
  subAddBtn.addEventListener('click', () => {
    const subText = subInput.value.trim();
    if (!subText) return;
    const subTaskCard = createTask(subText);
    subContainer.appendChild(subTaskCard);
    subInput.value = '';
  });

  subContainer.append(subInput, subAddBtn);
  card.append(taskRow, subContainer);

  return card;
}

function checkEmpty() {
  if (!taskList.querySelector('.task-card')) {
    taskList.innerHTML = `<div class="empty">No tasks yet. Add your first task!</div>`;
  }
}

addTaskBtn.addEventListener('click', () => {
  const text = newTaskInput.value.trim();
  if (!text) return;
  if (taskList.querySelector('.empty')) taskList.innerHTML = '';
  const taskCard = createTask(text);
  taskList.appendChild(taskCard);
  newTaskInput.value = '';
});

newTaskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTaskBtn.click();
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const tasks = taskList.querySelectorAll('.task-card');
  tasks.forEach(task => {
    const text = task.querySelector('.task-text').textContent.toLowerCase();
    task.style.display = text.includes(query) ? 'flex' : 'none';
  });
});

