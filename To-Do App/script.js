// Select DOM Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const completedCountEl = document.getElementById('completedCount');
const pendingCountEl = document.getElementById('pendingCount');
// Function to update the task counters (Bonus Task 6)
function updateStats() {
    const totalTasks = document.querySelectorAll('.task-item').length;
    const completedTasks = document.querySelectorAll('.completed').length;
    completedCountEl.textContent = completedTasks;
    pendingCountEl.textContent = totalTasks - completedTasks;
}
// Function to add a new task
function addTask() {
    const taskValue = taskInput.value.trim();
    // Prevent empty tasks (Task 4)
    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }
    // Create Task Element
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `
        <input type="checkbox" class="complete-checkbox">
        <span class="task-text">${taskValue}</span>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    `;
    // Append to List
    taskList.appendChild(li);
    taskInput.value = ""; // Clear input
    updateStats();
    // --- Task 5: Edit & Delete Logic ---
    const deleteBtn = li.querySelector('.delete-btn');
    const editBtn = li.querySelector('.edit-btn');
    const checkbox = li.querySelector('.complete-checkbox');
    const taskSpan = li.querySelector('.task-text');
    // Delete functionality
    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateStats();
    });
    // Edit functionality
    editBtn.addEventListener('click', () => {
        const newText = prompt("Edit your task:", taskSpan.textContent);
        if (newText !== null && newText.trim() !== "") {
            taskSpan.textContent = newText.trim();
        }
    });
    // Task Completion Toggle (Task 6 Bonus)
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed');
        updateStats();
    });
}
// Event Listeners
addTaskBtn.addEventListener('click', addTask);
// Allow pressing "Enter" to add task
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});