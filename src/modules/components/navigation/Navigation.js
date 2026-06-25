import { navigationList, iconList } from "./navigationData";
import { createElement } from "../../utils/helper";
import { add } from "date-fns";
import { ta } from "date-fns/locale";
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
    this.addGroupContainer = createElement("div", "nav__container");
    this.addGroupContainer.innerHTML = `<button class="nav__select-icon-button" type="button" data-icon="folder"><svg class="nav__icon-group-select" ><use href="#icon-folder" data-type="selector" data-icon="plus"></use></svg></button>
    <input class="nav__add-new-group" placeholder="Add group"></input>`;
    this.addNewGroupInput;
    this.iconSelector = createElement(
      "dialog",
      "icon-selector icon-selector--hidden",
    );
    this.groupMessage = createElement("p", "nav__group-message hidden", "");
    this.iconList = [];
  }

  init() {
    this.renderNavList();
    this.renderGroupList();
    this.renderIconSelector();
    this.nav.append(this.navList, this.groupList);

    this.nav.addEventListener("click", (e) => {
      const target = e.target;
      const targetItem = e.target.closest("li");
      let item;

      if (targetItem) {
        if (targetItem.dataset.type === "section") {
          item = navigationList.find(
            (item) => item.title === targetItem.dataset.title,
          );
          console.log(navigationList);
          console.log(item);
        } else if (targetItem.dataset.type === "group") {
          const groupList = this.getGroupList();
          item = groupList.find(
            (item) => item.title === targetItem.dataset.title,
          );
        }
        this.hideIconSelector();
        this.onSectionSelect(item);
      } else if (target.closest(".nav__select-icon-button")) {
        this.toggleIconSelector();
      } else {
        this.hideIconSelector();
      }
    });

    this.addNewGroupInput = document.querySelector(".nav__add-new-group");
    this.addNewGroupInput.addEventListener(
      "click",
      () => (this.groupMessage.innerText = ""),
    );
    this.addNewGroupInput.addEventListener("keydown", (e) => {
      const value = e.target.value;
      if (e.key === "Enter") {
        e.preventDefault();
        if (value.length === 0) {
          this.showError("empty");
        }
      }
    });
    this.addNewGroupInput.addEventListener("change", (e) => {
      const taskName = e.target.value;
      const icon = document.querySelector("use[data-type='selector']");
      const button = document.querySelector(".nav__select-icon-button");
      this.createGroup(taskName, button.dataset.icon);
      icon.setAttribute("href", "#icon-folder");
      button.setAttribute("data-icon", "folder");
      e.target.value = "";
    });

    this.iconSelector.addEventListener("click", (e) => {
      this.selectIcon(e);
      this.hideIconSelector();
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
    elem.dataset.title = item.title;
    elem.dataset.type = item.type;
  }

  showError(errorType) {
    let errorTimeOut = null;
    this.groupMessage.innerText = "";
    this.groupMessage.classList.remove("hidden");
    switch (errorType) {
      case "duplicate": {
        this.groupMessage.innerText = "This group already exists!";
        break;
      }
      case "empty": {
        this.groupMessage.innerText = "Enter the group name.";
        break;
      }
    }
    if (errorTimeOut) clearTimeout(errorTimeOut);
    errorTimeOut = setTimeout(() => (this.groupMessage.innerText = ""), 2500);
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

      this.setDataSets(item, group);

      item.innerHTML = `
  <svg class="nav__item-icon"><use href="#icon-${group.icon}"></use></svg>
  <span class="nav__title">${group.title}</span>
  <span class="nav__task-track">${this.getUncompletedTasks(group.title)}</span>
 
`;

      const deleteButton = createElement(
        "button",
        "nav__delete-group-button hide",
        "<svg class=nav__item-icon><use href=#icon-x></use></svg>",
      );

      deleteButton.addEventListener("click", () => {
        item.remove();
        this.onGroupDelete(group.id);
      });

      if (!group.isSystem) {
        item.append(deleteButton);
        this.showDeleteButton(item, deleteButton);
      }

      this.groupList.append(item);
    });
    this.addGroupContainer.append(this.iconSelector);
    this.groupList.append(this.addGroupContainer, this.groupMessage);
  }

  showDeleteButton(item, button) {
    item.addEventListener("mouseenter", () => {
      console.log(1);
      setTimeout(() => button.classList.remove("hide"), 500);
    });
    item.addEventListener("mouseleave", () => {
      console.log(1);
      setTimeout(() => button.classList.add("hide"), 500);
    });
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

  setUncompletedTasks(uncompletedTasksNumber, group) {
    console.log("Тасков " + uncompletedTasksNumber + " в группе " + group);

    const groupItem = document.querySelector(`[data-title='${group}']`);
    console.log(groupItem);
    if (!groupItem) return;
    const groupCounter = groupItem.querySelector(".nav__task-track");
    console.log(groupCounter);
    groupCounter.innerText = uncompletedTasksNumber;
  }
}
