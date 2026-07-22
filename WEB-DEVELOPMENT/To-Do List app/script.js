// Select elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    // Check if the input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    //  Create a new <li> element
    const li = document.createElement('li');
    li.textContent = taskText;

    //  Create a delete button for this specific task
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.className = 'delete-btn';

    //  Make the delete button remove the task when clicked
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    //  Attach the delete button to the <li>, then the <li> to the <ul>
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    //  Clear the input field for the next task
    taskInput.value = "";
}

// Add task when clicking the button
addBtn.addEventListener('click', addTask);

// Add task when pressing the "Enter" key inside the input box
taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});