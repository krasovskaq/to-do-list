import { createElement } from "../utils/helper.js";
import { constructFrom, format, isValid, parseISO, formatISO } from "date-fns";
export class TaskCreator {
  constructor({
    type = "task",
    taskName,
    group,
    date = null,
    time = "",
    priority = low,
  } = {}) {
    this.id = "id-" + Math.round(Math.random() * (1000 - 1 + 1) + 1);
    this.type = type;
    this.taskName = taskName;
    this.group = group;
    this.dueDate = date ? this.getLocalISOString(date) : null;
    this.dueTime = time;
    this.priority = priority;
    this.completed = false;
    this.projectID = null;
    this.sectionID = null;
    this.description = "";
    this.order = Date.now();
  }

  createTask() {
    const task = {};
  }
  getLocalISOString(dateObj) {
    if (!dateObj) return null;
    const date = format(dateObj, "yyyy-MM-dd'T'HH:mm:ss");

    return date;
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
