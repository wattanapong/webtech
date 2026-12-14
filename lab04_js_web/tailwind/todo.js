const list = document.querySelector("#todo");

function addItem(text) {
  const li = document.createElement("li");
  li.className = "flex justify-between border p-2";
  li.textContent = text;         // safe text

  const del = document.createElement("button");
  del.textContent = "✕";
  del.className = "text-red-600";
  del.addEventListener("click", () => li.remove());

  li.append(del);                // child at end
  list.prepend(li);              // newest on top
}
addItem("Design ER diagram");

// extra: add items from the form
const form = document.querySelector("#todo-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addItem(form.elements.task.value.trim());
  form.reset();
});
