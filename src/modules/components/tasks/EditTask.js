import { parseISO, format } from "date-fns";
import { createElement } from "../../utils/helper.js";
export class EditTask {
  constructor({ container, onUpdate, openCalendarWidget, onApply }) {
    this.container = container;
    this.task = "";
    this.dialog = createElement("dialog", "edit-task");
    this.onUpdate = onUpdate;
    this.openCalendarWidget = openCalendarWidget;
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
        element: "div",
        cls: "edit-task__calendar-place",
      },
      {
        element: "input",
        type: "dueDate",
        cls: `edit-task__task-input dueDate`,
        text: () => format(this.task.dueDate, "yyyy-MM-dd"),
      },

      {
        element: "input",
        type: "dueTime",
        cls: `edit-task__task-input dueTime`,
        text: () => this.task.dueTime,
      },
      {
        element: "textarea",
        type: "description",
        cls: `edit-task__task-desc description`,
        text: () => this.task.description,
      },
      {
        element: "button",
        type: "apply",
        cls: `edit-task__button apply`,
        text: () => "Apply",
      },
    ];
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
      const arrayOfClass = elem.cls.split(" ");
      const element =
        arrayOfClass.length > 1
          ? document.querySelector(`.${arrayOfClass[0]}.${arrayOfClass[1]}`)
          : document.querySelector(`.${arrayOfClass[0]}`);
      element.innerText = "";
      element.innerText = elem.text();
    });

    this.formList.forEach((elem) => {
      const arrayOfClass = elem.cls.split(" ");
      const element =
        arrayOfClass.length > 1
          ? document.querySelector(`.${arrayOfClass[0]}.${arrayOfClass[1]}`)
          : document.querySelector(`.${arrayOfClass[0]}`);

      if (elem.element !== "input") {
        element.innerText = elem.text ? elem.text() : "";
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
          this.onApply();
          setTimeout(() => this.hideModal(), 300);
        });
      }
      this.headerContainer.append(elem);
    });
    this.form.append(this.headerContainer);

    this.formList.forEach((item) => {
      const elem = createElement(item.element, item.cls, "None");
      console.log(item.text);
      if (item.element === "input") {
        elem.addEventListener("change", (e) => {
          this.sentNewTask(e);
        });
      }

      if (item.cls.includes("dueDate") || item.cls.includes("dueTime")) {
        elem.readOnly = true;
      }
      if (item.cls.includes("dueDate")) {
        elem.addEventListener("click", (e) => {
          console.log("open");
          this.openCalendarWidget(this.task);
        });
      }
      if (item.element === "button" && item.type === "apply") {
        elem.type = "button";
        elem.addEventListener("click", () => {
          setTimeout(() => this.hideModal(), 300);
          this.onApply();
        });
      }
      this.form.append(elem);
    });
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
