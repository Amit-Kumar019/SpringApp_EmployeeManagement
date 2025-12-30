const API_URL = "http://localhost:8081/employees";

window.onload = loadEmployees;

function loadEmployees() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("employeeTable");
            table.innerHTML = "";

            data.forEach(emp => {
                table.innerHTML += `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.department}</td>
                        <td>
                            <button class="action-btn edit" onclick="editEmployee(${emp.id}, '${emp.name}', '${emp.department}')">Edit</button>
                            <button class="action-btn delete" onclick="deleteEmployee(${emp.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function saveEmployee() {
    const id = document.getElementById("empId").value;
    const name = document.getElementById("name").value;
    const department = document.getElementById("department").value;

    const employee = { name, department };

    if (id) {
        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        }).then(() => resetForm());
    } else {
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        }).then(() => resetForm());
    }
}

function editEmployee(id, name, department) {
    document.getElementById("empId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("department").value = department;
}

function deleteEmployee(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => loadEmployees());
}

function resetForm() {
    document.getElementById("empId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    loadEmployees();
}
