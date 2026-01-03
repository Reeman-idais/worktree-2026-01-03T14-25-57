const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    updateThemeIcon();
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

function updateThemeIcon() {
    themeIcon.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
}

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeIcon();
    }
});

// Add todo when button is clicked
addBtn.addEventListener('click', addTodo);

// Add todo when Enter key is pressed
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const todoText = todoInput.value.trim();

    if (todoText === '') {
        alert('Please enter a todo!');
        return;
    }

    // Create new todo item
    const listItem = document.createElement('li');
    listItem.className = 'todo-item';

    // Create todo text span
    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = todoText;

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        listItem.remove();
        updateEmptyMessage();
    });

    // Append elements
    listItem.appendChild(textSpan);
    listItem.appendChild(deleteBtn);
    todoList.appendChild(listItem);

    // Clear input field
    todoInput.value = '';
    todoInput.focus();

    updateEmptyMessage();
}

function updateEmptyMessage() {
    if (todoList.children.length === 0) {
        const emptyMsg = document.createElement('li');
        emptyMsg.className = 'empty-message';
        emptyMsg.textContent = 'No todos yet. Add one to get started!';
        todoList.appendChild(emptyMsg);
    } else {
        const emptyMsg = todoList.querySelector('.empty-message');
        if (emptyMsg) {
            emptyMsg.remove();
        }
    }
}

// Show empty message on page load
updateEmptyMessage();
