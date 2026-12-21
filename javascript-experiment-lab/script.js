
// ==========================================
// STUDENT RECORD EXPLORER
// ==========================================

// 1. Sample Student Records
const students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Kumar", subject: "Chemistry", mark: 88 }
];


// 2. Grade Calculation
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs Practice";
}


// 3. Display Student Records
function displayStudents(records = students) {

    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    if (records.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6">No student records found.</td>
            </tr>
        `;
        updateSummary();
        return;
    }

    records.forEach(student => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const subjectCell = document.createElement("td");
        subjectCell.textContent = student.subject;

        const markCell = document.createElement("td");
        markCell.textContent = student.mark;

        // Colour-coded Grade Badge
        const gradeCell = document.createElement("td");
        const grade = getGrade(student.mark);

        const gradeBadge = document.createElement("span");
        gradeBadge.className =
            "grade-badge grade-" + grade.replace(/\s+/g, "-").toLowerCase();

        gradeBadge.textContent = grade;
        gradeCell.appendChild(gradeBadge);

        // Delete Button
        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {

            const confirmDelete = confirm(
                `Are you sure you want to delete ${student.name}?`
            );

            if (confirmDelete) {
                const index = students.findIndex(
                    item => item.id === student.id
                );

                if (index !== -1) {
                    students.splice(index, 1);
                }

                displayStudents();
                showMessage("Student deleted successfully!");
            }
        });

        actionCell.appendChild(deleteButton);

        row.append(
            idCell,
            nameCell,
            subjectCell,
            markCell,
            gradeCell,
            actionCell
        );

        table.appendChild(row);
    });

    updateSummary();
}


// 4. Update Summary Statistics
function updateSummary() {

    const total = students.length;

    const totalElement = document.getElementById("totalStudents");
    const averageElement = document.getElementById("averageMark");
    const highestElement = document.getElementById("highestMark");

    totalElement.textContent = total;

    if (total === 0) {
        averageElement.textContent = "0";
        highestElement.textContent = "0";
        return;
    }

    const totalMarks = students.reduce(
        (sum, student) => sum + student.mark, 0
    );

    const average = totalMarks / total;

    const marks = students.map(student => student.mark);
    const highest = Math.max(...marks);

    averageElement.textContent = average.toFixed(2);
    highestElement.textContent = highest;
}


// 5. Show Messages
function showMessage(message) {

    const messageElement = document.getElementById("message");

    messageElement.textContent = message;

    setTimeout(() => {
        messageElement.textContent = "";
    }, 3000);
}


// 6. Add New Student
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value.trim();
    const mark = Number(document.getElementById("studentMark").value);

    if (!name || !subject || !Number.isFinite(mark) || mark < 0 || mark > 100) {
        showMessage("Please enter valid student details and marks between 0 and 100.");
        return;
    }

    const newId = students.length === 0
        ? 1
        : Math.max(...students.map(student => student.id)) + 1;

    const newStudent = {
        id: newId,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    displayStudents();

    this.reset();

    showMessage("Student added successfully!");
});


// 7. Search Student Records
document.getElementById("searchInput").addEventListener("input", function() {

    const searchText = this.value.trim().toLowerCase();

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchText) ||
            student.subject.toLowerCase().includes(searchText) ||
            getGrade(student.mark).toLowerCase().includes(searchText)
        );
    });

    displayStudents(filteredStudents);
});


// 8. Export Records as JSON
document.getElementById("exportBtn").addEventListener("click", function() {

    const jsonData = JSON.stringify(students, null, 4);

    const blob = new Blob([jsonData], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");
});


// 9. Import Records from JSON
document.getElementById("importFile").addEventListener("change", async function(event) {

    const file = event.target.files[0];

    if (!file) return;

    try {

        const fileText = await file.text();
        const importedStudents = JSON.parse(fileText);

        if (!Array.isArray(importedStudents)) {
            throw new Error("JSON file must contain an array.");
        }

        const validRecords = importedStudents.every(student => {

            return (
                student !== null &&
                typeof student === "object" &&
                Number.isSafeInteger(student.id) &&
                student.id > 0 &&
                typeof student.name === "string" &&
                student.name.trim() !== "" &&
                typeof student.subject === "string" &&
                student.subject.trim() !== "" &&
                typeof student.mark === "number" &&
                Number.isFinite(student.mark) &&
                student.mark >= 0 &&
                student.mark <= 100
            );
        });

        if (!validRecords) {
            throw new Error("Invalid student records found in the file.");
        }

        const ids = importedStudents.map(student => student.id);

        if (new Set(ids).size !== ids.length) {
            throw new Error("Duplicate student IDs found.");
        }

        students.splice(0, students.length, ...importedStudents);

        displayStudents();

        showMessage("Student records imported successfully!");

    } catch (error) {

        showMessage("Import failed: " + error.message);

    } finally {

        event.target.value = "";
    }
});


// 10. Reset Sample Data
function resetSampleData() {

    const sampleStudents = [
        { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
        { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
        { id: 3, name: "Priya", subject: "Physics", mark: 76 },
        { id: 4, name: "Kumar", subject: "Chemistry", mark: 88 }
    ];

    students.splice(0, students.length, ...sampleStudents);

    document.getElementById("searchInput").value = "";

    displayStudents();

    showMessage("Sample records restored!");
}


// 11. Initial Display
displayStudents();
// Highlight the section currently in view

const sections = document.querySelectorAll(".content-panel");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            sections.forEach(section => {
                section.classList.remove("section-active");
            });

            entry.target.classList.add("section-active");
        }

    });

}, {
    threshold: 0.45
});

sections.forEach(section => {
    sectionObserver.observe(section);
});