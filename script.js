/*=====================================
        VARIABLES
======================================*/

const taskForm = document.getElementById("taskForm");
const taskContainer = document.getElementById("taskContainer");

const taskTitle = document.getElementById("taskTitle");
const taskDesc = document.getElementById("taskDesc");
const taskDate = document.getElementById("taskDate");
const priority = document.getElementById("priority");

/*=====================================
        LOCAL STORAGE
======================================*/

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/*=====================================
        SAVE TASKS
======================================*/

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

/*=====================================
        RENDER TASKS
======================================*/

function renderTasks(){

    taskContainer.innerHTML = "";

    tasks.forEach((task,index)=>{

        const card = document.createElement("div");

        card.className = "task-card";

        card.innerHTML = `

        <h3>${task.title}</h3>

        <p>${task.description}</p>

        <div class="task-info">

            <span>${task.date}</span>

            <span class="priority ${task.priority.toLowerCase()}">

                ${task.priority}

            </span>

        </div>

        <div class="task-actions">

            <button class="edit-btn"
            onclick="editTask(${index})">

            <i class="fa-solid fa-pen"></i>

            Edit

            </button>

            <button class="complete-btn"
            onclick="completeTask(${index})">

            <i class="fa-solid fa-check"></i>

            Complete

            </button>

            <button class="delete-btn"
            onclick="deleteTask(${index})">

            <i class="fa-solid fa-trash"></i>

            Delete

            </button>

        </div>

        `;

        taskContainer.appendChild(card);

    });

}

/*=====================================
        ADD TASK
======================================*/

taskForm.addEventListener("submit", function(e){

    e.preventDefault();

    const newTask={

        title:taskTitle.value,

        description:taskDesc.value,

        date:taskDate.value,

        priority:priority.value,

        completed:false

    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskForm.reset();

});

/*=====================================
        INITIAL LOAD
======================================*/

renderTasks();
/*=====================================
        DELETE TASK
======================================*/

function deleteTask(index){

    if(confirm("Are you sure you want to delete this task?")){

        tasks.splice(index,1);

        saveTasks();

        renderTasks();

        updateDashboard();

    }

}

/*=====================================
        COMPLETE TASK
======================================*/

function completeTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    renderTasks();

    updateDashboard();

}

/*=====================================
        EDIT TASK
======================================*/

function editTask(index){

    const task = tasks[index];

    taskTitle.value = task.title;

    taskDesc.value = task.description;

    taskDate.value = task.date;

    priority.value = task.priority;

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

    updateDashboard();

}

/*=====================================
        SEARCH TASK
======================================*/

const searchTask = document.getElementById("searchTask");

searchTask.addEventListener("keyup",function(){

    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll(".task-card");

    cards.forEach(card=>{

        const text = card.innerText.toLowerCase();

        if(text.includes(value)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});

/*=====================================
        SHOW COMPLETED STATUS
======================================*/

function renderTasks(){

    taskContainer.innerHTML="";

    tasks.forEach((task,index)=>{

        const card=document.createElement("div");

        card.className="task-card";

        if(task.completed){

            card.style.border="2px solid #22c55e";

            card.style.opacity=".9";

        }

        card.innerHTML=`

        <h3>${task.title}</h3>

        <p>${task.description}</p>

        <div class="task-info">

            <span>📅 ${task.date}</span>

            <span class="priority ${task.priority.toLowerCase()}">

            ${task.priority}

            </span>

        </div>

        <p>

        <strong>Status:</strong>

        ${task.completed ?

        "<span style='color:#22c55e;'>Completed ✅</span>"

        :

        "<span style='color:#ef4444;'>Pending ⏳</span>"}

        </p>

        <div class="task-actions">

        <button class="edit-btn"

        onclick="editTask(${index})">

        <i class="fa-solid fa-pen"></i>

        Edit

        </button>

        <button class="complete-btn"

        onclick="completeTask(${index})">

        <i class="fa-solid fa-check"></i>

        Complete

        </button>

        <button class="delete-btn"

        onclick="deleteTask(${index})">

        <i class="fa-solid fa-trash"></i>

        Delete

        </button>

        </div>

        `;

        taskContainer.appendChild(card);

    });

}
/*=====================================
        FILTER TASKS
======================================*/

const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        const cards = document.querySelectorAll(".task-card");

        cards.forEach((card, index) => {

            if (filter === "all") {

                card.style.display = "block";

            }

            else if (filter === "completed") {

                card.style.display = tasks[index].completed ? "block" : "none";

            }

            else if (filter === "pending") {

                card.style.display = tasks[index].completed ? "none" : "block";

            }

        });

    });

});

/*=====================================
        DASHBOARD COUNTERS
======================================*/

function updateDashboard(){

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    document.getElementById("totalTask").textContent = total;

    document.getElementById("completedTask").textContent = completed;

    document.getElementById("pendingTask").textContent = pending;

}

/*=====================================
        DARK MODE
======================================*/

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    }

    else{

        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});

/*=====================================
        AUTO UPDATE
======================================*/

const oldRenderTasks = renderTasks;

renderTasks = function(){

    oldRenderTasks();

    updateDashboard();

};

/*=====================================
        INITIALIZE
======================================*/

updateDashboard();

renderTasks();