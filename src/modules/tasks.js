import { createElement } from "./helper.js";
import { constructFrom, format } from "date-fns";
export class TaskListViewer {
  constructor({ onEdit, onSort }) {
    this.container = document.querySelector(`.main`);
    this.listOfTask = [];
    this.section = "";
    this.onEditClick = onEdit;
    this.onSortClick = onSort;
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

      const taskTitle = createElement(
        "span",
        "task-list__task-title",
        task.taskName,
      );

      const dueTime = task.dueTime
        ? createElement("span", "task-list__task-time", `up to ${task.dueTime}`)
        : "";

      const editTask = createElement("button", "task-list__edit-button", `:`);
      editTask.type = "button";
      editTask.addEventListener("click", () => {
        console.log("edit task");
        console.log(this.onEditClick);
        this.onEditClick(task);
        // this.taskEditor.showModal(task);
      });

      label.append(checkbox, taskTitle, editTask);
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
    item.classList.toggle("hide");
    setTimeout(() => {
      // taskSort.sortTasks(this.listOfTask, this.section);
      console.log(this.onSortClick);
      this.onSortClick(this.listOfTask);
    }, 2200);
  }
}

export class EditTask {
  constructor({ container, onUpdate }) {
    this.container = container;
    this.task = "";
    this.dialog = null;
    this.onUpdate = onUpdate;
  }

  showModal(task) {
    this.task = task;
    const editDialog = createElement("dialog", "edit-task");
    this.dialog = editDialog;
    const form1 = this.createModalContent();
    this.dialog.append(form1);
    this.container.append(this.dialog);
    this.dialog.showModal();
  }

  hideModal() {
    this.dialog.close();
  }
  createModalContent() {
    const form = createElement("form", "edit-task__form");

    const formHeader = [
      {
        element: "div",
        type: "group",
        cls: "edit-task__group-selector",
        text: this.task.group,
      },
      {
        element: "button",
        type: "group",
        cls: "edit-task__button-close",
        text: "X",
      },
    ];

    const formList = [
      {
        element: "input",
        type: "taskName",
        cls: "edit-task__task-input taskName",
        text: this.task.taskName,
      },
      {
        element: "input",
        type: "dueDate",
        cls: "edit-task__task-input dueDate",
        text: this.task.dueDate,
      },
      {
        element: "input",
        type: "dueTime",
        cls: "edit-task__task-input dueTime",
        text: this.task.dueTime,
      },
      {
        element: "textarea",
        type: "description",
        cls: "edit-task__task-desc description",
        text: this.task.description,
      },
    ];
    const headerContainer = createElement("div", "edit-task__header");
    formHeader.forEach((item, index) => {
      const elem = createElement(item.element, item.cls, item.text);
      if (item.element === "button") {
        elem.type = "button";
        elem.addEventListener("click", () => this.hideModal());
      }
      headerContainer.append(elem);
    });
    form.append(headerContainer);

    formList.forEach((item) => {
      const elem = createElement(item.element, item.cls, item.text);
      if (item.element === "input") {
        elem.addEventListener("change", (e) => {
          this.sentNewTask(e);
        });
      }
      form.append(elem);
    });
    return form;
  }

  sentNewTask(e) {
    const target = e.target;
    let type = "";
    if (target.classList.contains("taskName")) type = "taskName";
    if (target.classList.contains("dueDate")) type = "dueDate";
    if (target.classList.contains("dueTime")) type = "dueTime";
    if (!type) return;

    const value = target.value;

    console.log(type);
    console.log(value);
    if (typeof this.onUpdate === "function") {
      this.onUpdate(this.task.id, { type, value });
    }
    // return {
    //   id: this.task.id,
    //   type: e.value,
    // };
  }
}
export class TaskCreator {
  constructor(
    type = "task",
    taskName,
    group,
    date = "",
    time = "",
    priority,
    length,
  ) {
    console.log(length);
    this.id = "id-" + Math.round(Math.random() * (1000 - 1 + 1) + 1);
    this.type = type;
    this.taskName = taskName;
    this.group = group;
    this.dueDate = date ? format(date, "yyyy-MM-dd") : date;
    this.dueTime = time;
    this.priority = priority;
    this.completed = false;
    this.projectID = null;
    this.sectionID = null;
    this.description = "";
    this.order = Date.now();
  }
}
export class TaskManager {
  constructor() {
    this.tasks = [];
  }

  addTask(type = "task", taskName, group, date = "", time = "", priority) {
    const newTask = new TaskCreator(
      type,
      taskName,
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

  editTask(id, field) {
    const task = this.tasks.find((task) => task.id === id);
    if (task) {
      Object.assign(task, field);
      this.saveToLocalStorage();
      console.log(task);
    }
  }

  removeTask(id) {
    this.tasks = this.tasks.filter((el) => el.id !== id);
    this.saveToLocalStorage();
    console.log(`Task ${id} is removed`);
    this.getTaskManager();
  }

  getTasks() {
    return this.tasks;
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
    return this.array;
  }
}
