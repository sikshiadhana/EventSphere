
// =====================================
// EVENTSPHERE - STUDENT DASHBOARD
// Demo data until backend integration
// =====================================

const student = {
    name: "Shikshi Adhana",
    email: "student@example.com",
    collegeId: "CERT2026001",
    department: "Computer Science"
};

// Sample registrations
let registrations = [
    {
        id: 1,
        eventName: "Code & Conquer",
        date: "December 10, 2026",
        venue: "Computer Science Block",
        status: "Upcoming"
    },
    {
        id: 2,
        eventName: "AI Innovation Workshop",
        date: "December 17, 2026",
        venue: "Innovation Lab",
        status: "Upcoming"
    },
    {
        id: 3,
        eventName: "Tech Orientation",
        date: "October 10, 2026",
        venue: "Main Auditorium",
        status: "Completed"
    }
];

// Display student information
document.getElementById("welcomeName").textContent =
    student.name.split(" ")[0];

document.getElementById("topUserName").textContent =
    student.name;

document.getElementById("profileName").textContent =
    student.name;

document.getElementById("profileEmail").textContent =
    student.email;

document.getElementById("profileCollegeId").textContent =
    student.collegeId;

document.getElementById("profileDepartment").textContent =
    student.department;

// Get event icon
function getEventIcon(name) {
    const title = name.toLowerCase();

    if (title.includes("code") || title.includes("tech")) return "⌨";
    if (title.includes("ai")) return "✦";
    if (title.includes("sport")) return "⚽";
    if (title.includes("music")) return "♫";

    return "◇";
}

// Update dashboard statistics
function updateStatistics() {
    const upcoming = registrations.filter(
        item => item.status === "Upcoming"
    ).length;

    const completed = registrations.filter(
        item => item.status === "Completed"
    ).length;

    document.getElementById("totalRegistrations").textContent =
        String(registrations.length).padStart(2, "0");

    document.getElementById("upcomingEvents").textContent =
        String(upcoming).padStart(2, "0");

    document.getElementById("completedEvents").textContent =
        String(completed).padStart(2, "0");
}

// Display registrations
function displayRegistrations() {
    const registrationList =
        document.getElementById("registrationList");

    const emptyMessage =
        document.getElementById("noRegistrations");

    registrationList.innerHTML = "";

    if (registrations.length === 0) {
        emptyMessage.hidden = false;
        updateStatistics();
        return;
    }

    emptyMessage.hidden = true;

    registrations.forEach(registration => {
        const item = document.createElement("div");
        item.className = "registration-item";

        const isCompleted = registration.status === "Completed";

        item.innerHTML = `
            <div class="registration-info">
                <div class="registration-icon">
                    ${getEventIcon(registration.eventName)}
                </div>

                <div>
                    <h3>${registration.eventName}</h3>
                    <p>📅 ${registration.date} &nbsp; | &nbsp; 📍 ${registration.venue}</p>
                </div>
            </div>

            <div class="registration-actions">
                <span class="status-pill ${isCompleted ? "completed" : ""}">
                    ${registration.status}
                </span>

                ${isCompleted ? "" : `
                    <button class="cancel-btn" data-id="${registration.id}">
                        Cancel Registration
                    </button>
                `}
            </div>
        `;

        registrationList.appendChild(item);
    });

    updateStatistics();
}

// Cancel registration (demo only)
document.getElementById("registrationList")
    .addEventListener("click", function(event) {

        const button = event.target.closest(".cancel-btn");

        if (!button) return;

        const registrationId = Number(button.dataset.id);

        const confirmed = window.confirm(
            "Are you sure you want to cancel this registration?"
        );

        if (!confirmed) return;

        registrations = registrations.filter(
            item => item.id !== registrationId
        );

        displayRegistrations();

        alert("Demo registration cancelled successfully.");
    });

// Mobile sidebar
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

sidebarToggle.addEventListener("click", function() {
    sidebar.classList.toggle("open");
});

// Close sidebar when a navigation link is clicked
document.querySelectorAll(".sidebar .side-link").forEach(link => {
    link.addEventListener("click", function() {
        sidebar.classList.remove("open");
    });
});

// Current year
document.getElementById("currentYear").textContent =
    new Date().getFullYear();

// Initial dashboard
displayRegistrations();
