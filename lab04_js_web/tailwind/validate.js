const form = document.querySelector("#register");
const pw = form.elements.password;
const pw2 = form.elements.confirm;

pw2.addEventListener("input", () => {
  pw2.setCustomValidity(
    pw2.value === pw.value ? "" : "Passwords do not match"
  );
});

form.addEventListener("submit", (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();        // show browser messages
  }
});
