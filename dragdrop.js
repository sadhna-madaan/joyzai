// dragdrop.js
import { updateTaskStatus } from './storage.js';
import { renderBoard } from './render.js';

export function setupDragDrop() {
  document.querySelectorAll(".dropzone").forEach(zone => {
    zone.addEventListener("dragover", e => e.preventDefault());
    zone.addEventListener("drop", e => {
      e.preventDefault();
      const id = e.dataTransfer.getData("text/plain");
      updateTaskStatus(id, zone.id);
      renderBoard();
    });
  });
}
