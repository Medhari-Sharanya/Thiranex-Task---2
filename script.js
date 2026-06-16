const API =
"http://localhost:5000/tasks";

window.onload = loadTasks;

function loadTasks(){

fetch(API)
.then(res => res.json())
.then(tasks => {

const list =
document.getElementById(
"taskList"
);

list.innerHTML = "";

tasks.forEach(task => {

list.innerHTML += `
<div class="task">

<span>${task.title}</span>

<button
onclick=
"deleteTask(${task.id})">

Delete

</button>

</div>
`;

});

})
.catch(err => {
console.log(err);
});

}

function addTask(){

const input =
document.getElementById(
"taskInput"
);

const title =
input.value;

if(title===""){
return;
}

fetch(API, {

method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify({
title
})

})
.then(() => {

input.value="";

loadTasks();

});

}

function deleteTask(id){

fetch(
`${API}/${id}`,
{
method:"DELETE"
}
)
.then(() => {
loadTasks();
});

}