const link = document.querySelector("#palette");
const button = document.querySelector("#theme");
const typeLink = document.querySelector("#type");
const readModeButton = document.querySelector("#readingmode");

button.addEventListener("click", function () {
  const isDark = link.getAttribute("href") === "styledark.css";
  //link.setAttribute("href", dark ? "stylelight.css" : "styledark.css");
  if (isDark) {
    link.setAttribute("href", "stylelight.css");
    button.textContent = "Dark Mode";
  } else {
    link.setAttribute("href", "styledark.css");
    button.textContent = "Light Mode";
  }
});
