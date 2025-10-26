const buttonAdd = document.getElementById('buttonAdd');
const tasksBlock = document.getElementById('tasks-block');
const tasksBlockArray = tasksBlock.getElementsByClassName('task');
const deleteButton = document.getElementsByClassName('delete-task');


function renderTasks() {
   const tasks = localStorage.getItem('tasksArray')
   const tasksParse = JSON.parse(tasks)
   tasksParse.map((task) => {
    tasksBlock.innerHTML += `
        <div class="task" title=${task.title}>
            <input type="checkbox" class="task-checkbox" />
            <span class="task-text" >${task.title}</span>
            <button class="delete-task" id="deleteButton">Delete</button>
        </div>
    `
   })

}

function addTask() {
    const titleForTask = window.prompt("New Task");
    let tasks = JSON.parse(localStorage.getItem('tasksArray')) || [];
    tasks.push({title: titleForTask, isDone: false});
    localStorage.setItem('tasksArray', JSON.stringify(tasks));
    window.location.reload()
    renderTasks();
    addDeleteHandler()
}

function deleteTask(event) {
    let tasks = JSON.parse(localStorage.getItem('tasksArray')) || [];
    let parentElm = event.target.parentElement;
    //console.log(parentElm.getAttribute('title'))

    tasks.forEach((task, index) => {
        if (task.title === parentElm.getAttribute('title')) {
            tasks.splice(index, 1)
        }
    })
    localStorage.setItem('tasksArray', JSON.stringify(tasks))
    window.location.reload()
    renderTasks();
}


function addDeleteHandler() {
    for (let i = 0; i < deleteButton.length; i++) {
        deleteButton[i].addEventListener('click', deleteTask)
    }
}

buttonAdd.addEventListener('click', addTask)
renderTasks()
addDeleteHandler()



