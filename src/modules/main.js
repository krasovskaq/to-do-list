import { createElement } from "./helper.js";

export class TaskListViewer {
  constructor() {
    this.container = document.querySelector(`.main`);
  }

  render(taskArray, sectionName) {
    this.container.innerHTML = "";
    if (taskArray.length === 0) {
      console.log("There is no any tasks here");
    }

    const sectionContainer = createElement(
      "section",
      `section ${sectionName} `,
    );
    const sectionTitle = createElement(
      "h1",
      `${sectionName}__title`,
      sectionName.slice(0, 1).toUpperCase() + sectionName.slice(1),
    );
    const sectionList = createElement("ul", `${sectionName}__list task-list`);
    this.container.append(sectionContainer);
    sectionContainer.append(sectionTitle, sectionList);
    this.createTaskCard(taskArray, sectionList);
  }

  createTaskCard(taskArray, taskList) {
    taskArray.forEach((task) => {
      const item = createElement("li", `task-list__item`);
      const label = createElement("label", "task-list__label");
      const checkbox = createElement("input", `task-list__box`);
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", (e) => this.completeTask(e, task));

      const title = createElement("p", `task-list__task`, task.title);
      label.append(checkbox, title);
      item.append(label);
      taskList.append(item);
    });
  }
  completeTask(e, task) {
    task.completed = e.target.checked;
    console.log(`${task.id} is completed`);
  }
}

export class TaskCreator {
  constructor(type = "task", title, group, date, priority, length) {
    console.log(length);
    this.id = "id-" + Math.round(Math.random() * (1000 - 1 + 1) + 1);
    this.type = type;
    this.title = title;
    this.group = group;
    this.date = date;
    this.priority = priority;
    this.completed = false;
    this.projectID = null;
    this.sectionID = null;
    this.order = Date.now();
  }
}
export class TaskManager {
  constructor() {
    this.tasks = [];
  }

  addTask(title, group, date, priority) {
    const newTask = new TaskCreator(
      "task",
      title,
      group,
      date,
      priority,
      this.tasks.length,
    );
    this.tasks.push(newTask);
    this.saveToLocalStorage();
    this.getTaskManager();
  }

  removeTask(id) {
    this.tasks = this.tasks.filter((el) => el.id !== id);
    this.saveToLocalStorage();
    console.log(`Task ${id} is removed`);
    this.getTaskManager();
  }

  getTaskManager() {
    this.tasks.forEach((task) => {
      console.log(task);
    });
  }
  saveToLocalStorage() {
    localStorage.setItem("to-do", JSON.stringify(this.tasks));
  }
}
