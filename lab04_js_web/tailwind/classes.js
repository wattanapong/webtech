const menu = document.querySelector("#menu");
const btn = document.querySelector("#menu-btn");

btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");  // show/hide
});

const card = document.querySelector(".card");
card.classList.add("ring-2", "ring-orange-500");
card.classList.remove("opacity-50");
card.classList.replace("bg-white", "bg-orange-50");
console.log(card.classList.contains("hidden"));   // true/false

// avoid inline: el.style.background = 'red'
