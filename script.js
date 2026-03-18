// Show today's date at top
document.getElementById("date").innerText = new Date().toDateString();

// Add task
async function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") return;

    await fetch("http://localhost:5000/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: task })
    });

    input.value = "";
    loadTasks();
}

// Load tasks
async function loadTasks() {
    let res = await fetch("http://localhost:5000/tasks");
    let tasks = await res.json();

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        let li = document.createElement("li");

        // Task text only
        let span = document.createElement("span");
        span.innerText = task.text;

        // Delete button
        let delBtn = document.createElement("button");
        delBtn.innerText = "❌";

        delBtn.onclick = async () => {
            await fetch(`http://localhost:5000/delete/${task._id}`, {
                method: "DELETE"
            });
            loadTasks();
        };

        li.appendChild(span);
        li.appendChild(delBtn);

        list.appendChild(li);
    });
}

// Load on start
loadTasks();