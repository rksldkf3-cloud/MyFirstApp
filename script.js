let total = 0;
document.getElementById("add").addEventListener("click", () => {
  const input = document.getElementById("amount");
  total += Number(input.value);
  document.getElementById("total").textContent = total.toLocaleString();
  input.value = "";
});