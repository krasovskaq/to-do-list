import { enUS } from "date-fns/locale";
import { createElement } from "../../utils/helper.js";
import { constructFrom, format, isValid } from "date-fns";
import { groupList } from "../navigation/navigationData.js";

export class TaskListViewer {
  constructor({
    onEdit,
    onSort,
    sectionName,
    onSearch,
    onTaskDelete,
    getGroupList,
  }) {
    this.container = document.querySelector(`.main`);
    this.input = createElement("input", `${sectionName}__search search`);
    this.section = createElement("section", `section ${sectionName} `);
    this.sectionTitle = createElement("h1", `${sectionName}__title title`);
    this.sectionList = createElement("ul", `${sectionName}__list task-list`);
    this.addTaskButton = createElement("button", "create-task-button", "+");
    this.textArea = createElement("textarea", "hidden");
    this.listOfTask = [];
    this.sectionName = sectionName;
    this.onEditClick = onEdit;
    this.onSortClick = onSort;
    this.onSearch = onSearch;
    this.onTaskDelete = onTaskDelete;
    this.getGroupList = getGroupList;
  }

  init(taskArray) {
    this.listOfTask = taskArray;
    this.sectionTitle.innerText =
      this.sectionName.slice(0, 1).toUpperCase() + this.sectionName.slice(1);
    this.addTaskButton.addEventListener("click", () => this.onEditClick());
    this.createTaskCard();
    this.section.append(
      this.sectionTitle,
      this.input,
      this.sectionList,
      this.textArea,
      this.addTaskButton,
    );
    this.container.append(this.section);

    this.input.addEventListener("input", (e) => this.onSearch(e.target.value));
  }

  render(taskArray, sectionName, title) {
    this.sectionTitle.innerHTML = "";
    this.sectionList.innerHTML = "";
    this.sectionName = sectionName;
    this.listOfTask = taskArray;
    console.log(this.listOfTask);
    this.sectionTitle.innerText = title;
    const groupList = this.getGroupList();
    console.log(groupList);
    if (sectionName === "search") {
      this.input.classList.remove("search--hidden");
      if (sectionName === "search" && this.input.value.length === 0) {
        return;
      } else if (sectionName === "search" && this.input.value.length > 0) {
        this.createTaskCard();
      }
    } else {
      this.input.value = "";
      this.input.classList.add("search--hidden");
      this.createTaskCard();
    }
  }

  createTaskCard() {
    this.listOfTask.forEach((task) => {
      const priority = task.priority;
      const item = createElement("li", `task-list__item ${priority}`);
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
        upTo = "do up to " + task.dueTime;
      } else if (task.dueDate) {
        upTo = format(task.date, "'do up to' d MMM yyyy", { locale: enUS });
      }

      const dueTime =
        task.dueTime || task.dueDate
          ? createElement("span", "task-list__task-time", ` ${upTo}`)
          : "";

      const editTask = createElement("button", "task-list__edit-button", `:`);
      const deleteTask = createElement(
        "button",
        "task-list__delete-button",
        `x`,
      );
      deleteTask.type = "button";
      editTask.type = "button";
      editTask.addEventListener("click", () => {
        console.log("edit task");
        console.log(this.onEditClick);
        this.onEditClick(task);
      });

      deleteTask.addEventListener("click", () => {
        this.onTaskDelete(task.id);
      });

      label.append(checkbox, taskTitle, editTask, deleteTask);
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
