const search = document.querySelector("#search");
const items = document.querySelectorAll("#products li");
let timer;

search.addEventListener("input", () => {
  clearTimeout(timer);     // restart the wait
  timer = setTimeout(() => {
    const q = search.value.trim().toLowerCase();
    items.forEach((li) => {
      const text = li.textContent.toLowerCase();
      const match = text.includes(q);
      li.classList.toggle("hidden", !match);
    });
  }, 300);                 // wait 300 ms
});
