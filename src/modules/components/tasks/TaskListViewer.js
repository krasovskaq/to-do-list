import { enUS } from "date-fns/locale";
import { createElement } from "../../utils/helper.js";
import { constructFrom, format } from "date-fns";

export class TaskListViewer {
  constructor({ onEdit, onSort, sectionName }) {
    this.container = document.querySelector(`.main`);
    this.section = createElement("section", `section ${sectionName} `);
    this.sectionTitle = createElement("h1", `${sectionName}__title title`);
    this.sectionList = createElement("ul", `${sectionName}__list task-list`);
    this.listOfTask = [];
    this.sectionName = sectionName;
    this.onEditClick = onEdit;
    this.onSortClick = onSort;
  }

  init(taskArray) {
    this.listOfTask = taskArray;
    this.sectionTitle.innerText =
      this.sectionName.slice(0, 1).toUpperCase() + this.sectionName.slice(1);
    this.createTaskCard();
    this.section.append(this.sectionTitle, this.sectionList);
    this.container.append(this.section);
  }
  render(taskArray, sectionName) {
    this.sectionTitle.innerHTML = "";
    this.sectionList.innerHTML = "";
    this.sectionName = sectionName;
    this.listOfTask = taskArray;
    this.sectionTitle.innerHTML =
      this.sectionName.slice(0, 1).toUpperCase() + this.sectionName.slice(1);
    this.createTaskCard();
  }

  createTaskCard() {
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

      let upTo;

      if (task.dueDate && task.dueTime) {
        upTo = format(task.date, "'do up to' d MMM yyyy, HH:mm", {
          locale: enUS,
        });
      } else if (task.dueTime) {
        upTo = isValid(task.dueTime)
          ? format(task.dueTime, "'do up to' HH:mm ", { locale: enUS })
          : task.dueTime;
        // upTo = format(task.dueTime, "'do up to' HH:mm ", { locale: enUS })
      } else if (task.dueDate) {
        upTo = format(task.dueDate, "'do up to' MMM yyyy", { locale: enUS });
      } else {
        upTo = "";
      }

      const dueTime =
        task.dueTime || task.dueDate
          ? createElement("span", "task-list__task-time", ` ${upTo}`)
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

      this.sectionList.append(item);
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
