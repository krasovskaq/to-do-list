import { th } from "date-fns/locale";
import { createElement } from "../utils/helper";
import { format, isValid, max } from "date-fns";
export class TimeWidget {
  constructor({ container }) {
    this.container = container;
    this.timeWidget = createElement("dialog", "time-widget");
    this.timeContainer = createElement("div", "time-widget__container");
    this.hourInput = createElement("input", "time-widget__input");
    this.colon = createElement("span", "time-widget__separator", ":");
    this.minInput = createElement("input", "time-widget__input");

    this.taskName;
    this.time;
    this.widgetPlace;
  }

  init() {
    this.hourInput.maxLength = "2";
    this.minInput.maxLength = "2";

    this.hourInput.inputMode = "numeric";
    this.hourInput.inputMode = "numeric";
    this.hourInput.addEventListener("input", (e) => {
      this.blockCharacters(e, "hour", 23);
    });
    this.hourInput.addEventListener("blur", (e) => {
      this.padTimeBlur(e);
    });
    this.minInput.addEventListener("input", (e) =>
      this.blockCharacters(e, "min", 59),
    );
    this.minInput.addEventListener("blur", (e) => {
      this.padTimeBlur(e);
    });
    this.hourInput.addEventListener("change", (e) => {
      this.changeTimeInput();
    });

    this.minInput.addEventListener("change", (e) => this.changeTimeInput());
    this.timeContainer.append(this.hourInput, this.colon, this.minInput);
    this.timeWidget.append(this.timeContainer);

    this.widgetPlace = document.querySelector(".edit-task__form");
    if (this.widgetPlace) this.widgetPlace.append(this.timeWidget);
  }

  openWidget(task) {
    if (task) {
      if (task.taskName !== this.taskName) {
        this.taskName = task.taskName;
        this.setCurrentTime(task.dueTime);
      }
    } else {
      this.setCurrentTime();
    }

    this.putTimeInWidget();
    this.changeTimeInput();

    this.timeWidget.show();
    this.hourInput.focus();
  }

  closeWidget() {
    console.log(this.hourInput.value);
    console.log(this.minInput.value);
    this.time = this.hourInput.value + ":" + this.minInput.value;
    this.timeWidget.close();
  }

  putTimeInWidget() {
    console.log(this.time);
    this.hourInput.value = this.time.slice(0, -3);
    this.minInput.value = this.time.slice(3, 5);
  }

  setCurrentTime(time) {
    if (!time) {
      this.time = format(new Date(), "HH:00");
    } else {
      this.time = time;
    }
  }

  blockCharacters(e, type, maxVal) {
    let value = e.target.value.replace(/[^\d:]/g, "");

    if (value > maxVal) {
      e.target.value = maxVal;
    }

    if (type === "hour" && value.length === 2) {
      this.hourInput.blur();
      this.minInput.focus();
    }

    this.changeTimeInput();
  }

  padTimeBlur(e) {
    const value = e.target.value.trim();
    if (value !== "") {
      e.target.value = value.padStart(2, "0");
    }
  }
  changeTimeInput() {
    const inputTime = document.querySelector(".edit-task__task-input.dueTime");
    inputTime.value = `${this.hourInput.value}:${this.minInput.value}`;
    this.setCurrentTime(`${this.hourInput.value}:${this.minInput.value}`);
  }
}
