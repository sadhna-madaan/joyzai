import { tasks, createTask, saveTasks } from './storage.js';
import { renderBoard } from './render.js';
import { setupDragDrop } from './dragdrop.js';

const form = document.getElementById("taskForm");
const input = document.getElementById("taskTitle");
const priority = document.getElementById("taskPriority");

form.onsubmit = e => {
  e.preventDefault();
  const newTask = createTask(input.value, priority.value); 
  tasks.push(newTask);
  input.value = "";
  priority.value = "Medium"; 
  saveTasks();
  renderBoard();
};

setupDragDrop();
renderBoard();
