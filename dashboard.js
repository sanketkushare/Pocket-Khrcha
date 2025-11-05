const tablebody = document.getElementById("tablebody");
const totalamount = document.getElementById("totalamount");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function renderTable(data = expenses) {
    tablebody.innerHTML = "";
    let total = 0;

    data.forEach((exp, index) => {
        total += Number(exp.price);
        tablebody.innerHTML += `
            <tr>
                <td>${exp.date}</td>
                <td>${exp.name}</td>
                <td>${exp.desc}</td>
                <td>${exp.category}</td>
                <td>${exp.price}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="editExpense(${index})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteExpense(${index})">Delete</button>
                </td>
            </tr>`;
    });

    totalamount.textContent = total;
}

document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const exp = {
        date: document.getElementById("date").value,
        name: document.getElementById("name").value,
        desc: document.getElementById("desc").value,
        category: document.getElementById("category").value,
        price: document.getElementById("price").value,
    };

    expenses.push(exp);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderTable();
    e.target.reset();
});

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderTable();
}

function editExpense(index) {
    const exp = expenses[index];
    document.getElementById("date").value = exp.date;
    document.getElementById("name").value = exp.name;
    document.getElementById("desc").value = exp.desc;
    document.getElementById("category").value = exp.category;
    document.getElementById("price").value = exp.price;
    deleteExpense(index);
}

renderTable();

function logout() {
    localStorage.removeItem("loggedInUser");
    alert("You have logged out!");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("dashboard.html")) {
        const header = document.createElement("div");
        header.className = "d-flex justify-content-end mb-3";
        header.innerHTML = `<button class="btn btn-danger" onclick="logout()">Logout</button>`;
        document.body.prepend(header);
    }

});