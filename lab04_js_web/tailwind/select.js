// first match (or null)
const title = document.querySelector("#title");
const firstCard = document.querySelector(".card");
const email = document.querySelector("[name=email]");

// all matches -> static NodeList
const cards = document.querySelectorAll(".card");
cards.forEach((card) => card.classList.add("shadow"));

// convert to a real array for filter/map
const visible = [...cards].filter((c) => !c.hidden);

// optional chaining: safe if element is missing
document.querySelector("#promo")?.remove();

console.log(title, firstCard, email, cards.length, "cards,", visible.length, "visible");
