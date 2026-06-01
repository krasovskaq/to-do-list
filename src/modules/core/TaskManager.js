import { fi } from "date-fns/locale";
import { createElement } from "../utils/helper.js";
import {
  constructFrom,
  format,
  isValid,
  parseISO,
  formatISO,
  parse,
} from "date-fns";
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
    this.date = date ? this.getLocalISOString(date) : null;
    this.dueDate = date ? this.getDateSting(date) : null;
    this.dueTime = date ? this.getTimeSting(date) : null;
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

  getTimeSting(dateObj) {
    if (!dateObj) return null;
    const date = format(dateObj, "HH:mm");
    return date;
  }

  getDateSting(dateObj) {
    if (!dateObj) return null;
    const date = format(dateObj, "yyyy-MM-dd");
    return date;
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

  updateDate(task) {
    const time = task.dueTime || "00:00";
    const date = task.dueDate;
    console.log(date);
    if (!date) return;
    const string = `${date} ${time}`;
    const parseDate = parse(string, "yyyy-MM-dd H:m", new Date());
    const isoString = formatISO(parseDate, "yyyy-MM-dd'T'HH:mm:ss");
    task.date = isoString.split("+")[0];
    console.log(task.date);
  }
  editTask(id, field) {
    console.log(id);
    const task = this.tasks.find((task) => task.id === id);
    if (task) {
      Object.assign(task, field);
      console.log("dueTime" in field);
      if ("dueDate" in field || "dueTime" in field) {
        this.updateDate(task);
      }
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
