import { createElement } from "./helper.js";
export const navigationList = [
  { id: "search", title: "Search", icon: "🔍" },
  { id: "today", title: "Today", icon: "🧺" },
  { id: "upcoming", title: "Upcoming", icon: "📆" },
  { id: "anytime", title: "Anytime", icon: "🗳️" },
  { id: "someday", title: "Someday", icon: "📦" },
  { id: "filters", title: "Filters", icon: "📚" },
];

export class RenderNavigation {
  constructor(list, nav, onSectionSelect) {
    this.nav = document.querySelector(`.${nav}`);
    this.list = list;
    this.onSectionSelect = onSectionSelect;
  }

  render() {
    const list = createElement("ul", "nav__list");
    this.list.forEach((item) => {
      const block = createElement("li", "nav__item");
      const iconSpan = createElement("span", "nav__item-icon", item.icon);
      const iconTitle = createElement("span", "nav__item-title", item.title);

      block.append(iconSpan, iconTitle);
      block.addEventListener("click", () => this.onSectionSelect(item));
      list.append(block);
    });
    this.nav.append(list);
  }
}
