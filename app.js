/* TaskFlow — vanilla JavaScript application */
"use strict";

const STORAGE_KEY = "taskflow-data-v1";
const THEME_KEY = "taskflow-theme-v1";
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const todayISO = () => new Date().toISOString().slice(0, 10);
const addDays = (days) => { const date = new Date(); date.setDate(date.getDate() + days); return date.toISOString().slice(0, 10); };

const starterData = {
  projects: [
    { id: "p1", name: "Website redesign", description: "Refresh the company website experience and improve usability.", color: "purple", createdAt: todayISO() },
    { id: "p2", name: "Mobile app launch", description: "Prepare the first release of the customer mobile application.", color: "blue", createdAt: todayISO() },
    { id: "p3", name: "Marketing campaign", description: "Plan and publish the upcoming product awareness campaign.", color: "green", createdAt: todayISO() }
  ],
  tasks: [
    { id: "t1", title: "Create homepage wireframes", description: "Prepare the first desktop and mobile wireframe drafts.", projectId: "p1", priority: "High", due: addDays(1), status: "progress", createdAt: todayISO() },
    { id: "t2", title: "Review brand guidelines", description: "Check colors, typography and logo usage.", projectId: "p1", priority: "Medium", due: addDays(3), status: "todo", createdAt: todayISO() },
    { id: "t3", title: "Set up app navigation", description: "Map the main screens and navigation flow.", projectId: "p2", priority: "High", due: addDays(2), status: "progress", createdAt: todayISO() },
    { id: "t4", title: "Draft launch announcement", description: "Write the first version of the launch message.", projectId: "p3", priority: "Low", due: addDays(5), status: "todo", createdAt: todayISO() },
    { id: "t5", title: "Collect user feedback", description: "Summarize feedback from the initial review.", projectId: "p2", priority: "Medium", due: addDays(-1), status: "done", createdAt: todayISO() },
    { id: "t6", title: "Prepare color palette", description: "Finalize accessible colors for the refreshed website.", projectId: "p1", priority: "Low", due: addDays(4), status: "done", createdAt: todayISO() }
  ]
};

let state = loadState();
let toastTimer;

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.projects) && Array.isArray(parsed.tasks)) return parsed;
    }
  } catch (error) { console.warn("TaskFlow data could not be loaded:", error); }
  return structuredClone(starterData);
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { showToast("Browser storage is unavailable. Changes may not persist."); }
}
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function projectFor(id) { return state.projects.find((project) => project.id === id); }
function statusLabel(status) { return ({ todo: "To do", progress: "In progress", done: "Completed" })[status] || "To do"; }
function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value + "T00:00:00"));
}
function isOverdue(task) { return task.status !== "done" && task.due && task.due < todayISO(); }
function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function openModal(id) { $("#" + id).classList.remove("hidden"); document.body.style.overflow = "hidden"; }
function closeModal(id) { $("#" + id).classList.add("hidden"); if ($$(".modal-backdrop:not(.hidden)").length === 0) document.body.style.overflow = ""; }
function taskMarkup(task, withActions = true) {
  const project = projectFor(task.projectId);
  const title = escapeHTML(task.title);
  return `<tr>
    <td><div class="task-name"><button class="task-check ${task.status === "done" ? "checked" : ""}" data-action="toggle" data-id="${task.id}" aria-label="Toggle completion">${task.status === "done" ? "✓" : ""}</button><span>${title}</span></div></td>
    <td>${escapeHTML(project?.name || "Unassigned")}</td>
    <td><span class="priority ${task.priority}">${task.priority}</span></td>
    <td>${formatDate(task.due)} ${isOverdue(task) ? '<span class="overdue-mark">!</span>' : ""}</td>
    <td><span class="status ${task.status}">${statusLabel(task.status)}</span></td>
    ${withActions ? `<td><div class="row-actions"><button class="small-action" data-action="edit-task" data-id="${task.id}">Edit</button><button class="small-action" data-action="delete-task" data-id="${task.id}">Delete</button></div></td>` : "<td></td>"}
  </tr>`;
}
function renderStats() {
  const tasks = state.tasks;
  $("#totalTasks").textContent = tasks.length;
  $("#progressTasks").textContent = tasks.filter(t => t.status === "progress").length;
  $("#completedTasks").textContent = tasks.filter(t => t.status === "done").length;
  $("#overdueTasks").textContent = tasks.filter(isOverdue).length;
  $("#projectNavCount").textContent = state.projects.length;
  const counts = ["todo", "progress", "done"].map(status => tasks.filter(t => t.status === status).length);
  const max = Math.max(1, ...counts);
  $("#barChart").innerHTML = counts.map((count, i) => `<div class="bar-group"><div class="bar ${["todo","progress","done"][i]}" style="height:${Math.max(3, count / max * 100)}%" title="${count} tasks"></div></div>`).join("");
}
function renderProjectPreview() {
  const target = $("#projectPreview");
  if (!state.projects.length) { target.innerHTML = '<div class="empty-state">No projects yet. Create your first project.</div>'; return; }
  target.innerHTML = state.projects.slice(0, 4).map(project => {
    const tasks = state.tasks.filter(t => t.projectId === project.id);
    const completed = tasks.filter(t => t.status === "done").length;
    const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
    return `<div class="preview-project"><div class="project-symbol color-${project.color}">✦</div><div class="preview-info"><strong>${escapeHTML(project.name)}</strong><small>${completed} of ${tasks.length} tasks completed</small><div class="mini-progress"><span style="width:${percent}%"></span></div></div><span class="preview-percent">${percent}%</span></div>`;
  }).join("");
}
function renderTaskTables() {
  const recent = [...state.tasks].sort((a,b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  $("#recentTaskRows").innerHTML = recent.length ? recent.map(t => taskMarkup(t, false)).join("") : '<tr><td colspan="6"><div class="empty-state">No tasks yet. Create a task to get started.</div></td></tr>';
  const query = ($("#taskSearch")?.value || "").trim().toLowerCase();
  const status = $("#statusFilter")?.value || "all";
  const priority = $("#priorityFilter")?.value || "all";
  const filtered = state.tasks.filter(task => {
    const projectName = projectFor(task.projectId)?.name || "";
    return (task.title.toLowerCase().includes(query) || projectName.toLowerCase().includes(query)) &&
      (status === "all" || task.status === status) && (priority === "all" || task.priority === priority);
  }).sort((a,b) => a.due.localeCompare(b.due));
  $("#allTaskRows").innerHTML = filtered.length ? filtered.map(t => taskMarkup(t, true)).join("") : '<tr><td colspan="6"><div class="empty-state">No tasks match your filters.</div></td></tr>';
  $("#taskResultCount").textContent = `${filtered.length} task${filtered.length === 1 ? "" : "s"}`;
}
function renderProjects() {
  const query = ($("#projectSearch")?.value || "").trim().toLowerCase();
  const projects = state.projects.filter(p => (p.name + " " + p.description).toLowerCase().includes(query));
  $("#projectResultCount").textContent = `${projects.length} project${projects.length === 1 ? "" : "s"}`;
  $("#projectsGrid").innerHTML = projects.length ? projects.map(project => {
    const tasks = state.tasks.filter(t => t.projectId === project.id);
    const done = tasks.filter(t => t.status === "done").length;
    const percent = tasks.length ? Math.round(done / tasks.length * 100) : 0;
    return `<article class="project-card"><div class="project-card-top"><div class="project-symbol color-${project.color}">✦</div><span class="status ${percent === 100 && tasks.length ? "done" : "progress"}">${percent}% complete</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description || "No description added.")}</p><div class="project-card-meta"><span>${tasks.length} tasks</span><span>${done} completed</span></div><div class="mini-progress"><span style="width:${percent}%"></span></div><div class="project-card-actions"><button class="small-action" data-action="project-tasks" data-id="${project.id}">View tasks</button><button class="small-action" data-action="delete-project" data-id="${project.id}">Delete</button></div></article>`;
  }).join("") : '<div class="empty-state">No projects found. Try another search or create a project.</div>';
}
function renderProjectOptions(selected = "") {
  $("#taskProject").innerHTML = state.projects.map(p => `<option value="${p.id}" ${p.id === selected ? "selected" : ""}>${escapeHTML(p.name)}</option>`).join("");
}
function renderAll() {
  renderStats(); renderProjectPreview(); renderTaskTables(); renderProjects();
  $("#year").textContent = new Date().getFullYear();
}
function switchView(view) {
  ["overview", "projects", "tasks"].forEach(name => $("#" + name + "View").classList.toggle("hidden", name !== view));
  $$(".nav-link[data-view]").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  $("#breadcrumbTitle").textContent = view === "overview" ? "Overview" : view === "projects" ? "Projects" : "My tasks";
  $("#sidebar").classList.remove("open");
}
function openTaskForm(task = null) {
  if (!state.projects.length) { showToast("Create a project before adding tasks."); openProjectForm(); return; }
  $("#taskForm").reset(); $("#taskId").value = task?.id || "";
  $("#taskModalTitle").textContent = task ? "Edit task" : "Create a task";
  $("#taskTitle").value = task?.title || ""; $("#taskDescription").value = task?.description || "";
  renderProjectOptions(task?.projectId || state.projects[0].id);
  $("#taskDue").value = task?.due || addDays(2); $("#taskPriority").value = task?.priority || "Medium";
  $("#taskStatus").value = task?.status || "todo"; $("#taskError").textContent = "";
  openModal("taskModal"); $("#taskTitle").focus();
}
function openProjectForm() {
  $("#projectForm").reset(); $("#projectError").textContent = "";
  openModal("projectModal"); $("#projectName").focus();
}
function handleTaskSubmit(event) {
  event.preventDefault();
  const id = $("#taskId").value;
  const title = $("#taskTitle").value.trim();
  if (!title) { $("#taskError").textContent = "Please enter a task name."; return; }
  const existing = state.tasks.find(t => t.id === id);
  const task = { id: id || "t" + Date.now(), title, description: $("#taskDescription").value.trim(), projectId: $("#taskProject").value, due: $("#taskDue").value, priority: $("#taskPriority").value, status: $("#taskStatus").value, createdAt: existing?.createdAt || todayISO() };
  if (existing) state.tasks = state.tasks.map(t => t.id === id ? task : t);
  else state.tasks.unshift(task);
  saveState(); renderAll(); closeModal("taskModal"); showToast(existing ? "Task updated successfully." : "Task created successfully.");
}
function handleProjectSubmit(event) {
  event.preventDefault();
  const name = $("#projectName").value.trim();
  if (!name) { $("#projectError").textContent = "Please enter a project name."; return; }
  if (state.projects.some(p => p.name.toLowerCase() === name.toLowerCase())) { $("#projectError").textContent = "A project with this name already exists."; return; }
  state.projects.push({ id: "p" + Date.now(), name, description: $("#projectDescription").value.trim(), color: $("#projectColor").value, createdAt: todayISO() });
  saveState(); renderAll(); closeModal("projectModal"); showToast("Project created successfully.");
}
function handleTableAction(event) {
  const button = event.target.closest("[data-action]"); if (!button) return;
  const { action, id } = button.dataset;
  const task = state.tasks.find(t => t.id === id);
  if (action === "toggle" && task) { task.status = task.status === "done" ? "todo" : "done"; saveState(); renderAll(); }
  if (action === "edit-task" && task) openTaskForm(task);
  if (action === "delete-task" && task && confirm(`Delete "${task.title}"?`)) { state.tasks = state.tasks.filter(t => t.id !== id); saveState(); renderAll(); showToast("Task deleted."); }
  if (action === "delete-project") {
    const project = projectFor(id); const linked = state.tasks.filter(t => t.projectId === id).length;
    if (project && confirm(`Delete "${project.name}" and its ${linked} linked task(s)?`)) { state.projects = state.projects.filter(p => p.id !== id); state.tasks = state.tasks.filter(t => t.projectId !== id); saveState(); renderAll(); showToast("Project and linked tasks deleted."); }
  }
  if (action === "project-tasks") { switchView("tasks"); $("#taskSearch").value = projectFor(id)?.name || ""; renderTaskTables(); }
}
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
}
function init() {
  $("#todayLabel").textContent = new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short" }).format(new Date());
  $("#welcomeDate").textContent = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase();
  if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
  renderAll();
  $$(".nav-link[data-view]").forEach(button => button.addEventListener("click", () => switchView(button.dataset.view)));
  $$("[data-go]").forEach(button => button.addEventListener("click", () => switchView(button.dataset.go)));
  $("#newTaskTop").addEventListener("click", () => openTaskForm());
  $("#newTaskButton").addEventListener("click", () => openTaskForm());
  $("#newProjectButton").addEventListener("click", openProjectForm);
  $("#taskForm").addEventListener("submit", handleTaskSubmit);
  $("#projectForm").addEventListener("submit", handleProjectSubmit);
  $("#recentTaskRows").addEventListener("click", handleTableAction);
  $("#allTaskRows").addEventListener("click", handleTableAction);
  $("#projectsGrid").addEventListener("click", handleTableAction);
  ["taskSearch", "statusFilter", "priorityFilter"].forEach(id => $("#" + id).addEventListener("input", renderTaskTables));
  $("#projectSearch").addEventListener("input", renderProjects);
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#headerTheme").addEventListener("click", toggleTheme);
  $("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#helpButton").addEventListener("click", () => showToast("Create a project, add tasks, then update their status as you work."));
  $$("[data-close]").forEach(button => button.addEventListener("click", () => closeModal(button.dataset.close)));
  $$(".modal-backdrop").forEach(backdrop => backdrop.addEventListener("click", event => { if (event.target === backdrop) closeModal(backdrop.id); }));
  document.addEventListener("keydown", event => { if (event.key === "Escape") $$(".modal-backdrop:not(.hidden)").forEach(modal => closeModal(modal.id)); });
}
document.addEventListener("DOMContentLoaded", init);