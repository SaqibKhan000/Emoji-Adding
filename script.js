let icons = document.querySelector(".icon");
let emojis = document.querySelector(".emojis");
let expression = document.querySelector(".expression");
let select = document.querySelector(".select");
let selectedEmoji = document.querySelector(".selected-emoji");



select.addEventListener("click", () => {
        expression.textContent = "";
        expression.style.padding = "0px"; 
});

expression.addEventListener("click", () => {
    select.classList.add("show-select");
    select.classList.remove("hide-select");
    selectedEmoji.textContent = expression.textContent;
});


icons.addEventListener("click", () => {
  emojis.classList.add("show");
  emojis.classList.remove("hide");
});


emojis.addEventListener("click", (e) => {
     if(e.target.tagName === "SPAN"){
    expression.textContent = e.target.textContent;
    expression.style.padding = "3px"; 
     }
});

document.body.addEventListener("click", (event) => {
  if (event.target.classList.contains("icon")) {
    emojis.classList.add("show");
    emojis.classList.remove("hide");
  } else {
    emojis.classList.remove("show");
    emojis.classList.add("hide");
  }
});

document.body.addEventListener("click", (event) => {
  if (!event.target.classList.contains("expression")) {
    select.classList.remove("show-select");
    select.classList.add("hide-select");
  }
});
