
const API_URL = "https://expense-tracker-6h1v.onrender.com";

const token = localStorage.getItem("token");
if (!token) {
    window.location.href = "login.html";
}

function handleUnauthorized(response) {
    if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "login.html";
        return true;
    }
    return false;
}

// HTML elements
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

const totalExpenses = document.getElementById("totalExpenses");
const monthlyExpenses = document.getElementById("monthlyexpenses");
const totalTransactions = document.getElementById("totaltransaction");

const submitBtn = document.getElementById("submitBtn");
const cancelEdit = document.getElementById("cancelEdit");

let editingExpenseId = null;

// Store expenses fetched from PostgreSQL
let expenses = [];

// Fetch all expenses from FastAPI
async function loadExpenses() {
    try {
        const response = await fetch(`${API_URL}/expenses`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (handleUnauthorized(response)) return;

        if (!response.ok) {
            throw new Error("Failed to fetch expenses");
        }

        expenses = await response.json();

        displayExpenses();

    } catch (error) {
        console.error("Error loading expenses:", error);
        alert("Could not connect to the backend.");
    }
}

// Display expenses in the table
function displayExpenses() {

    if (!expenseList) return;

    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML = `
            <tr>
                <td colspan="4">No expenses found.</td>
            </tr>
        `;
    } else {

        expenses.forEach(function(expense) {

            const row = document.createElement("tr");

            const titleCell = document.createElement("td");
            titleCell.textContent = expense.title;

            const dateCell = document.createElement("td");
            dateCell.textContent = expense.date;

            const amountCell = document.createElement("td");
            amountCell.textContent = "₹" + Number(expense.amount).toFixed(2);

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "btn";
            editButton.type = "button";

            editButton.addEventListener("click", function() {
                editExpense(expense.id);
            });

            actionCell.appendChild(editButton);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "btn";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function() {
                deleteExpense(expense.id);
            });

            actionCell.appendChild(deleteButton);

            row.appendChild(titleCell);
            row.appendChild(dateCell);
            row.appendChild(amountCell);

            // Add action as an additional cell
            row.appendChild(actionCell);

            expenseList.appendChild(row);
        });
    }

    updateSummary();
}

// Add expense to PostgreSQL through FastAPI
if (expenseForm) {

    expenseForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const title = document.getElementById("title").value.trim();
        const amount = Number(document.getElementById("amount").value);
        const date = document.getElementById("date").value;

        if (!title || !date || !Number.isFinite(amount) || amount <= 0) {
            alert("Please enter valid expense details.");
            return;
        }

        const expenseData = {
            title: title,
            amount: amount,
            date: date
        };

        const url = editingExpenseId
            ? `${API_URL}/expenses/${editingExpenseId}`
            : `${API_URL}/expenses`;

        const method = editingExpenseId ? "PUT" : "POST";

        try {

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(expenseData)
            });

            if (handleUnauthorized(response)) return;

            if (!response.ok) {
                throw new Error("Expense operation failed");
            }

            await loadExpenses();

            expenseForm.reset();
            editingExpenseId = null;

            submitBtn.textContent = "Add Expense";
            cancelEdit.hidden = true;

            alert("Expense saved successfully!");

        } catch (error) {
            console.error(error);
            alert("Could not save expense.");
        }
    });
}

// Edit expense
function editExpense(id) {

    const expense = expenses.find(function(item) {
        return item.id === id;
    });

    if (!expense) return;

    document.getElementById("title").value = expense.title;
    document.getElementById("amount").value = expense.amount;
    document.getElementById("date").value = expense.date;

    editingExpenseId = id;

    submitBtn.textContent = "Save Changes";
    cancelEdit.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

if (cancelEdit) {
    cancelEdit.addEventListener("click", function() {

        expenseForm.reset();

        editingExpenseId = null;

        submitBtn.textContent = "Add Expense";
        cancelEdit.hidden = true;

    });
}

// Delete expense from PostgreSQL
async function deleteExpense(id) {

    try {

        const response = await fetch(`${API_URL}/expenses/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (handleUnauthorized(response)) return;

        if (!response.ok) {
            throw new Error("Failed to delete expense");
        }

        await loadExpenses();

    } catch (error) {
        console.error("Error deleting expense:", error);
        alert("Could not delete expense.");
    }
}

// Calculate dashboard summary
function updateSummary() {

    const total = expenses.reduce(function(sum, expense) {
        return sum + Number(expense.amount);
    }, 0);

    const now = new Date();

    const monthlyTotal = expenses.reduce(function(sum, expense) {

        const expenseDate = new Date(expense.date + "T00:00:00");

        if (
            expenseDate.getMonth() === now.getMonth() &&
            expenseDate.getFullYear() === now.getFullYear()
        ) {
            return sum + Number(expense.amount);
        }

        return sum;

    }, 0);

    if (totalExpenses) {
        totalExpenses.textContent = "₹" + total.toFixed(2);
    }

    if (monthlyExpenses) {
        monthlyExpenses.textContent = "₹" + monthlyTotal.toFixed(2);
    }

    if (totalTransactions) {
        totalTransactions.textContent = expenses.length;
    }
}

loadExpenses();
