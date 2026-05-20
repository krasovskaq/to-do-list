import { createElement } from "./helper.js";
import searchIcon from "../assets/svg/emoji_u1f50d.svg";
import todayIcon from "../assets/svg/emoji_u1f4d1.svg";
import upcomingIcon from "../assets/svg/emoji_u1f5d3.svg";
import anytimeIcon from "../assets/svg/emoji_u1f5c3.svg";
import somedayIcon from "../assets/svg/emoji_u1f4e6.svg";
import filtersIcon from "../assets/svg/emoji_u1f5c2.svg";
export const navigationList = [
  { id: "search", title: "Search", icon: searchIcon },
  { id: "today", title: "Today", icon: todayIcon },
  { id: "upcoming", title: "Upcoming", icon: upcomingIcon },
  { id: "anytime", title: "Anytime", icon: anytimeIcon },
  { id: "someday", title: "Someday", icon: somedayIcon },
  { id: "completed", title: "Completed", icon: somedayIcon },
  { id: "filters", title: "Filters", icon: filtersIcon },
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
      const iconSpan = createElement("img", "nav__item-icon");
      iconSpan.src = item.icon;
      const iconTitle = createElement("span", "nav__item-title", item.title);

      block.append(iconSpan, iconTitle);
      block.addEventListener("click", () => this.onSectionSelect(item));
      list.append(block);
    });
    this.nav.append(list);
  }
}
