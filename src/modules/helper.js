export function createElement(tag, elemClass, text) {
  const block = document.createElement(tag);
  const arrayOfClass = elemClass.split(" ");
  arrayOfClass.forEach((cls, index) => {
    if (arrayOfClass[index]) {
      block.classList.add(arrayOfClass[index]);
    }

    if (text) {
      if (tag != "input") {
        block.innerHTML = text;
        return;
      }
      block.value = text;
      block.setAttribute("value", text);
    }
  });

  return block;
}
