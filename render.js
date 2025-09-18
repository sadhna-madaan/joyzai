// render.js
import { tasks, deleteTask, saveTasks } from './storage.js';

const priorityOrder = { High: 1, Medium: 2, Low: 3 };

export function renderBoard() {
  document.querySelectorAll(".dropzone").forEach(zone => zone.innerHTML = "");

  ["todo", "inprogress", "done"].forEach(status => {
    const zone = document.getElementById(status);
    const filtered = tasks
      .filter(t => t.status === status)
      .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    filtered.forEach(task => {
      const div = document.createElement("div");
      div.className = "task";
      div.textContent = `${task.title} (${task.priority})`;
      div.draggable = true;
      div.dataset.id = task.id;

      const btn = document.createElement("button");
      btn.textContent = "x";
      btn.onclick = () => {
        deleteTask(task.id);
        renderBoard();
      };
      div.appendChild(btn);

      div.addEventListener("dragstart", e => {
        div.classList.add("dragging");
        e.dataTransfer.setData("text/plain", task.id);
      });
      div.addEventListener("dragend", () => div.classList.remove("dragging"));

      zone.appendChild(div);
    });
  });
}
