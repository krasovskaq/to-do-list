import { createElement } from "../../utils/helper.js";
import searchIcon from "../../../assets/svg/emoji_u1f50d.svg";
import todayIcon from "../../../assets/svg/emoji_u1f4d1.svg";
import upcomingIcon from "../../../assets/svg/emoji_u1f5d3.svg";
import anytimeIcon from "../../../assets/svg/emoji_u1f5c3.svg";
import somedayIcon from "../../../assets/svg/emoji_u1f4e6.svg";
import completedIcon from "../../../assets/svg/emoji_u1f5c2.svg";
export const navigationList = [
  { id: "search", title: "Search", icon: "search", type: "section" },
  { id: "today", title: "Today", icon: "today", type: "section" },
  { id: "upcoming", title: "Upcoming", icon: "upcoming", type: "section" },
  { id: "anytime", title: "Anytime", icon: "anytime", type: "section" },
  { id: "someday", title: "Someday", icon: "someday", type: "section" },
  { id: "completed", title: "Completed", icon: "completed", type: "section" },
  { id: "overdue", title: "Overdue", icon: "overdue", type: "section" },
];

export const groupList = [
  { id: "inbox", title: "Inbox", icon: searchIcon, isSystem: true },
  { id: "personal", title: "Personal", icon: searchIcon, isSystem: true },
];

export const iconList = [
  {
    name: "work",
    icons: ["business", "code", "folder", "notebook", "laptop", "graph"],
  },
  {
    name: "personal",
    icons: ["home", "book", "cart", "paw", "baby", "hammer"],
  },
  {
    name: "health",
    icons: ["sport-shoe", "biceps", "apple", "pill", "droplet", "cross"],
  },
  {
    name: "leisure",
    icons: [
      "plane",
      "palette",
      "books",
      "gamepad",
      "clapperboard",
      "tree-palm",
    ],
  },
  {
    name: "finance",
    icons: ["credit-card", "wallet", "banknote", "goal", "gift", "piggy-bank"],
  },
];
