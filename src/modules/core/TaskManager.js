import { fi, id } from "date-fns/locale";
import { createElement } from "../utils/helper.js";
import {
  constructFrom,
  format,
  isValid,
  parseISO,
  formatISO,
  parse,
  getDate,
  getMonth,
  getYear,
  addDays,
  addWeeks,
  addYears,
  differenceInDays,
  differenceInWeeks,
  addMonths,
  isAfter,
  startOfDay,
  isBefore,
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
    return {
      id: "id-" + crypto.randomUUID(),
      type: "task",
      taskName: taskData.taskName,
      group: this.onGroupCheck(taskData.group),
      date: taskData.date ? this.getLocalISOString(taskData.date) : null,
      dueDate: taskData.date ? this.getDateSting(taskData.date) : null,
      dueTime: taskData.date ? this.getTimeSting(taskData.date) : null,
      priority: taskData.priority || "mid",
      completed: taskData.completed || false,
      projectID: null,
      description: "",
      isRepeated: taskData.isRepeated ? taskData.isRepeated : "none",
      order: Date.now(),
      parentId: taskData.parentId || null,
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

  createGroup(groupId, groupName, icon) {
    return {
      id: groupId,
      title: groupName,
      icon: icon,
      numberOfTasks: "0",
      isSystem: false,
      type: "group",
    };
  }
}
export class TaskManager {
  constructor({ onError, onTasksChange }) {
    this.tasks = [];
    this.groups = [
      {
        id: 0,
        title: "Inbox",
        icon: "inbox",
        isSystem: true,
        type: "group",
      },
      {
        id: 1,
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
    this.onTasksChange = onTasksChange;
  }

  getUncompletedTasksCount(groupName) {
    let newArray = this.tasks.filter(
      (task) => task.group === groupName && !task.completed,
    );
    return newArray.length || "0";
  }

  setUncompletedTasksCount(groupName) {
    const uncompletedTasks = this.getUncompletedTasksCount(groupName);
    this.onTasksChange(uncompletedTasks, groupName);
  }
  addGroup(groupName, groupIcon) {
    const id = this.groups.length;
    const group = this.groupCreator.createGroup(id, groupName, groupIcon);
    const duplicateGroup = this.groups.filter(
      (groupItem) => groupItem.title === group.title,
    );
    if (duplicateGroup.length === 0) {
      this.groups.push(group);

      return;
    }
    this.onError("duplicate");
    this.saveToLocalStorage();
  }

  optimizeRecurrence() {
    this.tasks.forEach((task) => {
      if (!task.date) return;
      const isoDate = startOfDay(parseISO(task.date));

      if (
        task.isRepeated !== "none" &&
        task.completed &&
        isBefore(isoDate, new Date())
      ) {
        console.log("Создаю задачу " + task.taskName);
        this.handleTaskRecurrence(task, true);
        task.isRepeated = "none";
        console.log(task.isRepeated);
      }
    });
  }

  handleTaskRecurrence(oldTask, isAppInit = false) {
    const duplicates = this.tasks.filter(
      (task) => oldTask.id === task.parentId,
    );

    const nextDate = this.calculateNextDate(
      oldTask.date,
      oldTask.isRepeated,
      isAppInit,
    );

    if (duplicates.length >= 1) return;
    if (!nextDate) return;
    const repeatedTask = {
      taskName: oldTask.taskName,
      group: oldTask.group,
      date: nextDate,
      dueDate: nextDate,
      dueTime: nextDate,
      priority: oldTask.priority || "mid",
      completed: false,
      projectID: null,
      sectionID: null,
      repeat: oldTask.repeat,
      description: oldTask.description,
      isRepeated: oldTask.isRepeated,
      order: Date.now(),
      parentId: oldTask.id,
    };

    const newTask = this.taskCreator.createTask(repeatedTask);
    console.log(newTask);
    this.tasks.push(newTask);
  }

  calculateNextDate(date, repeatType, isAppInit = false) {
    const currDate = date;

    const oldDate = parseISO(date);
    const today = new Date();

    let nextDate;

    if (isAfter(oldDate, today) & !isAppInit) return null;

    switch (repeatType) {
      case "daily": {
        const daysPassed = differenceInDays(today, oldDate);
        nextDate = addDays(oldDate, daysPassed + 1);
        break;
      }
      case "weekly": {
        console.log(today);
        console.log(oldDate);

        const weeksPassed = differenceInWeeks(today, oldDate);
        console.log(weeksPassed);
        nextDate = addWeeks(oldDate, weeksPassed + 1);

        break;
      }
      case "monthly": {
        const monthPassed = differenceInWeeks(today, oldDate);
        nextDate = addMonths(oldDate, monthPassed + 1);
        break;
      }
      case "yearly": {
        const yearsPassed = differenceInWeeks(today, oldDate);
        nextDate = addYears(oldDate, yearsPassed + 1);
        break;
      }

      default:
        return currDate;
    }
    console.log(currDate);
    console.log(nextDate);
    return nextDate ? format(nextDate, "yyyy-MM-dd'T'HH:mm:ss") : null;
  }

  updateGroup(groupData) {
    if (!group) return;

    group.title = groupData.title;
    icon: groupData.icon;
  }

  checkGroup(task) {
    const group = this.groups.find((group) => {
      return task == group.title;
    });
    console.log("aaaaaaaa " + group);
    return group ? group.title : "Inbox";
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
    this.setUncompletedTasksCount(newTask.group);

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

  completeTask(taskId, isCompleted) {
    const task = this.tasks.find((task) => task.id === taskId);
    task.completed = isCompleted;
    console.log(task);

    if (isCompleted) {
      if (task.isRepeated !== "none") {
        this.handleTaskRecurrence(task);
      }
      this.setUncompletedTasksCount(task.group);
    }
    this.saveToLocalStorage();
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
    task.isRepeated = updateData.isRepeated;
    if (task.isRepeated !== "none") {
      console.log(task);
    }
    this.saveToLocalStorage();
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
    }
  }

  removeTask(task) {
    console.log(`Task ${task.id} is removed`);
    this.tasks = this.tasks.filter((el) => el.id !== task.id);
    this.setUncompletedTasksCount(task.group);
    this.saveToLocalStorage();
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
    localStorage.setItem("todo-tasks", JSON.stringify(this.tasks));
    localStorage.setItem("todo-groups", JSON.stringify(this.groups));
  }
  loadFromLocalStorage() {
    const savedTasks = localStorage.getItem(
      "todo-tasks",
      JSON.stringify(this.tasks),
    );
    const savedGroups = localStorage.getItem(
      "todo-groups",
      JSON.stringify(this.groups),
    );

    this.tasks = savedTasks ? JSON.parse(savedTasks) : [];
    this.groups = savedGroups ? JSON.parse(savedGroups) : [];
  }
}
