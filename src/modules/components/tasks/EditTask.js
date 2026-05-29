import { parseISO } from "date-fns";
import { createElement } from "../../utils/helper.js";
export class EditTask {
  constructor({ container, onUpdate, openCalendarWidget }) {
    this.container = container;
    this.task = "";
    this.dialog = null;
    this.onUpdate = onUpdate;
    this.openCalendarWidget = openCalendarWidget;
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
        element: "div",
        cls: "edit-task__calendar-place",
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
      console.log(item.text);
      if (item.element === "input") {
        elem.addEventListener("change", (e) => {
          this.sentNewTask(e);
        });
      }
      if (item.cls.includes("dueDate")) {
        elem.readOnly = true;
        elem.addEventListener("click", (e) => {
          console.log("open");
          this.openCalendarWidget(this.task);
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
