import { constructFrom, format } from "date-fns";
export class TaskSorter {
  constructor() {
    this.section = "";
    this.array = [];
  }
  sortTasks(taskArray, section) {
    this.array = [...taskArray];
    this.section = section;
    switch (this.section) {
      case "today": {
        const today = format(new Date(), "yyyy-MM-dd");
        this.array = this.array.filter(
          (task) => task.dueDate === today && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "upcoming": {
        const today = new Date();

        const nextDay = format(
          today.setDate(today.getDate() + 1),
          "yyyy-MM-dd",
        );
        this.array = this.array.filter(
          (task) => task.dueDate === nextDay && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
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
          (task) => !task.dueTime && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "someday": {
        this.array = this.array.filter(
          (task) => !task.dueDate && !task.completed,
        );

        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
      case "completed": {
        this.array = this.array.filter((task) => task.completed);
        this.array.sort((a, b) => b.order - b.order);
        console.log(this.array);
        break;
      }
    }
    return this.array;
  }
}
