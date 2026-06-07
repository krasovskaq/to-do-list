import { navigationList, groupList } from "./navigationData";
import { createElement } from "../../utils/helper";
import { add } from "date-fns";
export class Navigation {
  constructor({
    nav,
    onSectionSelect,
    getGroupList,
    createGroup,
    onGroupDelete,
    getUncompletedTasks,
  }) {
    this.nav = document.querySelector(`.${nav}`);
    this.onSectionSelect = onSectionSelect;
    this.getGroupList = getGroupList;
    this.createGroup = createGroup;
    this.onGroupDelete = onGroupDelete;
    this.getUncompletedTasks = getUncompletedTasks;
    this.navList = createElement("ul", "nav__list");
    this.groupList = createElement("ul", "nav__list group-list");
    this.addNewTaskContainer = createElement("div", "group-list__container");
    this.selectGroupIcon = createElement(
      "div",
      "group-list__select-icon",
      "➕",
    );
    this.addNewTaskInput = createElement("input", "group-list__add-new-group");
    this.addNewTaskInput.placeholder = "Add task";
    this.addNewTaskInput.addEventListener("change", (e) => {
      const taskName = e.target.value;
      this.createGroup(taskName);
      e.target.value = "";
    });
    this.addNewTaskContainer.append(this.selectGroupIcon, this.addNewTaskInput);
  }

  init() {
    this.renderNavList();
    this.renderGroupList();
    this.nav.append(this.navList, this.groupList);
  }

  renderNavList() {
    navigationList.forEach((item) => {
      const block = createElement("li", "nav__item");
      const iconSpan = createElement("img", "nav__item-icon");
      iconSpan.src = item.icon;
      const iconTitle = createElement("span", "nav__item-title", item.title);

      block.append(iconSpan, iconTitle);
      block.addEventListener("click", () => this.onSectionSelect(item));
      this.navList.append(block);
    });
  }

  renderGroupList() {
    this.groupList.innerHTML = "";
    const listGroup = this.getGroupList();

    listGroup.forEach((group) => {
      const item = createElement("li", "group-list__item");

      const removeButton = createElement(
        "button",
        "group-list__remove-button",
        "x",
      );

      removeButton.addEventListener("click", () => {
        console.log(group.id);
        this.onGroupDelete(group.id);
      });

      const uncompletedTask = createElement(
        "span",
        "nav__task-track",
        this.getUncompletedTasks(group.id),
      );

      const groupIcon = createElement(
        "span",
        "group-list__group-icon",
        group.icon,
      );

      const groupName = createElement(
        "span",
        "group-list__group-name",
        group.title,
      );
      if (group.isSystem) {
        item.append(groupIcon, groupName, uncompletedTask);
      } else {
        item.append(groupIcon, groupName, uncompletedTask, removeButton);
      }

      this.groupList.append(item);
    });
    this.groupList.append(this.addNewTaskContainer);
  }

  render() {
    const list = createElement("ul", "nav__list");
    const groups = this.renderGroupList();

    navigationList.forEach((item) => {
      const block = createElement("li", "nav__item");
      const iconSpan = createElement("img", "nav__item-icon");
      iconSpan.src = item.icon;
      const iconTitle = createElement("span", "nav__item-title", item.title);

      block.append(iconSpan, iconTitle);
      block.addEventListener("click", () => this.onSectionSelect(item));
      list.append(block);
    });
    this.nav.append(list, groups);
  }
}
