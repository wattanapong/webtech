// CH9 Ex2 · customer list with pagination and live search, no page reload
// slides 21, 31, 33, 46, 48, 49
let state = { page: 1, limit: 10 };

// slide 33 · error handling & timeout
function showError(msg) {
  document.getElementById('error').textContent = msg;
}
async function getJSON(url, ms = 5000) {
  try {
    const signal = AbortSignal.timeout(ms);
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`Server said ${res.status}`);
    return await res.json();
  } catch (err) {
    if (err.name === 'TimeoutError') showError('Too slow');
    else showError(err.message);   // offline / HTTP
    return null;
  }
}

// slide 31 · fetch GET – JSON
async function loadCustomers(page = 1, limit = 10) {
  const url = `/customers/json?page=${page}&limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();            // { page, limit, total, rows }
}

// slide 46 · safer renderTable()
function renderTable(customers) {
  const tbody = document.getElementById('tableBody');
  tbody.replaceChildren();                     // clear old rows
  if (customers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">No customers found</td></tr>';
    return;
  }
  for (const c of customers) {
    const tr = document.createElement('tr');
    tr.className = 'border-t';
    for (const v of [c.customerNumber, c.customerName, c.phone, c.city]) {
      const td = document.createElement('td');
      td.className = 'p-2';
      td.textContent = v;                        // never parsed as HTML
      tr.append(td);
    }
    tbody.append(tr);
  }
}

// slides 21 + 48 · async/await with try/catch, Prev/Next at the ends
async function fetchData() {
  const box = document.querySelector('#total');
  box.textContent = 'Loading…';
  try {
    const data = await loadCustomers(state.page, state.limit);
    showError('');
    box.textContent = `${data.total} customers`;
    renderTable(data.rows);
    document.getElementById('pageIndicator').textContent = data.page;
    document.getElementById('countDisplay').textContent = `Showing page ${data.page}`;
    document.getElementById('btnPrev').disabled = data.page === 1;
    document.getElementById('btnNext').disabled = data.page * data.limit >= data.total;
  } catch (err) {
    box.textContent = `Error: ${err.message}`;
  } finally {
    console.log('request finished');
  }
}

document.getElementById('btnPrev').addEventListener('click', () => {
  if (state.page > 1) { state.page--; fetchData(); }
});
document.getElementById('btnNext').addEventListener('click', () => {
  state.page++; fetchData();
});
document.getElementById('limitSelector').addEventListener('change', (e) => {
  state.limit = Number(e.target.value);
  state.page = 1;
  fetchData();
});

// slide 49 · live search (debounced)
const input = document.querySelector('#search');
let timer;
input.addEventListener('input', () => {
  clearTimeout(timer);           // debounce
  timer = setTimeout(async () => {
    if (input.value.trim() === '') return fetchData();   // empty → back to paging
    const q = encodeURIComponent(input.value);
    const rows = await getJSON(`/customers/search?q=${q}`);
    if (!rows) return;
    renderTable(rows);
  }, 300);
});

fetchData();
