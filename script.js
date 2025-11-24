document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');

    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    function addTodo() {
        const todoText = todoInput.value.trim();
        if (todoText === '') {
            return;
        }

        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${todoText}</span>
            <button class="delete-btn">Delete</button>
        `;

        todoList.appendChild(listItem);
        todoInput.value = '';

        // Add event listener for marking as complete
        listItem.querySelector('span').addEventListener('click', () => {
            listItem.classList.toggle('completed');
        });

        // Add event listener for deleting a todo
        listItem.querySelector('.delete-btn').addEventListener('click', () => {
            todoList.removeChild(listItem);
        });
    }
});