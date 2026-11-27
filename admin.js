
// =====================================
// EVENTSPHERE - ADMIN DASHBOARD
// Demo data until backend integration
// =====================================

// Sample platform statistics
const adminStats = {
    totalEvents: 7,
    totalStudents: 248,
    totalRegistrations: 132,
    upcomingEvents: 6,
    completedEvents: 1,
    availableSeats: 267
};

// Sample recent registrations
const recentRegistrations = [
    {
        name: "Aarav Sharma",
        event: "Code & Conquer",
        date: "Nov 26, 2026",
        status: "Confirmed"
    },
    {
        name: "Priya Verma",
        event: "AI Innovation Workshop",
        date: "Nov 26, 2026",
        status: "Confirmed"
    },
    {
        name: "Rahul Singh",
        event: "Campus Hackathon",
        date: "Nov 25, 2026",
        status: "Confirmed"
    },
    {
        name: "Ananya Gupta",
        event: "Rhythm & Vibes",
        date: "Nov 25, 2026",
        status: "Pending"
    },
    {
        name: "Rohan Kumar",
        event: "Designathon 2026",
        date: "Nov 24, 2026",
        status: "Confirmed"
    }
];

// Sample event performance data
const eventPerformance = [
    {
        name: "Code & Conquer",
        category: "Technical",
        registered: 55,
        capacity: 100
    },
    {
        name: "Rhythm & Vibes",
        category: "Cultural",
        registered: 150,
        capacity: 150
    },
    {
        name: "Future Minds",
        category: "Seminar",
        registered: 35,
        capacity: 100
    },
    {
        name: "AI Innovation Workshop",
        category: "Workshop",
        registered: 30,
        capacity: 50
    },
    {
        name: "Campus Hackathon",
        category: "Competition",
        registered: 15,
        capacity: 50
    }
];

// Display statistics
function displayAdminStats() {
    document.getElementById("adminTotalEvents").textContent =
        String(adminStats.totalEvents).padStart(2, "0");

    document.getElementById("adminTotalStudents").textContent =
        adminStats.totalStudents;

    document.getElementById("adminTotalRegistrations").textContent =
        adminStats.totalRegistrations;

    document.getElementById("adminUpcoming").textContent =
        String(adminStats.upcomingEvents).padStart(2, "0");

    document.getElementById("adminCompleted").textContent =
        String(adminStats.completedEvents).padStart(2, "0");

    document.getElementById("adminAvailableSeats").textContent =
        adminStats.availableSeats;
}

// Display recent registrations
function displayRecentRegistrations() {
    const tableBody = document.getElementById("recentRegistrations");

    tableBody.innerHTML = "";

    recentRegistrations.forEach(registration => {
        const initials = registration.name
            .split(" ")
            .map(word => word[0])
            .join("");

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <div class="student-cell">
                    <div class="student-initial">${initials}</div>
                    <strong>${registration.name}</strong>
                </div>
            </td>

            <td>${registration.event}</td>
            <td>${registration.date}</td>

            <td>
                <span class="table-status ${registration.status === "Pending" ? "pending" : ""}">
                    ${registration.status}
                </span>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

// Display event performance
function displayEventPerformance() {
    const container = document.getElementById("eventOverviewList");

    container.innerHTML = "";

    eventPerformance.forEach(event => {
        const percentage = Math.min(
            (event.registered / event.capacity) * 100,
            100
        );

        const item = document.createElement("div");
        item.className = "overview-item";

        item.innerHTML = `
            <div class="overview-name">
                <strong>${event.name}</strong>
                <span>${event.category}</span>
            </div>

            <div class="progress-track">
                <div class="progress-fill" style="width: ${percentage}%"></div>
            </div>

            <div class="overview-count">
                ${event.registered}/${event.capacity}
            </div>
        `;

        container.appendChild(item);
    });
}

// Mobile sidebar
const adminSidebar = document.getElementById("adminSidebar");
const adminSidebarToggle = document.getElementById("adminSidebarToggle");

adminSidebarToggle.addEventListener("click", function() {
    adminSidebar.classList.toggle("open");
});

// Close sidebar when a link is clicked
document.querySelectorAll(".sidebar .side-link").forEach(link => {
    link.addEventListener("click", function() {
        adminSidebar.classList.remove("open");
    });
});

// Current year
document.getElementById("currentYear").textContent =
    new Date().getFullYear();

// Initialize dashboard
displayAdminStats();
displayRecentRegistrations();
displayEventPerformance();
