let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  let total = 0;
  for (const item of expenses) {
    const li = document.createElement("li");
    li.textContent = `${item.name}: ${item.amount.toLocaleString()}원`;
    list.appendChild(li);
    total += item.amount;
  }
  document.getElementById("total").textContent = total.toLocaleString();
}

document.getElementById("add").addEventListener("click", () => {
  const name = document.getElementById("name");
  const amount = document.getElementById("amount");
  if (!name.value || !amount.value) return;
  expenses.push({ name: name.value, amount: Number(amount.value) });
  name.value = "";
  amount.value = "";
  save();
  render();
});

document.getElementById("clear").addEventListener("click", () => {
  expenses = [];
  save();
  render();
});

render();