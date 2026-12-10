# TaskFlow — Smart Project & Task Management Dashboard

TaskFlow is a responsive, browser-based project management dashboard built with **HTML5, CSS3 and Vanilla JavaScript**. It helps users organize projects, create tasks, prioritize work and monitor progress from a clean workspace.

## Live demo

Run the project locally by opening `index.html` in a modern browser. No build step, framework, backend, API key or package installation is required.

## Features

- **Dashboard overview:** task totals, in-progress, completed and overdue counts.
- **Project management:** create and delete projects, view task totals and completion progress.
- **Task CRUD:** create, read, update and delete tasks with descriptions, due dates, priority and status.
- **Task workflow:** move tasks between To do, In progress and Completed.
- **Search and filters:** search tasks/projects and filter tasks by status and priority.
- **Data persistence:** saves workspace data in browser LocalStorage.
- **Responsive interface:** desktop, tablet and mobile layouts.
- **Dark mode:** theme preference is saved in LocalStorage.
- **Input handling:** required fields, duplicate project validation and safe HTML escaping.
- **Accessible interactions:** semantic landmarks, form labels, dialog roles and status announcements.

## Tech stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic page structure, forms, tables and accessible controls |
| CSS3 | Responsive layout, grid/flexbox, custom properties, transitions and dark theme |
| JavaScript (ES6+) | DOM manipulation, event handling, CRUD logic, filtering and rendering |
| Web Storage API | Persistent local workspace data |

## Project structure

```text
TaskFlow-Project-Management/
├── index.html       # Application structure
├── styles.css       # Responsive design and themes
├── app.js           # Application state and interactions
├── README.md        # Project documentation
├── LICENSE
└── .gitignore
```

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Vidyadharan1622/TaskFlow-Project-Management.git
   ```
2. Open the folder.
3. Open `index.html` in Chrome, Edge or Firefox.

For a local development server, open the folder in VS Code and use the **Live Server** extension, or run:
```bash
python -m http.server 5500
``
Then visit `http://localhost:5500`.

## How to use

1. Open the Overview page to see workspace statistics.
2. Create a project from the Projects page.
3. Select **New task**, fill in the task details and save.
4. Use the checkbox beside a task to mark it completed or reopen it.
5. Edit or delete tasks from the My tasks page.
6. Search and filter tasks to focus on a particular workload.
7. Switch to dark mode using the theme control.

## Data and privacy

This is a frontend demonstration. Data is stored locally in the current browser using LocalStorage. It is not synchronized between devices or users and is not sent to a server. Clearing browser site data can remove the saved workspace. Use sample information only.

## Validation checklist

- [ ] Dashboard loads with starter sample data.
- [ ] Create a project and confirm it appears in the project list.
- [ ] Create, edit, complete and delete a task.
- [ ] Search tasks by title and project.
- [ ] Filter by status and priority.
- [ ] Refresh the page and confirm data remains.
- [ ] Switch themes and refresh to confirm theme preference remains.
- [ ] Test at desktop, tablet and mobile widths.

## Future improvements

- User authentication and role-based access.
- REST API and database integration.
- Team collaboration, comments and notifications.
- Drag-and-drop Kanban board.
- Unit and end-to-end tests.
- Cloud deployment and CI workflow.

## Resume description

**TaskFlow — Smart Project & Task Management Dashboard | HTML5, CSS3, JavaScript**

- Developed a responsive project and task management dashboard using semantic HTML5, modern CSS3 and Vanilla JavaScript.
- Implemented project/task CRUD operations, priority and status workflows, live search, filters and progress analytics.
- Used the DOM and LocalStorage API to render dynamic views and persist user data across browser sessions.
- Designed mobile-friendly layouts and a persistent light/dark theme without external frontend frameworks.

## Interview topics to prepare

Be ready to explain DOM selection and updates, event delegation, JavaScript array methods, object/array state management, LocalStorage, form validation, responsive CSS, CSS Grid/Flexbox, semantic HTML and the limitations of client-side-only storage.

## License

Released under the MIT License. See [LICENSE](LICENSE).