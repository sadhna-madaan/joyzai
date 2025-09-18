 Kanban Task Board Refactor

Module Structure
`render.js`: Isolates DOM updates for clarity and performance.
`storage.js`: Centralizes task data logic, ensuring consistent state management. `dragdrop.js`: Encapsulates drag-and-drop behavior for modularity.
`main.js`: 

Efficient DOM Updates
Only the affected column is re-rendered after task changes. Tasks are sorted by priority before rendering, and DOM elements are reused where possible.

Next Feature Idea
Due Dates & Overdue Highlighting
Add a date picker to each task. Tasks past their due date would be highlighted in red. Implementation involves extending the task object with a `dueDate` field and checking it during rendering.