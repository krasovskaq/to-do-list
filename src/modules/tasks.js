import { createElement } from "./helper.js";
import { format } from "date-fns";
export class TaskListViewer {
  constructor() {
    this.container = document.querySelector(`.main`);
    this.listOfTask = [];
    this.section = "";
  }

  render(taskArray, sectionName) {
    this.container.innerHTML = "";
    this.listOfTask = taskArray;
    this.section = sectionName;
    if (this.listOfTask.length === 0) {
      console.log("There is no any tasks here");
    }

    const sectionContainer = createElement(
      "section",
      `section ${this.section} `,
    );
    const sectionTitle = createElement(
      "h1",
      `${this.section}__title title`,
      this.section.slice(0, 1).toUpperCase() + this.section.slice(1),
    );
    const sectionList = createElement("ul", `${this.section}__list task-list`);
    this.container.append(sectionContainer);
    sectionContainer.append(sectionTitle, sectionList);
    this.createTaskCard(sectionList);
  }

  createTaskCard(taskList) {
    this.listOfTask.forEach((task) => {
      const item = createElement("li", "task-list__item");
      const checkbox = createElement("input", `task-list__box`);
      const label = createElement("label", "task-list__label");
      if (task.completed) {
        item.classList.toggle("task-list__item--checked");
      }

      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", (e) =>
        this.completeTask(e, task, item),
      );

      const paragraph = createElement("p", "task-list__task-p");
      const taskTitle = createElement(
        "span",
        "task-list__task-title",
        task.title,
      );

      const dueTime = task.dueTime
        ? createElement("span", "task-list__task-time", `up to ${task.dueTime}`)
        : "";
      label.append(checkbox, taskTitle);
      item.append(label, dueTime);

      taskList.append(item);
    });
  }

  completeTask(e, task, item) {
    const checkbox = e.target;
    console.log(checkbox.checked);
    task.completed = checkbox.checked;
    item.classList.toggle("task-list__item--checked");
    console.log(`${task.id} is completed`);
    const taskSort = new TaskSorter();
    item.classList.toggle("hide");
    setTimeout(() => {
      taskSort.sortTasks(this.listOfTask, this.section);
    }, 2200);
  }
}

export class TaskCreator {
  constructor(
    type = "task",
    title,
    group,
    date = "",
    time = "",
    priority,
    length,
  ) {
    console.log(length);
    this.id = "id-" + Math.round(Math.random() * (1000 - 1 + 1) + 1);
    this.type = type;
    this.title = title;
    this.group = group;
    this.dueDate = date ? format(date, "yyyy-MM-dd") : date;
    this.dueTime = time;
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

  addTask(type = "task", title, group, date = "", time = "", priority) {
    const newTask = new TaskCreator(
      type,
      title,
      group,
      date,
      time,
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

export class TaskSorter {
  constructor() {
    this.viewer = new TaskListViewer();
    this.section = "";
    this.array = [];
  }
  sortTasks(taskArray, section) {
    this.array = [...taskArray];
    this.section = section;
    switch (this.section) {
      case "today": {
        const today = format(new Date(), "yyyy-MM-dd");
        this.array = this.array.filter(
          (task) => task.dueDate === today && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "upcoming": {
        const today = new Date();

        const nextDay = format(
          today.setDate(today.getDate() + 1),
          "yyyy-MM-dd",
        );
        this.array = this.array.filter(
          (task) => task.dueDate === nextDay && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "anytime": {
        const today = new Date();

        const nextDay = format(
          today.setDate(today.getDate() + 1),
          "yyyy-MM-dd",
        );
        this.array = this.array.filter(
          (task) => !task.dueTime && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "someday": {
        this.array = this.array.filter(
          (task) => !task.dueDate && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "completed": {
        this.array = this.array.filter((task) => task.completed);
        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
    }
    this.viewer.render(this.array, this.section);
  }
}
