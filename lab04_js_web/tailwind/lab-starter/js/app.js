// js/app.js
const form = document.querySelector("#register");
form?.addEventListener("submit", (e) => {
  const { password, confirm } = form.elements;
  confirm.setCustomValidity(
    password.value === confirm.value
      ? "" : "Passwords differ");
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();
    return;
  }
  e.preventDefault();          // no backend yet (Week 6)
  const data = Object.fromEntries(new FormData(form));
  document.querySelector("#ok").showModal();
  console.log("would send", data.email);
});
