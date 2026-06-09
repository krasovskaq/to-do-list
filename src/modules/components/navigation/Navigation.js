import { navigationList, iconList } from "./navigationData";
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
    this.addNewTaskContainer = createElement("div", "nav__container");
    this.addNewTaskContainer.innerHTML = `<button class="nav__select-icon-button" type="button" data-icon="plus"><svg class="nav__icon-group-select" ><use href="#icon-plus" data-type="selector" data-icon="plus"></use></svg></button>
    <input class="nav__add-new-group" placeholder="Add Task"></input>`;
    this.addNewTaskInput;
    this.iconSelector = createElement(
      "dialog",
      "icon-selector icon-selector--hidden",
    );
    this.iconSelector.show();
    this.iconList = [];
  }

  init() {
    this.renderNavList();
    this.renderGroupList();
    this.renderIconSelector();
    this.nav.append(this.navList, this.groupList);

    this.nav.addEventListener("click", (e) => {
      const target = e.target.closest("li");
      let item;
      if (target) {
        if (target.dataset.type === "section") {
          item = navigationList.find((item) => item.id === target.dataset.id);
        } else {
          const groupList = this.getGroupList();
          item = groupList.find((item) => item.id === target.dataset.id);
        }
      }
      this.onSectionSelect(item);
    });
    this.addNewTaskContainer.addEventListener("click", (e) => {
      const target = e.target;
      if (
        (target.tagName !== "DIV" && target.closest("button")) ||
        target.tagName == "DIALOG"
      ) {
        console.log(e.target);
        this.toggleIconSelector();
      } else {
        this.hideIconSelector();
      }
    });
    this.addNewTaskInput = document.querySelector(".nav__add-new-group");
    this.addNewTaskInput.addEventListener("change", (e) => {
      const taskName = e.target.value;
      const icon = document.querySelector("use[data-type='selector']");
      const button = document.querySelector(".nav__select-icon-button");
      this.createGroup(taskName, button.dataset.icon);
      icon.setAttribute("href", "#icon-plus");
      button.setAttribute("data-icon", "plus");
      e.target.value = "";
      this.hideIconSelector();
    });

    this.iconSelector.addEventListener("click", (e) => {
      this.selectIcon(e);
    });
  }

  toggleIconSelector() {
    this.iconSelector.classList.toggle("icon-selector--hidden");
  }
  hideIconSelector() {
    this.iconSelector.classList.add("icon-selector--hidden");
  }

  openIconSelector() {
    this.iconSelector.classList.remove("icon-selector--hidden");
  }

  setDataSets(elem, item) {
    elem.dataset.id = item.id;
    elem.dataset.type = item.type;
  }
  selectIcon(e) {
    const target = e.target;
    const icon = document.querySelector("use[data-type='selector']");
    const button = document.querySelector(".nav__select-icon-button");
    if (e.target.closest("svg")) {
      const selectedIcon = e.target.closest("svg").dataset.icon;
      icon.setAttribute("href", `#icon-${selectedIcon}`);
      button.setAttribute("data-icon", selectedIcon);
    }
    this.hideIconSelector();
  }
  renderIconSelector() {
    iconList.forEach((row) => {
      row.icons.forEach((icon) => {
        const iconHtml = `<button class="nav__icon-select"><svg class="nav__item-icon" data-icon=${icon}><use href="#icon-${icon}"></use></svg></button>`;
        this.iconSelector.insertAdjacentHTML("beforeend", iconHtml);
      });
    });
  }
  renderNavList() {
    navigationList.forEach((item) => {
      const block = createElement("li", "nav__item");
      this.setDataSets(block, item);

      block.innerHTML = `
  <svg class="nav__item-icon"><use href="#icon-${item.icon}"></use></svg>
   <span class="nav__title">${item.title}</span>
`;

      this.navList.append(block);
    });
  }

  renderGroupList() {
    this.groupList.innerHTML = "";
    const listGroup = this.getGroupList();

    listGroup.forEach((group) => {
      const item = createElement("li", "nav__item");

      const removeButton = createElement(
        "button",
        "group-list__remove-button",
        "x",
      );
      this.setDataSets(item, group);

      removeButton.addEventListener("click", () => {
        console.log(group.id);
        this.onGroupDelete(group.id);
      });
      item.innerHTML = `
  <svg class="nav__item-icon"><use href="#icon-${group.icon}"></use></svg>
  <span class="nav__title">${group.title}</span>
  <span lass="nav__task-track">${this.getUncompletedTasks(group.title)}</span>
`;

      if (!group.isSystem) {
        item.append(removeButton);
      }
      this.groupList.append(item);
    });
    this.addNewTaskContainer.append(this.iconSelector);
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

  addSectionToggle(elem, data) {
    item.addEventListener("click", () => this.onSectionSelect(group));
  }
}
