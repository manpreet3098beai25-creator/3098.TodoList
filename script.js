const inputBox = document.getElementById("input");
const addTask = document.getElementById("button");
const list = document.getElementById("list");

let todos = [];

addTask.addEventListener("click", () => {
    const task = inputBox.value.trim();

    if (task == "") {
        alert("Please enter some task!!");
        return;
    }

    todos.push(task);
    renderTodo();
    inputBox.value = "";
});

function renderTodo() {
    list.innerHTML = "";

    todos.forEach((item, index) => {
        const li = createTodo(item, index);
        list.appendChild(li);
    });
}

function createTodo(item, index) {
    const li = document.createElement("li");
    li.innerText = item + " ";

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.addEventListener("click", () => {
        editList(index);
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", () => {
        deleteList(index);
    });

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    return li;
}

function deleteList(index) {
    todos.splice(index, 1);
    renderTodo();
}

function editList(index) {
    let task = prompt("Edit Task", todos[index]);

    if (task) {
        todos[index] = task;
        renderTodo();
    }
}