const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const filterBtns =
document.querySelectorAll(".filter-btn");

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

let currentFilter = "all";

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text === "") return;

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";

    renderTasks();
});
function renderTasks(){

    taskList.innerHTML = "";

let filteredTasks = tasks;

if(currentFilter === "active"){

    filteredTasks =
    tasks.filter(
        task => !task.completed
    );
}

if(currentFilter === "completed"){

    filteredTasks =
    tasks.filter(
        task => task.completed
    );
}
    filteredTasks.forEach(task => { 

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${task.text}</span>

            <div>
                <button class="edit-btn"
                data-id="${task.id}">
                Edit
                </button>

                <button class="complete-btn"
                data-id="${task.id}">
                ✓
                </button>

                <button class="delete-btn"
                data-id="${task.id}">
                Delete
                </button>
            </div>
        `;

        if(task.completed){
            li.classList.add("completed");
        }

        taskList.appendChild(li);
    });
}
function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}
taskList.addEventListener("click", (e) => {

    if(e.target.classList.contains("delete-btn")){

        const id = Number(
            e.target.dataset.id
        );

        tasks = tasks.filter(
            task => task.id !== id
        );
        saveTasks();
        renderTasks();
    }
    if(e.target.classList.contains("complete-btn")){

    const id = Number(
        e.target.dataset.id
    );

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed = !task.completed;
        }

        return task;
    });
    saveTasks();
    renderTasks();
}
if(e.target.classList.contains("edit-btn")){

    const id = Number(
        e.target.dataset.id
    );

    const newText = prompt("Edit Task");

    if(newText){

        tasks = tasks.map(task => {

            if(task.id === id){
                task.text = newText;
            }

            return task;
        });

        saveTasks();
        renderTasks();
    }
}
});

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        currentFilter =
        btn.dataset.filter;

        filterBtns.forEach(btn => {
            btn.classList.remove("active");
        });

        btn.classList.add("active");

        renderTasks();

    });

});

renderTasks();