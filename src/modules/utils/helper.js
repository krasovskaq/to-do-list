import { format, parseISO, isValid } from "date-fns";
export function createElement(tag, elemClass, text) {
  const block = document.createElement(tag);

  if (elemClass) {
    const arrayOfClass = elemClass.split(" ");
    arrayOfClass.forEach((cls) => {
      if (cls) block.classList.add(cls);
    });
  }

  if (text) {
    if (tag === "input") {
      if (isDate(text)) {
        const date = parseISO(text);
        const dateStr = format(date, "yyyy-MM-dd");
        block.value = dateStr;
        block.setAttribute("value", dateStr);
      } else {
        block.value = text;
        block.setAttribute("value", text);
      }
    } else {
      block.innerHTML = text;
    }
  }

  return block;
}

function isDate(str) {
  const parsed = parseISO(str);
  return isValid(parsed);
}
