// run once after 3 s – e.g. hide a toast
const toast = document.querySelector("#toast");
toast.classList.remove("hidden");
const t = setTimeout(
  () => toast.classList.add("hidden"), 3000);
// clearTimeout(t);  // cancel

// run every second – a clock
const clock = document.querySelector("#clock");
const id = setInterval(() => {
  clock.textContent =
    new Date().toLocaleTimeString("th-TH");
}, 1000);
// clearInterval(id);  // stop

setTimeout(() => console.log("later"), 0);
console.log("first");     // printed first!
