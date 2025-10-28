

//Task2
//create todo list  
var inputTask= document.getElementById('task')
var addBtn= document.getElementById('addBtn')
var addedTask= document.getElementById('addedTask')
// document.querySelector


window.onload= function(){
    var taskValue= JSON.parse(localStorage.getItem('Tasks'))||[]
    taskValue.forEach(function(task){
        displayTasks(task)
    })
}

addBtn.addEventListener('click',function(e){
    e.preventDefault()
    var taskText= inputTask.value

    var tasks= JSON.parse(localStorage.getItem('Tasks'))||[]
    tasks.push(taskText)
    localStorage.setItem('Tasks', JSON.stringify(tasks))

    displayTasks(taskText)
    inputTask.value=''

})

function displayTasks(taskText){

    addedTask.innerHTML +=`
     <div style="border:1px solid gray; 
     border-radius:5px; 
     background-color:lightsteelblue; 
     width:750px; 
     margin:10px auto; 
     padding:6px 10px; 
     text-align:left; 
     display:block; 
    "> 
     <input type='radio' style="vertical-align: middle;margin-right: 8px;"/>
     <span style="display:inline; ">${taskText}</span>
      <span onclick="deleteTask(event)" style="color:red; 
      cursor:pointer; 
      float:right;
      right:5px">&#x58;</span> 
      </div>`;
}

function deleteTask(e){
    console.log(e.target);
    console.log(e.target.parentElement);
    e.target.parentElement.remove()

    var taskTxt= e.target.parentElement.querySelector('p').textContent;
    var tasks= JSON.parse(localStorage.getItem('Tasks'))||[]

    var updatedDel= tasks.filter(function(task){
        return task !== taskTxt;
    })
    console.log(updatedDel);
    
    localStorage.setItem("Tasks", JSON.stringify(updatedDel));

    
}