import { parseISO, format } from "date-fns";
import { createElement } from "../../utils/helper.js";
export class EditTask {
  constructor({ container, onUpdate, openWidget, closeWidget, onApply }) {
    this.container = container;
    this.task = "";
    this.dialog = createElement("dialog", "edit-task");
    this.onUpdate = onUpdate;
    this.openWidget = openWidget;
    this.closeWidget = closeWidget;
    this.onApply = onApply;
    this.form = createElement("form", "edit-task__form");
    this.headerContainer = createElement("div", "edit-task__header");
    this.formHeader = [
      {
        element: "div",
        type: "group",
        cls: "edit-task__group-selector",
        text: () => this.task.group,
      },
      {
        element: "button",
        type: "group",
        cls: "edit-task__button-close",
        text: () => "X",
      },
    ];

    this.formList = [
      {
        element: "input",
        type: "taskName",
        cls: "edit-task__task-input taskName",
        text: () => this.task.taskName,
      },

      {
        element: "input",
        type: "dueDate",
        cls: `edit-task__task-input dueDate`,
        text: () =>
          this.task.dueDate ? format(this.task.dueDate, "yyyy-MM-dd") : "",
      },

      {
        element: "input",
        type: "dueTime",
        cls: `edit-task__task-input dueTime`,
        text: () => (this.task.dueTime ? this.task.dueTime : ""),
      },

      {
        element: "textarea",
        type: "description",
        cls: `edit-task__task-desc description`,
        text: () => this.task.description,
      },
    ];
    this.dialog.addEventListener("click", (e) => {
      const isCalendarClick =
        e.target.closest(".edit-task__task-input.dueDate") ||
        e.target.closest(".calendar");

      const isClearClick = e.target.closest(".edit-task__remove-button");
      const isTimeClick =
        e.target.closest(".edit-task__task-input.dueTime") ||
        e.target.closest(".time-widget");

      if (isClearClick) return;
      if (isCalendarClick) {
        this.openWidget("calendar-widget", this.task);
        this.closeWidget("time-widget");
      } else if (isTimeClick) {
        this.openWidget("time-widget", this.task);
        this.closeWidget("calendar-widget");
      } else {
        this.closeWidget();
      }
    });
  }

  init() {
    this.createModalContent();
    this.dialog.append(this.form);
    this.container.append(this.dialog);
  }

  showModal(task) {
    this.task = task;
    this.putTaskInForm();
    this.dialog.showModal();
  }

  hideModal() {
    this.dialog.close();
  }

  putTaskInForm() {
    this.formHeader.forEach((elem) => {
      const arrayOfClass = elem.cls;
      const element = document.querySelector(`.${arrayOfClass}`);
      element.innerText = "";
      element.innerText = elem.text();
    });

    this.formList.forEach((elem) => {
      const classOfEl = elem.cls.split(" ").join(".");

      const element = document.querySelector(`.${classOfEl}`);

      if (elem.element !== "input") {
        element.innerText = elem.text ? elem.text() : "";
        const button = createElement("button", "remove_button", "x");
      } else {
        element.value = elem.text ? elem.text() : "";
      }
    });
  }

  createModalContent() {
    this.formHeader.forEach((item) => {
      const elem = createElement(item.element, item.cls, "None");
      console.log(this.task.taskName);
      if (item.element === "button") {
        elem.type = "button";

        elem.addEventListener("click", () => {
          this.sendNewTask();
          this.onApply();
          setTimeout(() => this.hideModal(), 100);
        });
      }
      this.headerContainer.append(elem);
    });
    this.form.append(this.headerContainer);

    this.formList.forEach((item) => {
      const container = createElement("div", "edit-task__task-div");
      const elem = createElement(item.element, item.cls, "None");
      console.log(item.text);
      if (item.element === "input" && item.type !== "taskName") {
        elem.readOnly = true;
        const removeButton = createElement(
          "button",
          "edit-task__remove-button remove-button",
          "x",
        );
        removeButton.type = "button";
        removeButton.dataset.input = item.type;
        removeButton.addEventListener("click", (e) => {
          this.clearInput(e);
        });
        container.append(removeButton);
      }

      if (item.element === "input") {
        elem.dataset.type = item.type;
      }
      if (item.cls.includes("dueDate")) {
        elem.dataset.widget = "calendar-widget";
      }
      if (item.cls.includes("dueTime")) {
        elem.dataset.widget = "time-widget";
      }
      container.append(elem);
      this.form.append(container);
    });
  }

  clearInput(e) {
    const target = e.target;
    const item = document.querySelector(`.${target.dataset.input}`);
    item.value = "";
    console.log(target.dataset.type);
  }
  sendNewTask() {
    const inputs = document.querySelectorAll(".edit-task__task-input");
    console.log(inputs);
    inputs.forEach((input) => {
      const type = input.dataset.type;
      const value = input.value;
      console.log(type);
      console.log(value);
      if (typeof this.onUpdate === "function") {
        console.log(this.task.id);
        this.onUpdate(this.task.id, { type, value });
      }
      return {
        id: this.task.id,
        type: value,
      };
    });
  }
}
