let students = [];
let nextId = 1;

const form = document.getElementById("studentForm");
const tableBody = document.querySelector("#studentTable tbody");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const grade = document.getElementById("grade").value;

    const student = {
        id: nextId++,
        name,
        email,
        grade
    };

    students.push(student);
    renderTable();
    form.reset();
});

function renderTable() {
    tableBody.innerHTML = "";

    students.forEach((student) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td><span class="view">${student.name}</span>
                <input class="edit" type="text" value="${student.name}" style="display:none;"></td>

            <td><span class="view">${student.email}</span>
                <input class="edit" type="email" value="${student.email}" style="display:none;"></td>

            <td><span class="view">${student.grade}</span>
                <input class="edit" type="number" min="0" max="100" value="${student.grade}" style="display:none;"></td>

            <td>
                <button class="action-btn edit-btn view" onclick="editStudent(${student.id})">Edit</button>
                <button class="action-btn save-btn edit" onclick="saveStudent(${student.id})" style="display:none;">Save</button>
                <button class="action-btn cancel-btn edit" onclick="cancelEdit()" style="display:none;">Cancel</button>
                <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function editStudent(id) {
    const row = [...tableBody.children].find(
        (tr) => tr.children[0].textContent == id
    );

    row.querySelectorAll(".view").forEach(el => el.style.display = "none");
    row.querySelectorAll(".edit").forEach(el => el.style.display = "inline-block");
}

function saveStudent(id) {
    const row = [...tableBody.children].find(
        (tr) => tr.children[0].textContent == id
    );

    const inputs = row.querySelectorAll(".edit");
    const [nameInput, emailInput, gradeInput] = inputs;

    const student = students.find((s) => s.id === id);

    student.name = nameInput.value;
    student.email = emailInput.value;
    student.grade = gradeInput.value;

    renderTable();
}

function cancelEdit() {
    renderTable();
}

function deleteStudent(id) {
    students = students.filter((s) => s.id !== id);
    renderTable();
}
