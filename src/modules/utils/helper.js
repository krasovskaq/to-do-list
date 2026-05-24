import { format, parseISO, isValid } from "date-fns";
export function createElement(tag, elemClass, text) {
  const block = document.createElement(tag);
  const arrayOfClass = elemClass.split(" ");
  arrayOfClass.forEach((cls, index) => {
    if (arrayOfClass[index]) {
      block.classList.add(arrayOfClass[index]);
    }

    if (text) {
      console.log(text);
      if (tag === "input") {
        if (isDate(text)) {
          const date = parseISO(text);

          const dateStr = format(date, "yyyy-MM-dd");

          block.value = dateStr;
          block.setAttribute("value", dateStr);
          return;
        }
        block.value = text;
        block.setAttribute("value", text);
        return;
      } else {
        block.innerHTML = text;
      }
    }
  });

  return block;
}

function isDate(str) {
  const parsed = parseISO(str);
  return isValid(parsed);
}
