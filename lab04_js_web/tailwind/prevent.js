const form = document.querySelector("#search-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();               // stop page reload
  const q = form.elements.q.value.trim();
  console.log("search for", q);
});

document.querySelector("a.external")
  .addEventListener("click", (e) => {
    if (!confirm("Leave this site?")) e.preventDefault();
  });

// Do NOT preventDefault if you want the normal
// form POST to the server (Express, Week 6).
