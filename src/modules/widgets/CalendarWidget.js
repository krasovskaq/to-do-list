import { createElement } from "../utils/helper";
import {
  getYear,
  getMonth,
  getDate,
  subMonths,
  addMonths,
  addDays,
  startOfWeek,
  isValid,
} from "date-fns";
import format from "date-fns/format";

import { es, eu, enUS } from "date-fns/locale";
export class CalendarWidget {
  constructor({ container, onOpen }) {
    this.container = container;
    this.input;
    this.inputName = ".edit-task__task-input.dueDate";
    this.widgetPlace;
    this.task;
    this.newDate;
    this.currentDate;
    this.day;
    this.month = getMonth(new Date());
    this.monthName = format(new Date(), "MMM");
    this.year = getYear(new Date());
    this.activeDay;
    this.isOpen = false;
    this.onOpen = onOpen;
    this.calendar = createElement("dialog", "calendar");
    this.title = createElement(
      "h3",
      "calendar__month",
      this.monthName + " " + this.year,
    );

    this.nav = createElement("div", "calendar__nav");

    this.weekPanel = createElement("div", "calendar__weekdays");
    this.daysDiv = createElement("div", "calendar__days");
    this.button = [
      {
        tag: "button",
        cls: "calendar__nav-button prev",
        text: `<svg class="calendar__svg-icon"><use href="#icon-chevron-left" data-type="selector" data-icon="plus"></use></svg>`,
        type: "prev",
      },
      {
        tag: "button",
        cls: "calendar__nav-button next",
        text: `<svg class="calendar__svg-icon"><use href="#icon-chevron-right" data-type="selector" data-icon="plus"></use></svg>`,
        type: "next",
      },
    ];
  }

  // INIT

  init() {
    this.createWidget();
    this.widgetPlace = document.querySelector(".edit-task__form");
    if (this.widgetPlace) this.widgetPlace.append(this.calendar);
  }
  openWidget(task) {
    const widgetPlace = this.container.querySelector(
      ".edit-task__calendar-place",
    );
    this.widgetPlace.append(this.calendar);
    if (!this.task) {
      this.task = task;
    }
    this.renderDays();
    this.renderMonth();
    this.calendar.show();
  }

  closeWidget() {
    this.calendar.close();
  }

  createWeek() {
    const baseMonday = new Date(1970, 0, 5, 12, 0, 0);
    for (let i = 0; i < 7; i++) {
      const weekday = addDays(baseMonday, i);
      const weekdayName = format(weekday, "EEEEEE", { locale: enUS });
      const span = createElement("span", "calendar__weekday", weekdayName);
      this.weekPanel.append(span);
    }
  }

  createWidget() {
    this.button.forEach((buttonEl) => {
      const button = createElement(buttonEl.tag, buttonEl.cls, buttonEl.text);
      button.type = "button";
      button.addEventListener("click", () => this.toggleMonth(buttonEl.type));
      this.nav.append(button);
    });
    this.input = document.querySelector(`${this.inputName}`);

    this.getCurrentDate();

    this.createWeek();

    this.calendar.append(
      this.title,
      this.nav,

      this.weekPanel,
      this.daysDiv,
    );
  }

  // RENDER
  renderMonth() {
    this.title.innerText = this.monthName + " " + this.year;
  }

  renderDays() {
    const daysGrid = this.getDays();
    const currentDate = this.currentDate;
    this.daysDiv.innerHTML = "";
    daysGrid.forEach((grid) => {
      const span = createElement("span", "calendar__day", grid.day);

      if (grid.type === "prev" || grid.type === "next") {
        span.classList.add(`${grid.type}`);
      }

      if (
        grid.day === getDate(this.task?.dueDate) &&
        getMonth(grid.dateObj) === getMonth(this.task.dueDate) &&
        getYear(grid.dateObj) === getYear(this.task.dueDate)
      ) {
        this.selectTodayDay(span);
      } else if (
        !this.task?.dueDate &&
        grid.day === getDate(new Date()) &&
        getMonth(grid.dateObj) === getMonth(new Date()) &&
        getYear(grid.dateObj) === getYear(new Date())
      ) {
        this.selectTodayDay(span);
      }
      span.addEventListener("click", (e) => {
        console.log(e.target);
        this.onDayClick(span);
        this.setNewDate(grid.dateObj);
        this.renderDateInput(grid.dateObj);
      });
      this.daysDiv.append(span);
    });
  }

  renderDateInput(date) {
    const newDate = format(date, "y-MM-dd");

    this.input.value = newDate;

    setTimeout(() => this.closeWidget(), 300);
  }

  generateDaysDOM() {
    const oldDays = document.querySelector(".calendar__days");
    const newDays = this.renderDays();
    oldDays.replaceWith(newDays);
  }

  toggleMonth(button) {
    if (button === "prev") {
      const date = subMonths(new Date(this.year, this.month), 1);

      this.month = getMonth(date);
      this.year = getYear(date);

      this.monthName = format(date, "MMM", { locale: enUS });
      this.currentDate = date;
    } else {
      const date = addMonths(new Date(this.year, this.month), 1);

      this.month = getMonth(date);
      this.year = getYear(date);

      this.monthName = format(date, "MMM", { locale: enUS });
      this.currentDate = date;
    }
    this.renderMonth();
    this.renderDays();
  }

  // setNewDate(dateObj) {
  //   this.newDate = dateObj;
  //   this.today = getDate(dateObj);
  //   this.month = getMonth(dateObj);
  //   this.monthName = format(dateObj, "MMM", { locale: enUS });
  //   this.year = getYear(dateObj);
  // }
  setNewDate(dateObj) {
    this.task.dueDate = dateObj;
    this.today = getDate(dateObj);
    this.month = getMonth(dateObj);
    this.monthName = format(dateObj, "MMM", { locale: enUS });
    this.year = getYear(dateObj);
  }

  clearDate() {
    this.task.dueDate = null;
  }
  setActiveDay(day) {
    this.activeDay = day;
  }
  changeActiveDayClass() {
    if (!this.activeDay) return;
    this.activeDay.classList.toggle("calendar__days--active");
  }

  getDays() {
    const firstDayOfMonth = new Date(this.year, this.month, 1, 0, 0, 0);
    const nativeDay = firstDayOfMonth.getDay();

    const startDate = startOfWeek(firstDayOfMonth, { weekStartsOn: 1 });

    const gridCells = [];
    for (let i = 0; i < 42; i++) {
      const currentDay = addDays(startDate, i);

      let type = "current";
      if (currentDay.getMonth() < this.month) type = "prev";
      if (currentDay.getMonth() > this.month) type = "next";

      if (currentDay.getFullYear() < this.year) type = "prev";
      if (currentDay.getFullYear() > this.year) type = "next";

      gridCells.push({
        day: currentDay.getDate(),
        dateObj: currentDay,
        type: type,
      });
    }

    return gridCells;
  }

  getCurrentDate() {
    if (isValid(this.currentDate)) return;
    if (this.task?.dueDate) {
      this.month = getMonth(this.task.dueDate);
      this.year = getYear(this.task.dueDate);
      this.monthName = format(this.task.dueDate, "MMM", {
        locale: enUS,
      });
      this.today = getDate(this.task?.dueDate);
    } else {
      const today = new Date();
      this.month = getMonth(today);
      this.year = getYear(today);
      this.monthName = format(today, "MMM", {
        locale: enUS,
      });
      this.today = getDate(today);
    }
  }
  //  ON EVENT
  onDayClick(target) {
    target.classList.add("calendar__days--active");
  }

  onEditDate() {
    const newDate = new Date(this.year, this.month);
  }

  onClickOutside(e) {
    const target = e.target;
    if (target.tagName !== this.calendar) {
      this.closeWidget();
    }
  }

  selectTodayDay(span) {
    span.classList.add("calendar__days--today");
  }
}
