
// EventSphere - Registration Management
// Demo records only. Changes reset when the page is refreshed.

const registrations = [
    {
        id: "REG1001",
        name: "Aarav Sharma",
        email: "aarav.sharma@example.com",
        collegeId: "CERT2026001",
        department: "Computer Science",
        event: "Code & Conquer",
        date: "2026-11-20",
        status: "Confirmed"
    },
    {
        id: "REG1002",
        name: "Priya Verma",
        email: "priya.verma@example.com",
        collegeId: "CERT2026002",
        department: "Information Technology",
        event: "Rhythm & Vibes",
        date: "2026-11-21",
        status: "Confirmed"
    },
    {
        id: "REG1003",
        name: "Rohan Gupta",
        email: "rohan.gupta@example.com",
        collegeId: "CERT2026003",
        department: "Computer Science",
        event: "AI Innovation Workshop",
        date: "2026-11-22",
        status: "Pending"
    },
    {
        id: "REG1004",
        name: "Ananya Singh",
        email: "ananya.singh@example.com",
        collegeId: "CERT2026004",
        department: "Electronics",
        event: "Future Minds",
        date: "2026-11-22",
        status: "Confirmed"
    },
    {
        id: "REG1005",
        name: "Kabir Mehta",
        email: "kabir.mehta@example.com",
        collegeId: "CERT2026005",
        department: "Mechanical Engineering",
        event: "Campus Sports League",
        date: "2026-11-23",
        status: "Cancelled"
    },
    {
        id: "REG1006",
        name: "Meera Joshi",
        email: "meera.joshi@example.com",
        collegeId: "CERT2026006",
        department: "Computer Science",
        event: "Designathon 2026",
        date: "2026-11-24",
        status: "Pending"
    },
    {
        id: "REG1007",
        name: "Dev Malhotra",
        email: "dev.malhotra@example.com",
        collegeId: "CERT2026007",
        department: "Information Technology",
        event: "Campus Hackathon",
        date: "2026-11-25",
        status: "Confirmed"
    },
    {
        id: "REG1008",
        name: "Ishita Kapoor",
        email: "ishita.kapoor@example.com",
        collegeId: "CERT2026008",
        department: "Computer Science",
        event: "Code & Conquer",
        date: "2026-11-26",
        status: "Pending"
    }
];

const tableBody = document.getElementById("registrationsTableBody");
const searchInput = document.getElementById("searchInput");
const eventFilter = document.getElementById("eventFilter");
const statusFilter = document.getElementById("statusFilter");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const detailsModal = document.getElementById("detailsModal");

// Safely display text in HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Format dates
function formatDate(dateString) {
    if (!dateString) return "—";

    return new Date(dateString + "T00:00:00").toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

// Fill event filter using available registration records
function populateEventFilter() {
    const eventNames = [...new Set(registrations.map(item => item.event))].sort();

    eventFilter.innerHTML = '<option value="all">All Events</option>';

    eventNames.forEach(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        eventFilter.appendChild(option);
    });
}

// Update summary cards
function updateSummary() {
    const confirmed = registrations.filter(item => item.status === "Confirmed").length;
    const pending = registrations.filter(item => item.status === "Pending").length;
    const cancelled = registrations.filter(item => item.status === "Cancelled").length;

    document.getElementById("totalRegistrations").textContent = registrations.length;
    document.getElementById("confirmedRegistrations").textContent = confirmed;
    document.getElementById("pendingRegistrations").textContent = pending;
    document.getElementById("cancelledRegistrations").textContent = cancelled;
}

// Render registration table
function renderRegistrations() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedEvent = eventFilter.value;
    const selectedStatus = statusFilter.value;

    const filteredRegistrations = registrations.filter(item => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm) ||
            item.email.toLowerCase().includes(searchTerm) ||
            item.event.toLowerCase().includes(searchTerm) ||
            item.collegeId.toLowerCase().includes(searchTerm);

        const matchesEvent =
            selectedEvent === "all" || item.event === selectedEvent;

        const matchesStatus =
            selectedStatus === "all" || item.status === selectedStatus;

        return matchesSearch && matchesEvent && matchesStatus;
    });

    tableBody.innerHTML = filteredRegistrations.map(item => {
        const statusClass = item.status.toLowerCase();

        return `
            <tr>
                <td>
                    <div class="student-cell">
                        <div class="student-avatar">
                            ${escapeHTML(item.name.charAt(0).toUpperCase())}
                        </div>
                        <div>
                            <div class="student-name">${escapeHTML(item.name)}</div>
                            <div class="student-email">${escapeHTML(item.email)}</div>
                        </div>
                    </div>
                </td>

                <td>${escapeHTML(item.collegeId)}</td>

                <td>
                    <span class="event-cell">${escapeHTML(item.event)}</span>
                </td>

                <td>${formatDate(item.date)}</td>

                <td>
                    <select
                        class="status-select ${statusClass}"
                        data-action="status"
                        data-id="${escapeHTML(item.id)}"
                        aria-label="Change status for ${escapeHTML(item.name)}"
                    >
                        <option value="Confirmed" ${item.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
                        <option value="Pending" ${item.status === "Pending" ? "selected" : ""}>Pending</option>
                        <option value="Cancelled" ${item.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                    </select>
                </td>

                <td>
                    <div class="action-group">
                        <button class="action-btn view" data-action="view" data-id="${escapeHTML(item.id)}">View</button>
                        <button class="action-btn delete" data-action="delete" data-id="${escapeHTML(item.id)}">Delete</button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");

    emptyState.hidden = filteredRegistrations.length !== 0;

    resultCount.textContent =
        `Showing ${filteredRegistrations.length} of ${registrations.length} registrations`;

    updateSummary();
}

// Open student details modal
function openDetails(item) {
    document.getElementById("detailAvatar").textContent =
        item.name.charAt(0).toUpperCase();

    document.getElementById("detailName").textContent = item.name;
    document.getElementById("detailEmail").textContent = item.email;
    document.getElementById("detailCollegeId").textContent = item.collegeId;
    document.getElementById("detailDepartment").textContent = item.department;
    document.getElementById("detailEvent").textContent = item.event;
    document.getElementById("detailDate").textContent = formatDate(item.date);
    document.getElementById("detailId").textContent = item.id;
    document.getElementById("detailStatus").textContent = item.status;

    detailsModal.classList.add("show");
}

// Close details modal
function closeDetails() {
    detailsModal.classList.remove("show");
}

document.getElementById("closeModal").addEventListener("click", closeDetails);
document.getElementById("closeDetailsBtn").addEventListener("click", closeDetails);

detailsModal.addEventListener("click", event => {
    if (event.target === detailsModal) {
        closeDetails();
    }
});

// Search and filters
searchInput.addEventListener("input", renderRegistrations);
eventFilter.addEventListener("change", renderRegistrations);
statusFilter.addEventListener("change", renderRegistrations);

// Handle table actions
tableBody.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const registrationId = button.dataset.id;
    const action = button.dataset.action;

    const selectedRegistration = registrations.find(
        item => item.id === registrationId
    );

    if (!selectedRegistration) return;

    if (action === "view") {
        openDetails(selectedRegistration);
    }

    if (action === "delete") {
        const confirmed = confirm(
            `Delete registration ${registrationId} for ${selectedRegistration.name}?`
        );

        if (confirmed) {
            const index = registrations.findIndex(
                item => item.id === registrationId
            );

            if (index !== -1) {
                registrations.splice(index, 1);
                populateEventFilter();
                renderRegistrations();
            }
        }
    }
});

// Update status
tableBody.addEventListener("change", event => {
    const select = event.target.closest('select[data-action="status"]');
    if (!select) return;

    const registration = registrations.find(
        item => item.id === select.dataset.id
    );

    if (!registration) return;

    registration.status = select.value;
    renderRegistrations();
});

// Protect CSV cells from spreadsheet formula injection
function csvSafe(value) {
    let text = String(value ?? "");

    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
}

// Export all current registrations as CSV
function exportCSV() {
    if (registrations.length === 0) {
        alert("There are no registrations to export.");
        return;
    }

    const headers = [
        "Registration ID",
        "Student Name",
        "Email",
        "College ID",
        "Department",
        "Event",
        "Registration Date",
        "Status"
    ];

    const rows = registrations.map(item => [
        item.id,
        item.name,
        item.email,
        item.collegeId,
        item.department,
        item.event,
        item.date,
        item.status
    ]);

    const csvContent = [
        headers.map(csvSafe).join(","),
        ...rows.map(row => row.map(csvSafe).join(","))
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "EventSphere-Registrations.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

document.getElementById("exportBtn").addEventListener("click", exportCSV);

// Mobile sidebar
document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});

// Initial page setup
populateEventFilter();
renderRegistrations();
