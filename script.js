const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");

window.onload = () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.checked = true;
    themeLabel.textContent = "Dark Mode";
  } else {
    themeLabel.textContent = "Light Mode";
  }
  loadTasks();
  loadExpenses();
};

// Toggle theme
themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeLabel.textContent = isDark ? "Dark Mode" : "Light Mode";
});

// TO-DO
function addTask() {
  const input = document.getElementById("todo-input");
  const task = input.value.trim();
  if (task) {
    const li = document.createElement("li");
    li.innerHTML = `${task} <button onclick="deleteTask(this)">❌</button>`;
    document.getElementById("todo-list").appendChild(li);
    saveTask(task);
    input.value = "";
  }
}

function deleteTask(button) {
  const li = button.parentElement;
  li.remove();
  updateTaskStorage();
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const list = document.getElementById("todo-list");
  list.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `${task} <button onclick="deleteTask(this)">❌</button>`;
    list.appendChild(li);
  });
}

function updateTaskStorage() {
  const listItems = document.querySelectorAll("#todo-list li");
  const tasks = Array.from(listItems).map(li => li.textContent.replace("❌", "").trim());
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ----------------- EXPENSE -----------------
function addExpense() {
  const desc = document.getElementById("expense-desc").value.trim();
  const amount = parseFloat(document.getElementById("expense-amount").value);
  if (desc && !isNaN(amount)) {
    const li = document.createElement("li");
    li.innerHTML = `${desc}: ₹${amount.toFixed(2)} <button onclick="deleteExpense(this)">❌</button>`;
    document.getElementById("expense-list").appendChild(li);
    saveExpense({ desc, amount });
    document.getElementById("expense-desc").value = "";
    document.getElementById("expense-amount").value = "";
  }
}

function deleteExpense(button) {
  const li = button.parentElement;
  li.remove();
  updateExpenseStorage();
}

function saveExpense(expense) {
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadExpenses() {
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  const list = document.getElementById("expense-list");
  list.innerHTML = "";
  expenses.forEach(e => {
    const li = document.createElement("li");
    li.innerHTML = `${e.desc}: ₹${e.amount.toFixed(2)} <button onclick="deleteExpense(this)">❌</button>`;
    list.appendChild(li);
  });
}

function updateExpenseStorage() {
  const listItems = document.querySelectorAll("#expense-list li");
  const expenses = Array.from(listItems).map(li => {
    const text = li.textContent.replace("❌", "").trim();
    const [desc, amt] = text.split(": ₹");
    return { desc: desc.trim(), amount: parseFloat(amt) };
  });
  localStorage.setItem("expenses", JSON.stringify(expenses));
}
