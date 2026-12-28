const form = document.querySelector("#taskForm");
const nameInput = document.querySelector("#taskName");
const areaInput = document.querySelector("#taskArea");
const list = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const count = document.querySelector("#count");

let tasks = JSON.parse(localStorage.getItem("studentTasks") || "[]");

function save() {
  localStorage.setItem("studentTasks", JSON.stringify(tasks));
  render();
}

function render() {
  list.innerHTML = "";
  tasks.forEach(task => {
    const item = document.createElement("li");
    if (task.done) item.classList.add("done");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", `Mark ${task.name} complete`);
    check.addEventListener("change", () => {
      task.done = check.checked;
      save();
    });

    const details = document.createElement("span");
    details.textContent = task.name;
    const area = document.createElement("small");
    area.textContent = task.area;
    details.appendChild(area);

    const remove = document.createElement("button");
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      save();
    });

    item.append(check, details, remove);
    list.appendChild(item);
  });

  emptyState.hidden = tasks.length > 0;
  count.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;
  tasks.push({ id: Date.now(), name, area: areaInput.value, done: false });
  nameInput.value = "";
  save();
});

render();
