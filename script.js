let students = [];

function addStudent() {
    let name = document.getElementById("studentName").value;
    if (name.trim() === "") {
        alert("Enter a valid name");
        return;
    }

    students.push({
        name: name,
        total: 0,
        present: 0
    });

    document.getElementById("studentName").value = "";
    saveData();
    renderTable();
}

function markPresent(index) {
    students[index].total++;
    students[index].present++;
    saveData();
    renderTable();
}

function markAbsent(index) {
    students[index].total++;
    saveData();
    renderTable();
}

function removeStudent(index) {
    students.splice(index, 1);
    saveData();
    renderTable();
}

function renderTable() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((s, index) => {
        let percent = s.total === 0 ? 0 : ((s.present / s.total) * 100).toFixed(1);

        table.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.total}</td>
                <td>${s.present}</td>
                <td>${percent}%</td>
                <td class="actions">
                    <button onclick="markPresent(${index})">Present</button>
                    <button onclick="markAbsent(${index})">Absent</button>
                    <button onclick="removeStudent(${index})" style="background:red;">Delete</button>
                </td>
            </tr>
        `;
    });
}

function saveData() {
    localStorage.setItem("attendanceData", JSON.stringify(students));
}

function loadData() {
    let data = localStorage.getItem("attendanceData");
    if (data) {
        students = JSON.parse(data);
        renderTable();
    }
}


loadData();
