const showrooms = {
    A: ["Arun", "Vijay", "Karthik"],
    B: ["Rahul", "Sanjay", "Manoj"],
    C: ["Deepak", "Ajay", "Rohit"]
};

let attendanceData = JSON.parse(localStorage.getItem("attendanceData")) || {};

const showroomSelect = document.getElementById("showroomSelect");
const tableBody = document.getElementById("employeeTable");
const datePicker = document.getElementById("datePicker");

datePicker.valueAsDate = new Date();

showroomSelect.addEventListener("change", loadEmployees);

function loadEmployees() {
    const showroom = showroomSelect.value;
    tableBody.innerHTML = "";

    if (!showroom) return;

    showrooms[showroom].forEach((name, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${name}</td>
            <td>
                <select id="status-${index}">
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Partial">Partial</option>
                </select>
            </td>
            <td>
                <input type="text" id="comment-${index}" placeholder="Optional comment">
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function saveAttendance() {
    const date = datePicker.value;
    const showroom = showroomSelect.value;

    if (!date || !showroom) {
        alert("Select date and showroom");
        return;
    }

    if (!attendanceData[date]) attendanceData[date] = {};
    if (!attendanceData[date][showroom]) attendanceData[date][showroom] = [];

    attendanceData[date][showroom] = [];

    showrooms[showroom].forEach((name, index) => {
        const status = document.getElementById(`status-${index}`).value;
        const comment = document.getElementById(`comment-${index}`).value;

        attendanceData[date][showroom].push({
            name,
            status,
            comment
        });
    });

    localStorage.setItem("attendanceData", JSON.stringify(attendanceData));
    alert("Attendance Saved Successfully!");
}

function goToReport() {
    const date = datePicker.value;
    localStorage.setItem("selectedDate", date);
    window.location.href = "report.html";
}
