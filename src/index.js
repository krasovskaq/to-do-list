import { navigationList, RenderNavigation } from "./modules/nav.js";
import "./styles/layout.css";
import "./styles/nav.css";

class AppController {
  constructor() {
    this.navigation = new RenderNavigation(navigationList, "nav", (section) =>
      this.handleSectionChange(section),
    );
  }

  init() {
    this.navigation.render();
  }

  handleSectionChange(section) {
    console.log(`Пользователь выбрал ${section.id}`);
  }
}

const app = new AppController();
app.init();
