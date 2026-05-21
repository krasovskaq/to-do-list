import { Navigation } from "./modules/components/navigation/Navigation.js";
import { TaskManager, TaskCreator } from "./modules/core/TaskManager.js";
import { TaskSorter } from "./modules/core/TaskSorter.js";
import { TaskListViewer } from "./modules/components/tasks/TaskListViewer.js";
import { EditTask } from "./modules/components/tasks/EditTask.js";
import "./styles/layout.css";
import "./styles/nav.css";
import "./styles/tasks.css";
import "./styles/form-edit.css";
class AppController {
  constructor() {
    this.container = document.querySelector(`.main`);
    this.section = "today";
    this.taskManager = new TaskManager();
    this.taskSorter = new TaskSorter();
    this.navigation = new Navigation("nav", (section) =>
      this.handleSectionChange(section),
    );
    this.taskEditor = new EditTask({
      container: this.container,
      onUpdate: (taskId, { type, value }) => {
        const updatedField = { [type]: value };
        this.taskManager.editTask(taskId, updatedField);

        const newArray = this.taskManager.getTasks();
        const sortedTask = this.taskSorter.sortTasks(newArray, this.section);
        this.viewer.render(sortedTask, this.section);
      },
    });
    this.viewer = new TaskListViewer({
      onEdit: (task) => {
        this.taskEditor.showModal(task);
      },
      onSort: (listOfTask, section) => {
        const sortedArray = this.taskSorter.sortTasks(
          this.viewer.listOfTask,
          this.section,
        );

        this.viewer.render(sortedArray, this.section);
      },
    });

    this.taskManager.addTask(
      "task",
      "Купить хлеб",
      "Мое",
      "2026-04-20",
      "2",
      "low",
      this.taskManager.tasks.length,
    );

    this.taskManager.addTask(
      "task",
      "Завершить приложение",
      "Работа",
      "2026-05-21",
      "2",
      "hight",
      this.taskManager.tasks.length,
    );

    this.taskManager.addTask(
      "task",
      "Попить кофе с Машей",
      "Мое",
      "2026-05-21",
      "14:00",
      "mid",
      this.taskManager.tasks.length,
    );
  }

  init() {
    this.navigation.render();
  }

  handleSectionChange(section) {
    this.section = section.id;
    const sortedTask = this.taskSorter.sortTasks(
      this.taskManager.tasks,
      this.section,
    );

    this.viewer.render(sortedTask, this.section);
    console.log(`Пользователь выбрал ${this.section}`);
    // taskListViewer.render(sectionTasks, currentSection);
  }

  // this/taskManager.addTask(
  //   "task",
  //   "Сделать презентацию по экологии",
  //   "Мое",
  //   "2026-05-20",
  //   "",
  //   "2",
  //   "mid",
  //   taskManager.tasks.length,
  // );

  // taskManager.addTask(
  //   "task",
  //   "Позаниматься йогой 30 минут",
  //   "Мое",
  //   "",
  //   "",
  //   "2",
  //   "mid",
  //   taskManager.tasks.length,
  // );

  // taskListViewer.render(taskManager.tasks);
}

const app = new AppController();
app.init();
