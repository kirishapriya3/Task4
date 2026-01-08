const form = document.getElementById("entryForm");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const typeEl = document.getElementById("type");
const listEl = document.getElementById("list");
const resetBtn = document.getElementById("resetBtn");

const incomeEl = document.getElementById("totalIncome");
const expenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");

let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editId = null;

/* SAVE TO LOCAL STORAGE */
function saveData() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

/* RENDER */
function render(filter = "all") {
  listEl.innerHTML = "";

  let income = 0, expense = 0;

  entries.forEach(entry => {
    if (entry.type === "income") income += entry.amount;
    else expense += entry.amount;

    if (filter !== "all" && entry.type !== filter) return;

    const li = document.createElement("li");
    li.className = entry.type;

    li.innerHTML = `
      <span>${entry.description} - ₹${entry.amount}</span>
      <div class="actions">
        <button onclick="editEntry(${entry.id})">✏️</button>
        <button onclick="deleteEntry(${entry.id})">🗑️</button>
      </div>
    `;

    listEl.appendChild(li);
  });

  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  balanceEl.textContent = income - expense;
}

/* ADD / UPDATE */
form.addEventListener("submit", e => {
  e.preventDefault();

  const entry = {
    id: editId || Date.now(),
    description: descriptionEl.value,
    amount: +amountEl.value,
    type: typeEl.value
  };

  if (editId) {
    entries = entries.map(item => item.id === editId ? entry : item);
    editId = null;
  } else {
    entries.push(entry);
  }

  saveData();
  render();
  form.reset();
});

/* EDIT */
function editEntry(id) {
  const entry = entries.find(e => e.id === id);
  descriptionEl.value = entry.description;
  amountEl.value = entry.amount;
  typeEl.value = entry.type;
  editId = id;
}

/* DELETE */
function deleteEntry(id) {
  entries = entries.filter(e => e.id !== id);
  saveData();
  render();
}

/* FILTER */
document.querySelectorAll("input[name='filter']").forEach(radio => {
  radio.addEventListener("change", e => {
    render(e.target.value);
  });
});

/* RESET INPUT */
resetBtn.addEventListener("click", () => form.reset());

render();
