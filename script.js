let projects =
JSON.parse(localStorage.getItem("projects")) || [];

function saveData(){
localStorage.setItem(
"projects",
JSON.stringify(projects)
);

renderProjects();
}

function addProject(){

const input =
document.getElementById("projectInput");

if(input.value.trim()==="") return;

projects.push({
name:input.value,
tasks:[]
});

input.value="";

saveData();
}

function addTask(projectIndex){

const taskName =
document.getElementById(
`taskName-${projectIndex}`
).value;

const assignedTo =
document.getElementById(
`assigned-${projectIndex}`
).value;

if(taskName==="") return;

projects[projectIndex].tasks.push({
name:taskName,
assignedTo,
status:"Todo",
comments:[]
});

saveData();
}

function addComment(projectIndex,taskIndex){

const commentInput =
document.getElementById(
`comment-${projectIndex}-${taskIndex}`
);

if(commentInput.value==="") return;

projects[projectIndex]
.tasks[taskIndex]
.comments
.push(commentInput.value);

saveData();
}

function updateStatus(
projectIndex,
taskIndex,
value
){

projects[projectIndex]
.tasks[taskIndex]
.status=value;

saveData();
}

function renderProjects(){

const container =
document.getElementById(
"projectsContainer"
);

container.innerHTML="";

projects.forEach((project,pIndex)=>{

let tasksHTML="";

project.tasks.forEach((task,tIndex)=>{

tasksHTML+=`

<div class="task-card">

<div class="task-header">

<h4>${task.name}</h4>

<span>
👤 ${task.assignedTo}
</span>

</div>

<select onchange="
updateStatus(
${pIndex},
${tIndex},
this.value
)">

<option ${
task.status==="Todo"?
"selected":""
}>
Todo
</option>

<option ${
task.status==="In Progress"?
"selected":""
}>
In Progress
</option>

<option ${
task.status==="Done"?
"selected":""
}>
Done
</option>

</select>

<div>

${task.comments
.map(c=>
`<div class="comment">${c}</div>`
)
.join("")}

</div>

<input
id="comment-${pIndex}-${tIndex}"
placeholder="Write comment"
/>

<button onclick="
addComment(
${pIndex},
${tIndex}
)">
Comment
</button>

</div>

`;
});

container.innerHTML += `

<div class="project-card">

<h2>
📁 ${project.name}
</h2>

<div class="task-inputs">

<input
id="taskName-${pIndex}"
placeholder="Task Name"
/>

<input
id="assigned-${pIndex}"
placeholder="Assign To"
/>

<button onclick="
addTask(${pIndex})
">
Add Task
</button>

</div>

${tasksHTML}

</div>

`;
});
}

renderProjects();