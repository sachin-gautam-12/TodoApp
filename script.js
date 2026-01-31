const todoInput = document.getElementById('new-todo');
const addTodoButton = document.getElementById('add-todo');
const todosList = document.getElementById('todos');

function addTodo() {
    const todoText = todoInput.value.trim();

    // Check if input is not empty
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }

    // Remove placeholder if it exists
    const placeholder = document.querySelector('.placeholder');
    if (placeholder) {
        placeholder.remove();
    }

    // Create a new list item
    const li = document.createElement('li');
    li.classList.add('todo-item'); // Add a class for styling

    // Create a span for the task text
    const taskText = document.createElement('span');
    taskText.textContent = todoText;
    li.appendChild(taskText);

    // Create a delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('delete-btn'); // Add a class for styling
    deleteButton.addEventListener('click', () => {
        todosList.removeChild(li);

        // If no tasks are left, show the placeholder again
        if (todosList.children.length === 0) {
            const newPlaceholder = document.createElement('li');
            newPlaceholder.textContent = 'No tasks yet. Add your first task!';
            newPlaceholder.classList.add('placeholder');
            todosList.appendChild(newPlaceholder);
        }
    });

    // Append the delete button to the list item
    li.appendChild(deleteButton);

    // Append the list item to the todos list
    todosList.appendChild(li);

    // Scroll to the bottom of the list to show the newly added task
    todosList.scrollTop = todosList.scrollHeight;

    // Clear the input field
    todoInput.value = '';
}

// Add event listener to the add button
addTodoButton.addEventListener('click', addTodo);

// Optional: Add functionality to add todo with Enter key
todoInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTodo();
    }
});