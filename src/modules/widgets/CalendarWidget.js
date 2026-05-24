import { createElement } from "../utils/helper";
import {
  parseISO,
  format,
  getYear,
  getMonth,
  getDate,
  addYears,
  formatWithOptions,
} from "date-fns/fp";
import { es, eu } from "date-fns/locale";
export class CalendarWidget {
  constructor({ container, onOpen }) {
    this.container = container;
    this.task;
    this.month;
    this.year;
    this.isOpen = false;
    this.onOpen = onOpen;
    this.calendar = null;
    this.calendarWidgetList = [
      {
        tag: "div",
        cls: "calendar",
        type: "calendar",
      },
      {
        tag: "h3",
        cls: "calendar__month",
        type: "title",
      },
      {
        tag: "div",
        cls: "calendar__nav",
        type: "nav",
      },
      {
        tag: "div",
        cls: "calendar__days",
        type: "days",
      },
    ];

    this.button = [
      {
        tag: "button",
        cls: "calendar__nav-button prev",
      },
      {
        tag: "button",
        cls: "calendar__nab-button next",
      },
    ];
  }

  getMonth() {
    const currentMonth = this.task.dueDate;
    console.log(currentMonth);
    const dateObj = parseISO(currentMonth, { options: eu });
    console.log(dateObj);
    this.month = getMonth(dateObj);
    this.year = getYear(dateObj);
    console.log(this.month);
    const monthName = format(currentMonth, "MMM");
    console.log(monthName);
    const fullMName = monthName.slice(0, 1).toUpperCase() + monthName.slice(1);
    return fullMName;
  }

  getDays() {
    const todayDate = (new Date(this.year, this.month, 1).getDay() + 6) % 7;

    const daysInCurrentMonth = new Date(this.year, this.month + 1, 0).getDate();
    const daysInPrevMonth = new Date(this.year, this.month, 0).getDate();

    const gridCells = [];

    for (let i = todayDate - 1; i >= 0; i--) {
      gridCells.push({
        day: daysInPrevMonth - i,
        type: "prev",
      });
    }

    for (let i = 1; i <= daysInCurrentMonth; i++) {
      gridCells.push({
        day: i,
        type: "current",
      });
    }

    const nextMonthDaysNeeded = 42 - gridCells.length;
    for (let i = 1; i <= nextMonthDaysNeeded; i++) {
      gridCells.push({
        day: i,
        type: "next",
      });
    }

    console.log("Итоговая сетка календаря (42 дня):", gridCells);
    return gridCells;
  }
  createWidget(date) {
    this.isOpen = true;
    const widgetPlace = this.container.querySelector(
      ".edit-task__calendar-place",
    );
    const month = this.getMonth();
    const calendar = createElement("div", "calendar");
    const title = createElement("h3", "calendar__month", month);

    const nav = createElement("div", "calendar__nav");
    this.button.forEach((buttonEl) => {
      const button = createElement(buttonEl.tag, buttonEl.cls);
      button.type = "button";
      nav.append(button);
    });

    const daysGrid = this.getDays();
    const days = createElement("div", "calendar__days");
    daysGrid.forEach((grid) => {
      const span = createElement("span", "calendar__day");
      span.append(grid.day);
      days.append(span);
    });
    calendar.append(title, nav, days);
    widgetPlace.append(calendar);
  }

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
}
