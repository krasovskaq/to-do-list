import { th } from "date-fns/locale";
import { createElement } from "../utils/helper";
import { format, isValid } from "date-fns";
export class TimeWidget {
  constructor({ container }) {
    this.container = container;
    this.timeWidget = createElement("dialog", "time-widget");
    this.timeContainer = createElement("div", "time-widget__container");
    this.hourInput = createElement("input", "time-widget__input");
    this.colon = createElement("span", "time-widget__separator", ":");
    this.minInput = createElement("input", "time-widget__input");

    this.task;
    this.time;
    this.widgetPlace;
  }

  init() {
    this.hourInput.maxLength = "2";
    this.minInput.maxLength = "2";

    this.hourInput.addEventListener("input", (e) => {
      this.blockCharacters(e, "hour");
    });
    this.minInput.addEventListener("input", (e) =>
      this.blockCharacters(e, "min"),
    );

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
    this.task = task;

    const time = this.time
      ? this.time
      : this.task.dueTime || format(new Date(), "H:mm");

    console.log(this.time);
    this.setCurrentTime(time);
    this.putTimeInWidget();
    this.timeWidget.show();
  }

  closeWidget() {
    this.setCurrentTime(null);
    if (this.timeWidget.open) {
      this.changeTimeInput();
    }

    this.timeWidget.close();
  }

  putTimeInWidget() {
    this.hourInput.value = this.time.slice(0, -3);
    this.minInput.value = this.time.slice(3, 5);
  }

  setCurrentTime(time) {
    this.time = time;
    console.log(this.time);
  }

  blockCharacters(e, type) {
    let value = e.target.value.replace(/[^\d:]/g, "");

    if (type === "hour") {
      if (value > 23) {
        value = value.slice(0, -1);
      }
    } else if (type === "min") {
      if (value > 59) {
        value = value.slice(0, -1);
      }
    } else {
      value = value.slice(0, -1);
    }
    e.target.value = value;

    this.changeTimeInput();
  }

  changeTimeInput() {
    const inputTime = document.querySelector(".edit-task__task-input.dueTime");
    inputTime.value = `${this.hourInput.value}:${this.minInput.value}`;
    this.setCurrentTime(`${this.hourInput.value}:${this.minInput.value}`);
  }
}
