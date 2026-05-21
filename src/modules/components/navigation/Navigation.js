import { navigationList } from "./navigationData";
import { createElement } from "../../utils/helper";
export class Navigation {
  constructor(nav, onSectionSelect) {
    this.nav = document.querySelector(`.${nav}`);
    this.onSectionSelect = onSectionSelect;
  }

  render() {
    const list = createElement("ul", "nav__list");
    navigationList.forEach((item) => {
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
