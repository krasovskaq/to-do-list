import { createElement } from "../utils/helper";
import {
  parseISO,
  getYear,
  getMonth,
  getDate,
  addYears,
  subMonths,
  addMonths,
  getDay,
  formatWithOptions,
  startOfWeek,
  startOfMonth,
  addDays,
  isValid,
  setDate,
  getDaysInMonth,
  isThursday,
} from "date-fns";
import format from "date-fns/format";

import { es, eu, enUS } from "date-fns/locale";
export class CalendarWidget {
  constructor({ container, onOpen }) {
    this.container = container;
    this.input;
    this.inputName = ".edit-task__task-input.dueDate";
    this.task;
    this.newDate;
    this.day;
    this.month;
    this.monthName;
    this.year;
    this.activeDay;
    this.isOpen = false;
    this.onOpen = onOpen;

    this.calendar = null;

    this.button = [
      {
        tag: "button",
        cls: "calendar__nav-button prev",
        text: "<",
        type: "prev",
      },
      {
        tag: "button",
        cls: "calendar__nav-button next",
        text: ">",
        type: "next",
      },
    ];
  }

  // INIT

  openWidget(task) {
    this.task = task;
    if (this.isOpen) return;
    console.log(this.isOpen);
    this.createWidget();
  }

  closeWidget() {
    this.calendar.remove();
    this.isOpen = false;
  }
  createWeek() {
    const weekPanel = createElement("div", "calendar__weekdays");

    const baseMonday = new Date(1970, 0, 5, 12, 0, 0);
    for (let i = 0; i < 7; i++) {
      const weekday = addDays(baseMonday, i);
      const weekdayName = format(weekday, "EEEEEE", { locale: enUS });
      const span = createElement("span", "calendar__weekday", weekdayName);
      weekPanel.append(span);
    }
    return weekPanel;
  }

  createWidget(date) {
    this.isOpen = true;

    this.input = document.querySelector(`${this.inputName}`);

    const widgetPlace = this.container.querySelector(
      ".edit-task__calendar-place",
    );

    this.getCurrentDate();

    this.calendar = createElement("div", "calendar");

    const title = this.renderMonth();
    const year = this.renderYear();

    const nav = createElement("div", "calendar__nav");

    this.button.forEach((buttonEl) => {
      const button = createElement(buttonEl.tag, buttonEl.cls, buttonEl.text);
      button.type = "button";
      button.addEventListener("click", () => this.toggleMonth(buttonEl.type));
      nav.append(button);
    });

    const weekPanel = this.createWeek();
    const daysDiv = this.renderDays();

    this.calendar.append(title, nav, year, weekPanel, daysDiv);
    widgetPlace.append(this.calendar);
  }

  // RENDER
  renderMonth() {
    return createElement("h3", "calendar__month", this.monthName);
  }
  renderYear() {
    return createElement("h3", "calendar__month", this.year);
  }
  renderDays() {
    const daysGrid = this.getDays();
    const daysDiv = createElement("div", "calendar__days");

    daysGrid.forEach((grid) => {
      const span = createElement("span", "calendar__day", grid.day);

      if (grid.type === "prev" || grid.type === "next") {
        span.classList.add(`${grid.type}`);
      }

      if (
        grid.day === this.today &&
        getMonth(grid.dateObj) === getMonth(this.task.dueDate)
      ) {
        this.onDayClick(span);
      }
      span.addEventListener("click", (e) => {
        this.onDayClick(e.target);
        this.setNewDate(grid.dateObj);
        this.renderDateInput(grid.dateObj);
      });
      daysDiv.append(span);
    });
    return daysDiv;
  }

  renderDateInput(date) {
    const newDate = format(date, "y-MM-dd");
    console.log(this.input);
    this.input.value = newDate;
    const event = new Event("change", { bubbles: true });
    this.input.dispatchEvent(event);
    this.closeWidget();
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
      this.createWidget();
    } else {
      const date = addMonths(new Date(this.year, this.month), 1);

      this.month = getMonth(date);
      this.year = getYear(date);

      this.monthName = format(date, "MMM", { locale: enUS });
      this.createWidget();
    }
  }

  setNewDate(dateObj) {
    this.newDate = dateObj;
    this.today = getDate(dateObj);
    this.month = getMonth(dateObj);
    this.year = getYear(dateObj);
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
    console.log(nativeDay);
    console.log(this.year, this.month);
    console.log(firstDayOfMonth);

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
    console.log(gridCells);
    return gridCells;
  }

  getCurrentDate() {
    if (isValid(this.newDate)) return;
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
    // if (this.task?.dueDate) {
    // this.month = getMonth(this.task.dueDate);
    //       this.year = getYear(this.task.dueDate);
    //       this.monthName = format(this.task.dueDate, "MMM", {
    //         locale: enUS,
    //       });
    //       this.today = getDate(this.task?.dueDate);
    // } else {
    //   const today = new Date();
    //   this.month = getMonth(today);
    //   this.year = getYear(today);
    //   this.monthName = format(today, "MMM", {
    //     locale: enUS,
    //   });
    //   this.today = getDate(today);
    // }
  }
  //  ON EVENT
  onDayClick(target) {
    this.changeActiveDayClass();
    this.setActiveDay(target);
    this.changeActiveDayClass();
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
}
