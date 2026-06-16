import { Navigation } from "./modules/components/navigation/Navigation.js";
import { TaskManager, TaskCreator } from "./modules/core/TaskManager.js";
import { TaskSorter } from "./modules/core/TaskSorter.js";
import { TaskListViewer } from "./modules/components/tasks/TaskListViewer.js";
import { EditTask } from "./modules/components/tasks/EditTask.js";
import { CalendarWidget } from "./modules/widgets/CalendarWidget.js";
import { TimeWidget } from "./modules/widgets/TimeWidget.js";
import "./styles/fonts.css";
import "./styles/layout.css";
import "./styles/nav.css";
import "./styles/tasks.css";
import "./styles/form-edit.css";
import "./styles/calendar.css";
import "./styles/time-widget.css";
import "./styles/groups.css";
import { groupList } from "./modules/components/navigation/navigationData.js";

class AppController {
  constructor() {
    this.container = document.querySelector(`.main`);
    this.section = "today";
    this.title = "Today";
    this.taskManager = new TaskManager({
      onError: (errorType) => {
        this.navigation.showError(errorType);
      },
    });
    this.taskSorter = new TaskSorter();
    this.navigation = new Navigation({
      nav: "nav",
      onSectionSelect: (section) => this.handleSectionChange(section),
      getGroupList: () => this.taskManager.getGroupsList(),
      getUncompletedTasks: (groupId) =>
        this.taskManager.getUncompletedTasksCount(groupId),
      createGroup: (taskName, icon) => {
        console.log(icon);
        this.taskManager.addGroup(taskName, icon);
        this.navigation.renderGroupList();

        console.log(this.taskManager.getGroupsList());
      },
      onGroupDelete: (groupId) => {
        this.taskManager.removeGroup(groupId);
        this.navigation.renderGroupList();
      },
    });
    this.taskEditor = new EditTask({
      container: this.container,

      onSaveNewTask: (taskData) => {
        this.taskManager.addTaskUser(taskData);
      },
      onUpdate: (taskId, taskData) => {
        // const updatedField = { [type]: value };
        // this.taskManager.editTask(taskId, updatedField);
        this.taskManager.updateTask(taskId, taskData);
      },
      onApply: () => {
        const newArray = this.taskManager.getTasks();
        this.renderNewTaskList(newArray);
        // const sortedTask = this.taskSorter.sortTasks(newArray, this.section);
        // console.log(sortedTask);
        // this.viewer.render(sortedTask, this.section);
      },
      openWidget: (widget, task) => {
        console.log("open!");
        if (widget === "calendar-widget") this.calendarWidget.openWidget(task);
        if (widget === "time-widget") this.timeWidget.openWidget(task);
      },
      closeWidget: (widget) => {
        if (!widget) {
          this.calendarWidget.closeWidget();
          this.timeWidget.closeWidget();
        }
        if (widget === "calendar-widget") this.calendarWidget.closeWidget();
        if (widget === "time-widget") {
          this.timeWidget.closeWidget();
        }
      },
      onInputClear: (inputType) => {
        if (inputType === "dueDate") {
          this.calendarWidget.clearDate();
        } else {
          if (inputType === "dueTime") this.timeWidget.setCurrentTime();
        }
      },
      getGroupList: () => this.taskManager.getGroupsList(),
    });
    this.viewer = new TaskListViewer({
      getGroupList: () => {
        const groups = this.taskManager.getGroupsList();

        const groupsList = groups.map((group) => {
          return group.id;
        });

        return groupsList;
      },
      onTaskDelete: (task) => {
        this.taskManager.removeTask(task);
        this.renderNewTaskList(this.taskManager.tasks);
      },
      onEdit: (task) => {
        this.taskEditor.showModal(task);
      },
      onSort: () => {
        this.renderNewTaskList(this.viewer.listOfTask);
      },
      onSearch: (query) => {
        const sortedArray = this.taskSorter.searchTasks(
          query,
          this.taskManager.getTasks(),
        );
        this.viewer.render(sortedArray, this.section, this.title);
      },
      onTaskComplete: (task, isCompleted) => {
        this.taskManager.completeTask(task, isCompleted);
      },

      sectionName: this.section,
    });

    this.calendarWidget = new CalendarWidget({
      container: this.container,
      onOpen: () => this.calendarWidget.openWidget(),
    });

    this.timeWidget = new TimeWidget({
      container: this.container,
    });

    this.taskManager.addTaskUser({
      taskName: "Купить хлеб",
      group: "Мое",
      date: new Date(2026, 5, 4, 17, 40, 0),
      time: "2",
    });

    this.taskManager.addTaskUser({
      taskName: "Завершить приложение",
      group: "Работа",
      date: new Date(2026, 5, 3, 17, 40, 0),
      time: "2",
      priority: "high",
    });

    this.taskManager.addTaskUser({
      taskName: "Попить кофе с Машей",
      group: "Мое",
      date: 11111,
      time: "14:00",
      priority: "mid",
    });

    this.taskManager.addTaskUser({
      taskName: "Сделать презентацию по экологии",
      group: "Мое",
      date: new Date(2026, 5, 10, 17, 40),
      time: "17:40",
      priority: "mid",
    });

    this.taskManager.addTaskUser({
      taskName: "Позаниматься йогой 30 минут",
      group: "Мое",
      time: "14:00",
      priority: "mid",
    });
    this.taskManager.addTaskUser({
      taskName: "Позаниматься йогой 20 минут",
      group: "Мое",
      date: new Date(2026, 5, 15, 17, 40),
      time: "14:00",
      priority: "mid",
      isRepeated: "daily",
      completed: false,
    });
  }

  init() {
    this.taskManager.optimizeRecurrence();
    const newArray = this.taskManager.getTasks();
    const sortedTask = this.taskSorter.sortTasks(newArray, this.section);
    this.navigation.init();
    this.viewer.init(sortedTask);
    this.taskEditor.init();
    this.taskManager.getTaskManager();
    this.calendarWidget.init();
    this.timeWidget.init();
  }

  handleSectionChange(section) {
    console.log(section);
    if (!section) return;
    this.section = section.id;
    this.title = section.title;
    this.renderNewTaskList(this.taskManager.tasks);
    // const sortedTask = this.taskSorter.sortTasks(
    //   this.taskManager.tasks,
    //   this.section,
    // );

    // this.viewer.render(sortedTask, this.section);
    console.log(`Пользователь выбрал ${this.section}`);
    // taskListViewer.render(sectionTasks, currentSection);
  }

  renderNewTaskList(listOfTask) {
    const sortedArray = this.taskSorter.sortTasks(listOfTask, this.section);
    this.viewer.render(sortedArray, this.section, this.title);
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
