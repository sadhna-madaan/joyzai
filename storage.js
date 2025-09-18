export let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

export function createTask(title, priority) {
  return {
    id: crypto.randomUUID(), // Fix Bug 1
    title,
    priority,
    status: "todo"
  };
}

export function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id); //  Fix Bug #2
  saveTasks();
}

export function updateTaskStatus(id, newStatus) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.status = newStatus;
    saveTasks();
  }
}
