// class Repeat{
//     constructor() {}

// }
import { format, parseISO } from "date-fns";
function repeat(task, repeatType) {
  const date = parseISO(task.date);
  switch (repeatType) {
    case "daily":
      date.getDate() + 1;
      break;
    case "weekly":
      date.getDate() + 7;
      break;
    case "monthly":
      date.getMonth() + 1;
      break;
    case "yearly":
      date.getFullYear() + 1;
      break;
  }

  return format(date, "yyyy-MM-dd'T'HH:mm:ss");
}
