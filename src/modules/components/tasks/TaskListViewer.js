import { createElement } from "../../utils/helper.js";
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
