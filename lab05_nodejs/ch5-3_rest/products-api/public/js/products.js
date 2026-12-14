// public/js/products.js – CH5-3 slides 58–60
const list = document.querySelector("#list");

// slide 58 · load & render products (CSR)
async function load() {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const products = await res.json();
  list.replaceChildren(...products.map((p) => {
    const li = document.createElement("li");
    li.className = "rounded border p-2";
    li.textContent = `${p.name} – ${p.price} THB `;
    // slide 60: <li>Pen <button data-id="7">Delete</button></li>
    const btn = document.createElement("button");
    btn.dataset.id = p.id;
    btn.className = "ml-2 text-red-600 underline";
    btn.textContent = "Delete";
    li.append(btn);
    return li;
  }));
}
load().catch((err) => alert(err.message));

// slide 59 · submit a form as JSON
const form = document.querySelector("#product-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.price = Number(data.price);
  data.stock = Number(data.stock);

  const res = await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) return alert(body.error);   // 400
  form.reset();
  load();                                  // refresh list
});

// slide 60 · delete with event delegation
list.addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn || !confirm("Delete this product?")) return;

  const res = await fetch(`/api/products/${btn.dataset.id}`, {
    method: "DELETE",
  });
  if (res.status === 204) btn.closest("li").remove();
  else alert(`Delete failed (${res.status})`);
});
