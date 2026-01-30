const taskList = document.getElementById("taskList");
const progressCircle = document.getElementById("progressCircle");
const progressText = document.getElementById("progressText");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* Date + Time */
function updateTime() {
  const now = new Date();
  document.getElementById("dateTime").innerText =
    now.toDateString() + " • " + now.toLocaleTimeString();
}
setInterval(updateTime, 1000);
updateTime();

/* Add Task */
function addTask() {
  const text = taskInput.value;
  const time = timeInput.value;
  const priority = priority.value;

  if (!text || !time) return;

  tasks.push({ text, time, priority, done: false });
  save();
}

/* Toggle */
function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  save();
}

/* Delete */
function deleteTask(i) {
  tasks.splice(i, 1);
  save();
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

/* Render */
function render() {
  taskList.innerHTML = "";
  let done = 0;

  tasks.forEach((t, i) => {
    if (t.done) done++;

    const li = document.createElement("li");
    if (t.done) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-info">
        <strong>${t.text}</strong><br>
        <span>${t.time} • ${t.priority}</span>
      </div>
      <div class="actions">
        <button onclick="toggleTask(${i})">✔</button>
        <button onclick="deleteTask(${i})">✖</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  progressText.innerText = percent + "%";
  progressCircle.style.strokeDashoffset = 214 - (214 * percent) / 100;
}

render();
