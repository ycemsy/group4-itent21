let totalIncomeValue = 0;
let totalExpenseValue = 0;

function addIncome() {
    const description = document.getElementById('income-description').value;
    const amount = parseFloat(document.getElementById('income-amount').value);

    if (description === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter valid income details.');
        return;
    }

    addTransaction(description, 'Income', amount, 'Income');

    totalIncomeValue += amount;

    updateSummary();

    document.getElementById('income-description').value = '';
    document.getElementById('income-amount').value = '';
}

function addExpense() {
    const description = document.getElementById('expense-description').value;
    const category = document.getElementById('expense-category').value;
    const amount = parseFloat(document.getElementById('expense-amount').value);

    if (description === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter valid expense details.');
        return;
    }

    addTransaction(description, category, amount, 'Expense');

    totalExpenseValue += amount;

    updateSummary();

    document.getElementById('expense-description').value = '';
    document.getElementById('expense-amount').value = '';
}

function addTransaction(description, category, amount, type) {
    const transactionHistory =
        document.getElementById('transaction-history');

    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${description}</td>
        <td>${category}</td>
        <td>₱${amount.toFixed(2)}</td>
        <td>${type}</td>
        <td>
            <button onclick="deleteTransaction(this, ${amount}, '${type}')">
                Delete
            </button>
        </td>
    `;

    transactionHistory.appendChild(row);
}

function deleteTransaction(button, amount, type) {
    const row = button.parentElement.parentElement;

    row.remove();

    if (type === 'Income') {
        totalIncomeValue -= amount;
    } else {
        totalExpenseValue -= amount;
    }

    updateSummary();
}

function updateSummary() {
    document.getElementById('total-income').textContent =
        totalIncomeValue.toFixed(2);

    document.getElementById('total-expenses').textContent =
        totalExpenseValue.toFixed(2);

    document.getElementById('balance').textContent =
        (totalIncomeValue - totalExpenseValue).toFixed(2);
}

function clearAll() {
    document.getElementById('transaction-history').innerHTML = '';

    totalIncomeValue = 0;
    totalExpenseValue = 0;

    updateSummary();
}