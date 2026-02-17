// Get report container
const reportContainer = document.getElementById("reportContainer");

// Get stored data
const attendanceData = JSON.parse(localStorage.getItem("attendanceData")) || {};
const selectedDate = localStorage.getItem("selectedDate");

// If no date selected
if (!selectedDate) {
    reportContainer.innerHTML = "<p>Please select a date from Attendance page.</p>";
} 
// If no attendance for that date
else if (!attendanceData[selectedDate]) {
    reportContainer.innerHTML = `<p>No attendance data found for ${selectedDate}.</p>`;
} 
else {

    const dateData = attendanceData[selectedDate];

    // Loop through each showroom
    for (let showroom in dateData) {

        const section = document.createElement("div");
        section.classList.add("report-section");

        const employees = dateData[showroom];

        const present = [];
        const absent = [];
        const partial = [];

        // Separate employees by status
        employees.forEach(emp => {
            if (emp.status === "Present") {
                present.push(emp);
            } 
            else if (emp.status === "Absent") {
                absent.push(emp);
            } 
            else if (emp.status === "Partial") {
                partial.push(emp);
            }
        });

        // Generate UI
        section.innerHTML = `
            <h3>Showroom ${showroom}</h3>

            <p><strong>Present:</strong> 
            ${present.length > 0 
                ? present.map(e => 
                    `<span class="badge present">${e.name}</span>`
                  ).join(" ")
                : "None"}
            </p>

            <p><strong>Absent:</strong> 
            ${absent.length > 0 
                ? absent.map(e => 
                    `<span class="badge absent">${e.name}</span>`
                  ).join(" ")
                : "None"}
            </p>

            <p><strong>Partial:</strong> 
            ${partial.length > 0 
                ? partial.map(e => 
                    `<span class="badge partial">
                        ${e.name}${e.comment ? " (" + e.comment + ")" : ""}
                     </span>`
                  ).join(" ")
                : "None"}
            </p>
        `;

        reportContainer.appendChild(section);
    }
}
