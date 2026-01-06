let students = JSON.parse(localStorage.getItem("students")) || [];

// Display students on page load
displayStudents();

function addStudent() {
    let student = {
        name: document.getElementById("name").value,
        class: document.getElementById("class").value,
        roll: document.getElementById("roll").value,
        age: document.getElementById("age").value,
        marks: parseInt(document.getElementById("marks").value)
    };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
    clearInputs();
}

function displayStudents() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    students.forEach(s => {
        let row = `
            <tr>
                <td>${s.name}</td>
                <td>${s.class}</td>
                <td>${s.roll}</td>
                <td>${s.age}</td>
                <td>${s.marks}</td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

function sortByMarks() {
    students.sort((a, b) => b.marks - a.marks);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

function clearInputs() {
    document.getElementById("name").value = "";
    document.getElementById("class").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("age").value = "";
    document.getElementById("marks").value = "";
}
