import { parseISO, format } from "date-fns";
import { createElement } from "../../utils/helper.js";
export class EditTask {
  constructor(options = {}) {
    this.container = options.container;
    this.task = null;
    this.sectionName;
    this.handlers = {
      onSave: options.onSaveNewTask,
      onUpdate: options.onUpdate,
      onApply: options.onApply,
      getGroupList: options.getGroupList,
      openWidget: options.openWidget,
      closeWidget: options.closeWidget,
      onInputClear: options.onInputClear,
    };
  }

  // ==== INIT ====
  createModalContent() {
    this.formHeader.forEach((item) => {
      const elem = createElement(item.element, item.cls, "None");

      if (item.type === "close") {
        elem.type = "button";

        console.log(11111111111);
        elem.addEventListener("click", () => {
          const isCorrect = this.isTaskFormCorrect();
          if (isCorrect) {
            this.sendNewTask();
            this.handlers.onApply();
            setTimeout(() => this.hideModal(), 100);
          }
        });
      }
      if (item.type === "group") {
        elem.innerHTML = "";

        this.searchInput.placeholder = "Group";
        this.searchInput.dataset.type = "groupName";

        elem.append(this.searchInput, this.searchResult);
      }
      this.headerContainer.append(elem);
    });
    this.form.append(this.headerContainer);

    this.formList.forEach((item) => {
      const defaultText = item.type === "priority" ? "" : "None";
      const container = createElement("div", "edit-task__task-div");
      let elem = createElement(item.element, item.cls, defaultText);

      if (item.element === "input" && item.type !== "taskName") {
        elem.readOnly = true;
        const removeButton = createElement(
          "button",
          "edit-task__remove-button remove-button",
          `<svg class="edit-task__remove-icon"><use href="#icon-x" data-type="selector" data-icon="plus"></use></svg>`,
        );
        removeButton.type = "button";
        removeButton.dataset.input = item.type;
        removeButton.addEventListener("click", (e) => {
          this.clearInput(e);
        });
        container.append(removeButton);
      }

      if (item.type === "taskName") {
        elem.placeholder = "Task name";
      }
      if (item.type === "dueDate") {
        elem.dataset.widget = "calendar-widget";
        elem.placeholder = "Date";
      }
      if (item.type === "dueTime") {
        elem.dataset.widget = "time-widget";
        elem.placeholder = "Time";
      }

      if (item.type === "priority") {
        this.renderPriorities(elem);
      }
      if (item.type === "repeats") {
        this.renderRepeat(elem);
      }
      if (item.type === "description") {
        elem.placeholder = "Description";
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

  renderPriorities(elem) {
    const flags = elem;
    flags.innerHTML = "";
    console.log(elem);
    const flagsContainer = createElement("div", `priority-flags__wrapper`);
    const title = createElement("h3", "priority-flags__title", "Priority");
    flags.append(title);

    console.log(flags);
    for (let i = 0; i < 3; i++) {
      const label = createElement("label", "priority-flags__label");
      const flagIcon = createElement(
        "span",
        "priority-flags__icon",
        `<svg class="priority-flags__svg"><use href="#icon-flag-triangle-right" data-type="selector" data-icon="plus"></use></svg>`,
      );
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
      label.append(input, flagIcon, span);
      flagsContainer.append(label);
    }
    flags.append(flagsContainer);
  }

  renderRepeat(elem) {
    const repeat = elem;
    repeat.innerHTML = "";
    const title = createElement("h3", "repeat__title", "Repeat");
    const repeatContainer = createElement("div", "repeat__selector");
    const repeatOptions = createElement("dialog", "repeat__options");
    const repeatSelectedOption = createElement(
      "p",
      "repeat__selected-option",
      "Don't repeat",
    );
    repeatSelectedOption.dataset.repeatOption = "none";
    this.optionsList.forEach((option) => {
      const item = createElement("p", "repeat__option", option.value);
      item.addEventListener("click", () => {
        repeatSelectedOption.innerText = option.value;
        repeatSelectedOption.dataset.repeatOption = option.option;
      });
      repeatOptions.append(item);
    });
    repeatContainer.append(repeatSelectedOption, repeatOptions);

    repeat.append(title, repeatContainer);

    repeatContainer.addEventListener("click", () => {
      if (repeatOptions.hasAttribute("open")) {
        repeatOptions.close();
      } else {
        repeatOptions.show();
      }
    });
  }
  setRepeat(option) {
    console.log(option);
  }
  initElements() {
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
        text: () =>
          `<svg class="edit-task__close-icon"><use href="#icon-x" data-type="selector" data-icon="plus"></use></svg>`,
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
        element: "div",
        type: "priority",
        cls: "edit-task__priority-flags priority-flags",
      },
      {
        element: "div",
        type: "repeats",
        cls: "edit-task__repeat-task",
      },
      {
        element: "textarea",
        type: "description",
        cls: `edit-task__task-desc description`,
        text: () => (this.task?.description ? this.task.description : null),
      },
    ];

    this.optionsList = [
      {
        option: "none",
        value: "Don't repeat",
      },
      {
        option: "daily",
        value: "Daily",
      },
      {
        option: "weekly",
        value: "Weekly",
      },
      {
        option: "monthly",
        value: "Monthly",
      },
      {
        option: "yearly",
        value: "Yearly",
      },
    ];

    this.priority = [
      { value: "low", text: "Low" },
      { value: "mid", text: "Mid" },
      { value: "high", text: "High" },
    ];
    this.dialog = createElement("div", "edit-task");
    this.form = createElement("form", "edit-task__form");
    this.headerContainer = createElement("div", "edit-task__header");
    this.searchResult = createElement("dialog", "group-search__result");
    this.searchInput = createElement("input", "group-search__input");
    this.dialog.append(this.form);
    this.container.append(this.dialog);
  }
  initEvents() {
    this.searchInput.addEventListener("input", (e) => this.searchGroup(e));
    this.searchInput.addEventListener("keydown", (e) =>
      this.autoSelectGroup(e),
    );

    this.searchResult.addEventListener("click", (e) => this.selectGroup(e));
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
        this.handlers.openWidget("calendar-widget", this.task);
        this.handlers.closeWidget("time-widget");
      } else if (isTimeClick) {
        this.handlers.openWidget("time-widget", this.task);
        this.handlers.closeWidget("calendar-widget");
      } else {
        this.handlers.closeWidget();
      }
    });
  }

  init() {
    this.initElements();
    this.initEvents();
    this.createModalContent();
  }

  // ==== EDITOR ====
  showModal({ task: task, section: section }) {
    if (task) {
      if (this.task) {
        this.sendNewTask();
      }

      this.task = task;
    } else {
      this.task = null;
    }

    if (section && section !== "section") {
      this.sectionName = section;
    } else {
      this.sectionName = null;
    }
    this.putTaskInForm();
    this.dialog.classList.add("edit-task--opened");
  }

  hideModal() {
    this.task = null;

    this.dialog.classList.remove("edit-task--opened");
    this.searchResult.close();
  }

  putTaskInForm() {
    this.formHeader.forEach((elem) => {
      const arrayOfClass = elem.cls.split(" ").join(".");
      const element = document.querySelector(`.${arrayOfClass}`);
      console.log(element);

      if (elem.text) {
        element.innerText = "";
        element.innerHTML = elem.text();
      }

      if (elem.type === "group") {
        console.log(arrayOfClass);
        console.log(element);
        const child = element.querySelector("input");

        child.value = this.task?.group ?? this.sectionName;
      }
    });

    this.formList.forEach((elem) => {
      const classOfEl = elem.cls.split(" ").join(".");

      const element = document.querySelector(`.${classOfEl}`);

      if (elem.type === "repeats") {
        const taskOption = document.querySelector(".repeat__selected-option");

        const optionValue = this.optionsList.find(
          (option) => option.option === this.task?.isRepeated,
        );
        console.log("is repeated " + this.task?.isRepeated);
        console.log("option val " + optionValue.value);
        taskOption.innerText = optionValue.value;
        taskOption.dataset.repeatOption = this.task?.isRepeated || "none";
      }
      if (elem.element === "div") {
        return;
      } else {
        element.value = elem.text();
      }

      const flags = document.querySelectorAll(".priority-flags__input");
      flags.forEach((flag) => {
        if (this.task?.priority === flag.value) {
          flag.checked = true;
        } else {
          if (flag.value === "mid") {
            flag.checked = "true";
          }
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

  clearInput(e) {
    const target = e.target.closest("button");
    const item = document.querySelector(`.${target.dataset.input}`);
    this.handlers.onInputClear(target.dataset.input);
    item.value = "";
    console.log(target.dataset.type);
  }

  // ==== GROUP SEARCH ====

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
    const listOfGroups = this.handlers.getGroupList();

    const results = listOfGroups.filter((group) => {
      const query = value.toLowerCase();
      const guess = group.id;
      return guess.includes(query);
    });
    const search = document.querySelector(".group-search__result");

    if (results.length > 0) {
      search.innerHTML = "";
      results.forEach((result) => {
        const guess = createElement("p", "group-search__guess", result.title);
        search.append(guess);
      });
      search.show();
    } else {
      search.close();
    }

    this.searchInput.focus();
  }

  // ==== TASK UPDATE ====
  sendNewTask() {
    const taskNameValue = document.querySelector(
      '[data-type="taskName"]',
    ).value;
    const groupList = this.handlers.getGroupList();
    const matchedGroup = document.querySelector(
      '[data-type="groupName"]',
    ).value;

    const groupValue = matchedGroup ?? this.task?.group;
    console.log("Группа " + groupValue);
    const dueDateValue = document.querySelector('[data-type="dueDate"]').value
      ? document.querySelector('[data-type="dueDate"]').value
      : "";
    const dueTimeValue = document.querySelector('[data-type="dueTime"]').value
      ? document.querySelector('[data-type="dueTime"]').value
      : "";

    const priorityValue =
      document.querySelector('[data-type="priority"]:checked')?.value || "mid";

    const repeatValue = document.querySelector("[data-repeat-option]").dataset
      .repeatOption;
    console.log(repeatValue);

    if (taskNameValue.length < 1) {
      console.log("Ошибка! Укажите имя задачи");
      return;
    }
    const taskData = {
      taskName: taskNameValue,
      group: String(groupValue).trim(),
      dueDate: dueDateValue,
      dueTime: dueTimeValue,
      priority: priorityValue,
      isRepeated: repeatValue,
    };
    console.log(taskData);

    if (this.task) {
      this.handlers.onUpdate(this.task.id, taskData);
    } else {
      this.handlers.onSave(taskData);
    }
    this.handlers.onApply();
  }
}
