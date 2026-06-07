import { createElement } from "../../utils/helper.js";
import searchIcon from "../../../assets/svg/emoji_u1f50d.svg";
import todayIcon from "../../../assets/svg/emoji_u1f4d1.svg";
import upcomingIcon from "../../../assets/svg/emoji_u1f5d3.svg";
import anytimeIcon from "../../../assets/svg/emoji_u1f5c3.svg";
import somedayIcon from "../../../assets/svg/emoji_u1f4e6.svg";
import completedIcon from "../../../assets/svg/emoji_u1f5c2.svg";
export const navigationList = [
  { id: "search", title: "Search", icon: searchIcon },
  { id: "today", title: "Today", icon: todayIcon },
  { id: "upcoming", title: "Upcoming", icon: upcomingIcon },
  { id: "anytime", title: "Anytime", icon: anytimeIcon },
  { id: "someday", title: "Someday", icon: somedayIcon },
  { id: "completed", title: "Completed", icon: completedIcon },
  { id: "overdue", title: "Overdue", icon: completedIcon },
];

export const groupList = [
  { id: "inbox", title: "Inbox", icon: searchIcon, isSystem: true },
  { id: "personal", title: "Personal", icon: searchIcon, isSystem: true },
];
