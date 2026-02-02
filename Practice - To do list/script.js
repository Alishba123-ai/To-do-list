const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const dateDisplay = document.getElementById('date-display');

// Set the date
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
dateDisplay.innerText = new Date().toLocaleDateString(undefined, options);

// Function to add task
function addTask() {
    const taskValue = input.value.trim();
    
    if (taskValue === "") {
        input.style.borderColor = "#f87171";
        setTimeout(() => input.style.borderColor = "rgba(255, 255, 255, 0.2)", 1000);
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        <span class="task-text">${taskValue}</span>
        <i class="fas fa-trash delete-btn"></i>
    `;

    // Toggle completed
    li.querySelector('.task-text').addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    // Delete task
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.style.transform = "translateX(20px)";
        li.style.opacity = "0";
        setTimeout(() => li.remove(), 300);
    });

    todoList.appendChild(li);
    input.value = "";
}

// Event Listeners
addBtn.addEventListener('click', addTask);

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});