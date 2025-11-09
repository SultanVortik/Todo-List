const buttonAdd = document.getElementById('buttonAdd');
const tasksBlock = document.getElementById('tasks-block');
const tasksBlockArray = tasksBlock.getElementsByClassName('task');
const deleteButton = document.getElementsByClassName('delete-task');
const searchTasks = document.getElementById('search-task');



function renderTasks() {
   const tasks = localStorage.getItem('tasksArray')
   const tasksParse = JSON.parse(tasks)
   tasksParse.map((task) => {
    tasksBlock.innerHTML += `
        <div class="task" title=${task.title}>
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
searchTasks.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        let tasks = JSON.parse(localStorage.getItem('tasksArray')) || [];

        tasks.forEach((task) => {
            if (task.title === searchTasks.value) {
                tasksBlock.innerHTML = `
                    <div class="task" title=${task.title}>
                        <span class="task-text" >${task.title}</span>
                        <button class="delete-task" id="deleteButton">Delete</button>
                    </div>
                `
                console.log('Успех')
            } else {
                tasksBlock.innerHTML = `
                    <div class="task">
                        <span class="task-text" >Задача не найдена</span>
                    </div>
                `
                console.log('Ошибка')
            }
        })
    }
})




