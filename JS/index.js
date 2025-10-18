const buttonAdd = document.getElementById('buttonAdd');
const tasksBlock = document.getElementById('tasks-block');
const tasksBlockArray = tasksBlock.getElementsByClassName('task');
const deleteButton = document.getElementsByClassName('delete-task');


//let totalTasks = [
//    {title: 'Task 1'},
//    {title: 'Task 2'}
//];

localStorage.setItem('totalTasks', [
    {title: 'Task 1'},
    {title: 'Task 2'}
])

let totalTasks = []
totalTasks = JSON.parse(localStorage.getItem('totalTasks'))

console.log(totalTasks)

function addTask() {
    const textForTask = window.prompt("Write text");
    totalTasks.push({title: textForTask})
    const taskIndex = totalTasks[totalTasks.length-1];
    tasksBlock.innerHTML += `
        <div class="task" title=${taskIndex.title}>
            <input type="checkbox" class="task-checkbox" />
            <span class="task-text" >${taskIndex.title}</span>
            <button class="delete-task" id="deleteButton">Delete</button>
        </div>
         `;
}

function deleteTask(parentTitle){
    totalTasks.map((task, index) => {
        if (task.title === parentTitle) {
            delete totalTasks[index]
            console.log('succsess')
        } else {
            console.log(parentTitle)
            console.log(Error.name)
        }

    })
}

buttonAdd.addEventListener('click', addTask);
//deleteButton.addEventListener('click', deleteTask);
for (var i = 0 ; i < deleteButton.length; i++) {
   deleteButton[i].addEventListener('click', (e) => {deleteTask(e.target.parentElement.getAttribute('title'))}) ; 
}



