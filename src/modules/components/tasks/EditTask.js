import { parseISO, format } from "date-fns";
import { createElement } from "../../utils/helper.js";
export class EditTask {
  constructor({
    container,
    onSaveNewTask,
    onUpdate,
    openWidget,
    closeWidget,
    onApply,
    getGroupList,
  }) {
    this.container = container;
    this.task = null;
    this.dialog = createElement("dialog", "edit-task");
    this.onSaveNewTask = onSaveNewTask;
    this.onUpdate = onUpdate;
    this.openWidget = openWidget;
    this.closeWidget = closeWidget;
    this.onApply = onApply;
    this.getGroupList = getGroupList;
    this.form = createElement("form", "edit-task__form");
    this.headerContainer = createElement("div", "edit-task__header");
    this.formHeader = [
      {
        element: "div",
        type: "group",
        cls: "edit-task__group-search group-search",
      },
      {
        element: "button",
        type: "close",
        cls: "edit-task__button-close",
        text: () => "X",
      },
    ];

    this.formList = [
      {
        element: "input",
        type: "taskName",
        cls: "edit-task__task-input taskName",
        text: () => (this.task?.taskName ? this.task.taskName : null),
      },

      {
        element: "input",
        type: "dueDate",
        cls: `edit-task__task-input dueDate`,
        text: () =>
          this.task?.dueDate ? format(this.task?.dueDate, "yyyy-MM-dd") : null,
      },

      {
        element: "input",
        type: "dueTime",
        cls: `edit-task__task-input dueTime`,
        text: () => (this.task?.dueTime ? this.task.dueTime : null),
      },

      {
        element: "textarea",
        type: "description",
        cls: `edit-task__task-desc description`,
        text: () => (this.task?.description ? this.task.description : null),
      },
    ];

    this.priority = [
      { value: "low", text: "Low" },
      { value: "mid", text: "Mid" },
      { value: "high", text: "High" },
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
    if (task) {
      this.task = task;
    }
    this.putTaskInForm();
    this.dialog.showModal();
  }

  hideModal() {
    this.task = null;
    this.dialog.close();
  }

  putTaskInForm() {
    this.formHeader.forEach((elem) => {
      const arrayOfClass = elem.cls.split(" ").join(".");
      const element = document.querySelector(`.${arrayOfClass}`);
      console.log(element);
      if (elem.text) {
        element.innerText = "";
        element.innerText = elem.text();
      }

      if (elem.type === "group") {
        console.log(arrayOfClass);
        console.log(element);
        const child = element.querySelector("input");

        child.value = this.task.group;
        console.log(this.task.group);
      }
    });

    this.formList.forEach((elem) => {
      const classOfEl = elem.cls.split(" ").join(".");

      const element = document.querySelector(`.${classOfEl}`);

      if (elem.element !== "input") {
        element.innerText = elem.text ? elem.text() : "";
        const button = createElement("button", "remove_button", "x");
      } else {
        element.value = elem.text();
      }

      const flags = document.querySelectorAll(".priority-flags__input");
      flags.forEach((flag) => {
        if (this.task?.priority === flag.value) {
          flag.checked = true;
        }
      });
    });
  }

  isTaskFormCorrect() {
    const taskName = document.querySelector('[data-type="taskName"]');
    const taskNameValue = document.querySelector(
      '[data-type="taskName"]',
    ).value;
    if (taskNameValue.length < 1) {
      taskName.placeholder = "Enter the task name!";
      return false;
    } else {
      return true;
    }
  }
  createModalContent() {
    this.formHeader.forEach((item) => {
      const elem = createElement(item.element, item.cls, "None");

      if (item.element === "button") {
        elem.type = "button";

        elem.addEventListener("click", () => {
          const isCorrect = this.isTaskFormCorrect();
          if (isCorrect) {
            this.sendNewTask();
            this.onApply();
            setTimeout(() => this.hideModal(), 100);
          }
        });
      }
      if (item.type === "group") {
        elem.innerHTML = "";
        const searchInput = createElement("input", "group-search__input");
        searchInput.placeholder = "Group";
        searchInput.dataset.type = "groupName";
        searchInput.addEventListener("input", (e) => this.searchGroup(e));
        searchInput.addEventListener("keydown", (e) => this.autoSelectGroup(e));
        const search = createElement(
          "dialog",
          "group-search__result group-search__result--hidden",
        );

        search.addEventListener("click", (e) => this.selectGroup(e));

        elem.append(searchInput, search);
      }
      this.headerContainer.append(elem);
    });
    this.form.append(this.headerContainer);

    this.formList.forEach((item) => {
      const defaultText = item.type === "priority" ? "" : "None";
      const container = createElement("div", "edit-task__task-div");
      const elem = createElement(item.element, item.cls, defaultText);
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

      if (item.cls.includes("taskName")) {
        elem.placeholder = "Task name";
      }
      if (item.cls.includes("dueDate")) {
        elem.dataset.widget = "calendar-widget";
      }
      if (item.cls.includes("dueTime")) {
        elem.dataset.widget = "time-widget";
      }

      if (item.type === "description") {
        const flags = createElement(
          "div",
          `edit-task__priority-flags priority-flags`,
        );
        const flagsContainer = createElement("div", `priority-flags__wrapper`);
        const title = createElement("h3", "priority-flags__title", "Priority");
        flags.append(title);
        for (let i = 0; i < 3; i++) {
          const label = createElement("label", "priority-flags__label");
          const input = createElement(
            "input",
            "priority-flags__input",
            this.priority[i].value,
          );
          const span = createElement(
            "span",
            "priority-flags__priority",
            this.priority[i].text,
          );
          input.dataset.type = "priority";
          input.type = "radio";
          input.name = "task-priority";
          label.append(input, span);
          flagsContainer.append(label);
        }
        flags.append(flagsContainer);
        this.form.append(flags);
      }
      if (item.element === "input") {
        elem.dataset.type = item.type;
        container.append(elem);
        this.form.append(container);
      } else {
        this.form.append(elem);
      }
    });
  }

  clearInput(e) {
    const target = e.target;
    const item = document.querySelector(`.${target.dataset.input}`);
    item.value = "";
    console.log(target.dataset.type);
  }

  autoSelectGroup(e) {
    if (e.key === "Enter") {
      const search = document.querySelector(".group-search__result");
      search.querySelector("p").click();
    }
  }

  selectGroup(e) {
    const target = e.target;
    const search = document.querySelector(".group-search__result");
    if (target.tagName != "P") return;

    const input = document.querySelector(".group-search__input");
    input.value = target.innerText;
    search.close();
  }

  searchGroup(e) {
    const value = e.target.value;
    const listOfGroups = this.getGroupList();

    const results = listOfGroups.filter((group) => {
      const query = value.toLowerCase();
      const guess = group.id;
      return guess.includes(query);
    });
    const search = document.querySelector(".group-search__result");
    search.innerHTML = "";
    results.forEach((result) => {
      const guess = createElement("p", "group-search__guess", result.title);
      search.append(guess);
    });
    search.show();
  }

  sendNewTask() {
    const taskNameValue = document.querySelector(
      '[data-type="taskName"]',
    ).value;
    const groupValue = document.querySelector('[data-type="groupName"]').value;
    const dueDateValue = document.querySelector('[data-type="dueDate"]').value
      ? document.querySelector('[data-type="dueDate"]').value
      : "";
    const dueTimeValue = document.querySelector('[data-type="dueTime"]').value
      ? document.querySelector('[data-type="dueTime"]').value
      : "";

    const priorityValue =
      document.querySelector('[data-type="priority"]:checked')?.value || "mid";

    if (taskNameValue.length < 1) {
      console.log("Ошибка! Укажите имя задачи");
      return;
    }
    const taskData = {
      taskName: taskNameValue,
      // group: document.querySelector('[data-type="group"]').value,
      group: groupValue,
      dueDate: dueDateValue,
      dueTime: dueTimeValue,
      priority: priorityValue,
    };

    if (this.task) {
      this.onUpdate(this.task.id, taskData);
    } else {
      this.onSaveNewTask(taskData);
    }

    // console.log(inputs);
    // if (this.task) {
    //   inputs.forEach((input) => {
    //     const type = input.dataset.type;
    //     const value = input.value;
    //     console.log(type);
    //     console.log(value);
    //     if (typeof this.onUpdate === "function") {
    //       console.log(this.task.id);
    //       this.onUpdate(this.task.id, { type, value });
    //     }
    //     flags.forEach((flag) => {
    //       if (flag.checked) {
    //         const type = flag.dataset.type;
    //         const value = flag.value;
    //         this.onUpdate(this.task.id, { type, value });
    //       }
    //     });
    //     return {
    //       id: this.task.id,
    //       type: value,
    //     };
    //   });
    // } else {
    //   let task = {}
    //   inputs.forEach((input) => {

    //   });

    //   }
  }
}
