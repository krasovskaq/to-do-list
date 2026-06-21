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
    onTaskComplete,
    onTaskIncomplete,
  }) {
    this.container = document.querySelector(`.main`);
    this.input = createElement("input", `search hidden`);
    this.section = createElement("section", `section ${sectionName} `);
    this.sectionHeader = createElement("div", `section__header `);
    this.sectionTitle = createElement("h1", `${sectionName}__title title`);
    this.sectionList = createElement("ul", `${sectionName}__list task-list`);
    this.addTaskButton = createElement(
      "button",
      "create-task-button",
      `<svg class="create-task-button__icon"><use href="#icon-plus" ></use></svg><span class="task-list__task-title">Add task</span>`,
    );
    this.textArea = createElement("textarea", "hidden");
    this.listOfTask = [];
    this.sectionName = sectionName;
    this.onEditClick = onEdit;
    this.onSortClick = onSort;
    this.onSearch = onSearch;
    this.onTaskDelete = onTaskDelete;
    this.getGroupList = getGroupList;
    this.onTaskComplete = onTaskComplete;
    this.onTaskIncomplete = onTaskIncomplete;
  }

  init(taskArray) {
    this.listOfTask = taskArray;
    this.sectionTitle.innerText = this.sectionName;
    this.addTaskButton.addEventListener("click", () => {
      this.findGroup();
    });
    this.createTaskCard();
    this.sectionHeader.append(this.sectionTitle, this.input);
    this.section.append(this.sectionHeader, this.sectionList, this.textArea);

    this.container.append(this.section);

    this.input.addEventListener("input", (e) => this.onSearch(e.target.value));
  }

  findGroup() {
    const groups = this.getGroupList();

    const groupName = this.sectionName;
    console.log("222222222" + groupName);

    const sectionName = groups.find((group) => {
      return group.title === groupName;
    });

    if (!sectionName) {
      this.onEditClick({ section: "section" });
      return;
    }
    this.onEditClick({ section: sectionName.title });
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
    if (sectionName === "Search") {
      this.input.classList.remove("hidden");
      this.addTaskButton.classList.add("hidden");
      if (sectionName === "Search" && this.input.value.length === 0) {
        return;
      } else if (sectionName === "Search" && this.input.value.length > 0) {
        console.log(taskArray);

        this.createTaskCard();
      }
    } else {
      this.input.value = "";
      this.input.classList.add("hidden");
      this.addTaskButton.classList.remove("hidden");
      this.createTaskCard();
    }
  }

  createTaskCard() {
    this.listOfTask.forEach((task) => {
      const priority = task.priority;
      const item = createElement("li", `task-list__item ${priority}`);
      const checkbox = createElement("input", `task-list__box`);
      const label = createElement("label", "task-list__label");
      const navigationContainer = createElement("div", "task-list__navigation");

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

      let upTo = "";

      if (task.dueDate && task.dueTime) {
        upTo = format(task.date, "'do up to' d MMM yyyy, HH:mm", {
          locale: enUS,
        });
      } else if (task.dueTime) {
        upTo = "do up to " + task.dueTime;
      } else if (task.dueDate) {
        upTo = format(task.date, "d MMM yyyy", { locale: enUS });
      }
      console.log(task.isRepeated);
      if (task.isRepeated != "none") {
        upTo +=
          '<svg class="task-item__repeat"><use href="#icon-repeat"></use></svg>';
      }
      const dueTime =
        task.dueTime || task.dueDate
          ? createElement("span", "task-list__task-time", ` ${upTo}`)
          : createElement("span", "task-list__task-time--no-time", ` ${upTo}`);

      const deleteTask = createElement(
        "button",
        "task-list__delete-button",
        `<svg class="task-list__delete-svg"><use href="#icon-x"></use></svg>`,
      );
      deleteTask.type = "button";

      item.addEventListener("click", (e) => {
        console.log(e.target.tagName);
        if (e.target.tagName !== "INPUT" && !e.target.closest("button")) {
          this.onEditClick({ task: task });
        }
      });

      deleteTask.addEventListener("click", (e) => {
        item.classList.toggle("hide-left");
        setTimeout(() => this.onTaskDelete(task.id), 400);
      });

      label.append(taskTitle, dueTime);
      navigationContainer.append(checkbox, label);
      item.append(navigationContainer, deleteTask);

      this.sectionList.append(item);
    });

    if (this.sectionName !== "search")
      this.sectionList.append(this.addTaskButton);
  }

  completeTask(e, task, item) {
    const checkbox = e.target;

    task.completed = checkbox.checked;
    item.classList.toggle("task-list__item--checked");
    console.log(`${task.id} is completed`);
    item.classList.toggle("hide-top");

    setTimeout(() => {
      // taskSort.sortTasks(this.listOfTask, this.section);

      this.onSortClick(this.listOfTask);
    }, 400);

    this.onTaskComplete(task.id, true);
  }
}
