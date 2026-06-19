import { constructFrom, format, parseISO, isValid } from "date-fns";
export class TaskSorter {
  constructor() {
    this.section = "";
    this.query;
    this.array = [];
  }

  searchTasks(query, taskArray) {
    console.log(taskArray);
    if (!query) return [];
    this.query = query;
    console.log(query);
    this.array = [...taskArray];
    console.log(this.array);
    this.array = this.array.filter((task) => {
      const queryLower = this.query.toLowerCase();
      const taskName = task.taskName.toLowerCase();
      console.log(query);
      return taskName.includes(queryLower);
    });
    console.log(this.array);
    return this.array;
  }
  sortTasks(taskArray, section) {
    this.array = [...taskArray];
    this.section = section;
    switch (this.section) {
      case "today": {
        const today = format(new Date(), "yyyy-MM-dd");

        this.array = this.array.filter((task) => {
          if (!task.dueDate) return false;

          const dataObj = parseISO(task.dueDate);

          if (!isValid(dataObj)) {
            console.warn(`Task id-${task.id} isInvalid!`, task.dueDate);
            return false;
          }

          const taskDate = format(dataObj, "yyyy-MM-dd");
          return taskDate === today && !task.completed;
        });

        this.array.sort((a, b) => b.order - a.order);
        break;
      }
      case "upcoming": {
        const today = format(new Date(), "yyyy-MM-dd");

        this.array = this.array.filter((task) => {
          if (!task.dueDate) return false;
          const dataObj = parseISO(task.dueDate);
          if (!isValid(dataObj)) {
            console.warn(`Task id-${task.id} isInvalid!`, task.dueDate);
            return false;
          }

          const taskDate = format(dataObj, "yyyy-MM-dd");

          return taskDate > today && !task.completed;
        });

        this.array.sort((a, b) => a.order - b.order);
        console.log(this.array);
        break;
      }
      case "anytime": {
        const today = new Date();

        const nextDay = format(
          today.setDate(today.getDate() + 1),
          "yyyy-MM-dd",
        );
        this.array = this.array.filter(
          (task) =>
            (!task.dueTime || !task.dueDate) &&
            !task.completed &&
            task.priority !== "low",
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "someday": {
        this.array = this.array.filter(
          (task) =>
            (!task.dueDate || !task.dueTime) &&
            !task.completed &&
            task.priority === "low",
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "completed": {
        this.array = this.array.filter((task) => task.completed);
        this.array.sort((a, b) => a.order - b.order);
        console.log(this.array);
        break;
      }
      case "overdue": {
        const today = format(new Date(), "yyyy-MM-dd");
        this.array = this.array.filter((task) => {
          if (!task.dueDate) return false;
          const dataObj = parseISO(task.dueDate);
          if (!isValid(dataObj)) {
            console.warn(`Task id-${task.id} isInvalid!`, task.dueDate);
            return false;
          }

          const taskDate = format(dataObj, "yyyy-MM-dd");
          return taskDate < today && !task.completed;
        });

        this.array.sort((a, b) => a.order - b.order);

        break;
      }
      case "search": {
        return this.searchTasks(this.query, this.array);
      }
      default: {
        console.log(section);
        this.array = this.array.filter(
          (task) => task.group.toLowerCase() === section.toLowerCase(),
        );
        console.log(this.array);
        break;
      }
    }
    return this.array;
  }
}
