import { fi, id } from "date-fns/locale";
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
    onGroupCheck,
    type = "task",
    taskName,
    group,
    date = null,
    time = "",
    priority = "mid",
  } = {}) {
    this.id = "id-" + crypto.randomUUID();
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
    this.onGroupCheck = onGroupCheck;
  }

  createTask(taskData) {
    // const task = {};
    return {
      id: "id-" + crypto.randomUUID(),
      type: "task",
      taskName: taskData.taskName,
      group: this.onGroupCheck(taskData.group),
      date: taskData.date ? this.getLocalISOString(taskData.date) : null,
      dueDate: taskData.date ? this.getDateSting(taskData.date) : null,
      dueTime: taskData.date ? this.getTimeSting(taskData.date) : null,
      priority: taskData.priority || "mid",
      completed: false,
      projectID: null,
      sectionID: null,
      description: "",
      isRepeated: false,
      order: Date.now(),
    };
  }

  makeDateString(date, time) {
    let string;
    if (!date) {
      return null;
    }
    if (!time) {
      return (string = date);
    } else {
      string = date + "T" + time;
    }
    return string;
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

class GroupCreator {
  constructor({ getTasksNumber }) {
    this.getTasksNumber = getTasksNumber;
  }

  createGroup(groupName, icon) {
    return {
      id:
        groupName.slice(0, 1).toLowerCase() + groupName.slice(1).toLowerCase(),
      title: groupName,
      icon: icon,
      numberOfTasks: "0",
      isSystem: false,
      type: "group",
    };
  }
}
export class TaskManager {
  constructor({ onError }) {
    this.tasks = [];
    this.groups = [
      {
        id: "inbox",
        title: "Inbox",
        icon: "inbox",
        isSystem: true,
        type: "group",
      },
      {
        id: "personal",
        title: "Personal",
        icon: "personal",
        isSystem: true,
        type: "group",
      },
    ];
    this.taskCreator = new TaskCreator({
      onGroupCheck: (task) => this.checkGroup(task),
    });
    this.groupCreator = new GroupCreator({
      getTasksNumber: (groupName) => {
        this.getUncompletedTasksCount();
      },
    });
    this.onError = onError;
  }

  getUncompletedTasksCount(groupName) {
    let newArray = this.tasks.filter(
      (task) => task.group === groupName && !task.isCompleted,
    );
    console.log(newArray.length);
    return newArray.length || "0";
  }

  addGroup(groupName, groupIcon) {
    const group = this.groupCreator.createGroup(groupName, groupIcon);
    const duplicateGroup = this.groups.filter(
      (groupItem) => groupItem.title === group.title,
    );
    if (duplicateGroup.length === 0) {
      this.groups.push(group);
      return;
    }
    this.onError("duplicate");
  }

  updateGroup(groupData) {
    if (!group) return;

    group.title = groupData.title;
    icon: groupData.icon;
  }

  checkGroup(task) {
    const group = this.groups.find((group) => {
      if (task.group === group.id) return group.title;
    });

    return group || "Inbox";
  }

  removeGroup(groupId) {
    this.groups = this.groups.filter((group) => group.id !== groupId);

    console.log(groupId);
    this.tasks.forEach((task) => {
      if (task.group === groupId) {
        task.group = "inbox";
      }
    });
    this.saveToLocalStorage();
    console.log(this.getGroupsList());
  }

  getGroupsList() {
    return this.groups;
  }
  addTaskUser(taskData) {
    const newTask = this.taskCreator.createTask(taskData);
    console.log(newTask);
    this.tasks.push(newTask);
    this.saveToLocalStorage();
    this.getTaskManager();
  }
  addTask(type, taskName, group, date, time, priority) {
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

  updateTask(id, updateData) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) return;

    task.taskName = updateData.taskName;
    task.group = updateData.group;
    task.priority = updateData.priority;
    task.date = this.taskCreator.makeDateString(
      updateData.dueDate,
      updateData.dueTime,
    );
    task.dueDate = updateData.dueDate
      ? format(updateData.dueDate, "yyyy-MM-dd")
      : null;
    task.dueTime = updateData.dueTime || null;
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
    localStorage.setItem("to-do", JSON.stringify(this.groups));
  }
}
