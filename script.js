// Kunin yung naka-save, kung meron
let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let nameInput = document.getElementById("studentName");
    let idInput = document.getElementById("studentId");

    let name = nameInput.value.trim();
    let id = idInput.value.trim();

    if (name === "" || id === "") {
        alert("Boi, lagyan mo muna ng Name at Student ID!");
        return;
    }

    // Check kung duplicate yung ID
    if (students.some(s => s.id === id)) {
        alert("May Student ID na na " + id + "!");
        return;
    }

    students.push({ name: name, id: id, scores: [] });
    saveStudents();
    showStudents();

    nameInput.value = "";
    idInput.value = "";
    nameInput.focus();
}

function showStudents() {
    let tableBody = document.getElementById("studentTableBody");
    let search = document.getElementById("searchInput").value.toLowerCase();
    if (!tableBody) return;

    tableBody.innerHTML = "";

    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(search) || s.id.toLowerCase().includes(search)
    );

    filtered.forEach((student) => {
        let realIndex = students.indexOf(student);
        let avgNum = student.scores.length > 0
            ? (student.scores.reduce((a, b) => a + b, 0) / student.scores.length)
            : 0;
        let avg = student.scores.length > 0 ? avgNum.toFixed(2) : "No Exam Yet";

        let grade = "-";
        let remarks = "-";
        let remarksClass = "";
        if (student.scores.length > 0) {
            if (avgNum >= 90) { grade = "A"; remarks = "Passed"; remarksClass = "passed"; }
            else if (avgNum >= 75) { grade = "B"; remarks = "Passed"; remarksClass = "passed"; }
            else if (avgNum >= 60) { grade = "C"; remarks = "Passed"; remarksClass = "passed"; }
            else { grade = "F"; remarks = "Failed"; remarksClass = "failed"; }
        }

        let row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.scores.join(", ") || "-"}</td>
                <td>${avg}</td>
                <td>${grade}</td>
                <td class="${remarksClass}">${remarks}</td>
                <td>
                    <button onclick="addScore(${realIndex})">+ Score</button>
                    <button onclick="editStudent(${realIndex})">Edit</button>
                    <button onclick="deleteStudent(${realIndex})">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    updateDashboard();
}

function updateDashboard() {
    document.getElementById("totalStudents").textContent = students.length;

    let allScores = [];
    let passed = 0;
    let failed = 0;

    students.forEach(s => {
        if (s.scores.length > 0) {
            let avg = s.scores.reduce((a, b) => a + b, 0) / s.scores.length;
            allScores.push(avg);
            if (avg >= 60) passed++;
            else failed++;
        }
    });

    let classAvg = allScores.length > 0
        ? (allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(2)
        : 0;

    document.getElementById("classAverage").textContent = classAvg;
    document.getElementById("totalPassed").textContent = passed;
    document.getElementById("totalFailed").textContent = failed;
}

function addScore(index) {
    let score = prompt("Ilagay mo yung Exam Score ni " + students[index].name + ":");
    if (score === null || score === "") return;

    score = parseFloat(score);
    if (isNaN(score) || score < 0 || score > 100) {
        alert("Boi, 0 to 100 lang yung score!");
        return;
    }

    students[index].scores.push(score);
    saveStudents();
    showStudents();
}

function editStudent(index) {
    let newName = prompt("Bagong Name:", students[index].name);
    if (newName === null || newName.trim() === "") return;
    let newId = prompt("Bagong Student ID:", students[index].id);
    if (newId === null || newId.trim() === "") return;

    students[index].name = newName.trim();
    students[index].id = newId.trim();
    saveStudents();
    showStudents();
}

function deleteStudent(index) {
    if (confirm("Tanggalin mo ba si " + students[index].name + "?")) {
        students.splice(index, 1);
        saveStudents();
        showStudents();
    }
}

function clearAll() {
    if (confirm("Burahin mo ba LAHAT ng students?")) {
        students = [];
        saveStudents();
        showStudents();
    }
}

// Tawagin pag nag-load
showStudents();