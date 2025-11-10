addEventListener('DOMContentLoaded',()=>{
const formDetail = document.getElementById('form')
const inValue = document.getElementById('in-value')
const inTest = document.getElementById('in-test')
    const fs = require("fs");
    const filePath = "./tasks.json";
inTest.innerHTML = `<h2>hello</h2>`
    
const loadTask = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    } catch (error) {
        return [];
    }
};

const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks);
    fs.writeFileSync(filePath, dataJSON);
};

const addTask = (task) => {
    const tasks = loadTask(); // <-- FIX 2: Call the function
    tasks.push({ task: task }); // Pass the 'task' variable
    saveTasks(tasks);
    console.log("Task added:", task);
};

const listTasks = ()=>{
    const tasks = loadTask()
    tasks.forEach((task,index)=>console.log(`${index+1} - ${task.task}`))
}
// --- Main Logic ---

const command = process.argv[2];
const argument = process.argv[3]; // <-- FIX 1
if (command === 'add') {
    addTask(argument);
} 
else if (command === 'list') { 
    listTasks()
    // console.log("Listing tasks... (function not yet written)");
} else if (command === 'remove') {
    // remoeTask(parseInt(argument)) // This function is not defined yet
    console.log("Removing task... (function not yet written)");
} else {
    console.log("Command not found!");
}
})