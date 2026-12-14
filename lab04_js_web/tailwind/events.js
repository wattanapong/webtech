// helpers used by the keyboard example below
const closeMenu = () => console.log("closeMenu()");
const openSearch = () => console.log("openSearch()");

const btn = document.querySelector("#save");

function handleClick(event) {
  console.log(event.type);           // "click"
  console.log(event.target);         // element clicked
  console.log(event.currentTarget);  // element with listener
}
btn.addEventListener("click", handleClick);
// btn.removeEventListener("click", handleClick);   // uncomment: handleClick stops

// options
btn.addEventListener("click", () => alert("hi"),
  { once: true });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
  if (e.ctrlKey && e.key === "k") {
    e.preventDefault();              // Ctrl+K is also a browser shortcut
    openSearch();
  }
});
