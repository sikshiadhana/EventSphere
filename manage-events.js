
// EventSphere - Manage Events
// Demo data only. Events reset when the page is refreshed.

const events = [
    {
        id: 1,
        title: "Code & Conquer",
        category: "Technical",
        date: "2026-12-10",
        venue: "Computer Lab",
        seats: 65,
        capacity: 100,
        description: "Showcase your coding skills and solve exciting programming challenges.",
        image: ""
    },
    {
        id: 2,
        title: "Rhythm & Vibes",
        category: "Cultural",
        date: "2026-12-12",
        venue: "College Auditorium",
        seats: 0,
        capacity: 150,
        description: "Celebrate music, dance and creativity at our campus cultural festival.",
        image: ""
    },
    {
        id: 3,
        title: "Future Minds",
        category: "Seminar",
        date: "2026-12-14",
        venue: "Seminar Hall",
        seats: 65,
        capacity: 100,
        description: "Learn about future technologies and career opportunities from experts.",
        image: ""
    },
    {
        id: 4,
        title: "AI Innovation Workshop",
        category: "Workshop",
        date: "2026-12-17",
        venue: "Innovation Centre",
        seats: 20,
        capacity: 50,
        description: "Explore artificial intelligence through practical activities and projects.",
        image: ""
    },
    {
        id: 5,
        title: "Campus Sports League",
        category: "Sports",
        date: "2026-12-19",
        venue: "College Sports Ground",
        seats: 50,
        capacity: 100,
        description: "Participate in exciting sports competitions and represent your department.",
        image: ""
    },
    {
        id: 6,
        title: "Designathon 2026",
        category: "Technical",
        date: "2026-12-21",
        venue: "Design Studio",
        seats: 9,
        capacity: 50,
        description: "Bring your creative ideas to life through a design challenge.",
        image: ""
    },
    {
        id: 7,
        title: "Campus Hackathon",
        category: "Competition",
        date: "2026-12-24",
        venue: "Innovation Lab",
        seats: 35,
        capacity: 50,
        description: "Build innovative solutions, collaborate with talented students, and compete to win exciting prizes.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85"
    }
];

const tableBody = document.getElementById("eventsTableBody");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");

const modal = document.getElementById("eventModal");
const eventForm = document.getElementById("eventForm");
const modalTitle = document.getElementById("modalTitle");
const formError = document.getElementById("formError");

let editingEventId = null;

// Format date for display
function formatDate(dateString) {
    if (!dateString) return "—";

    return new Date(dateString + "T00:00:00").toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

// Prevent event text from being treated as HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Update summary cards
function updateSummary() {
    const fullCount = events.filter(event => event.seats === 0).length;
    const availableCount = events.length - fullCount;

    document.getElementById("totalEvents").textContent = events.length;
    document.getElementById("availableEvents").textContent = availableCount;
    document.getElementById("fullEvents").textContent = fullCount;
}

// Render events table
function renderEvents() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredEvents = events.filter(event => {
        const matchesSearch =
            event.title.toLowerCase().includes(searchTerm) ||
            event.venue.toLowerCase().includes(searchTerm) ||
            event.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            event.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    tableBody.innerHTML = filteredEvents.map(event => {
        const status = event.seats === 0 ? "Full" : "Available";
        const statusClass = event.seats === 0 ? "full" : "available";

        return `
            <tr>
                <td>
                    <div class="event-name">${escapeHTML(event.title)}</div>
                    <div class="event-venue">${escapeHTML(event.venue)}</div>
                </td>
                <td>
                    <span class="category-tag">${escapeHTML(event.category)}</span>
                </td>
                <td>${formatDate(event.date)}</td>
                <td>${event.seats} / ${event.capacity}</td>
                <td>
                    <span class="status ${statusClass}">${status}</span>
                </td>
                <td>
                    <div class="action-group">
                        <button class="action-btn edit" data-action="edit" data-id="${event.id}">Edit</button>
                        <button class="action-btn delete" data-action="delete" data-id="${event.id}">Delete</button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");

    emptyState.hidden = filteredEvents.length !== 0;
    resultCount.textContent = `Showing ${filteredEvents.length} of ${events.length} events`;

    updateSummary();
}

// Open modal
function openModal(event = null) {
    eventForm.reset();
    formError.textContent = "";

    if (event) {
        editingEventId = event.id;
        modalTitle.textContent = "Edit Event";

        document.getElementById("eventTitle").value = event.title;
        document.getElementById("eventCategory").value = event.category;
        document.getElementById("eventDate").value = event.date;
        document.getElementById("eventVenue").value = event.venue;
        document.getElementById("eventCapacity").value = event.capacity;
        document.getElementById("eventSeats").value = event.seats;
        document.getElementById("eventImage").value = event.image || "";
        document.getElementById("eventDescription").value = event.description;
    } else {
        editingEventId = null;
        modalTitle.textContent = "Add New Event";
    }

    modal.classList.add("show");
}

// Close modal
function closeModal() {
    modal.classList.remove("show");
    eventForm.reset();
    formError.textContent = "";
    editingEventId = null;
}

// Add button
document.getElementById("addEventBtn").addEventListener("click", () => {
    openModal();
});

// Close buttons
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);

// Close when clicking outside modal
modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

// Search and filter
searchInput.addEventListener("input", renderEvents);
categoryFilter.addEventListener("change", renderEvents);

// Edit and delete actions
tableBody.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const eventId = Number(button.dataset.id);
    const action = button.dataset.action;

    const selectedEvent = events.find(item => item.id === eventId);
    if (!selectedEvent) return;

    if (action === "edit") {
        openModal(selectedEvent);
    }

    if (action === "delete") {
        const confirmed = confirm(
            `Are you sure you want to delete "${selectedEvent.title}"?`
        );

        if (confirmed) {
            const index = events.findIndex(item => item.id === eventId);

            if (index !== -1) {
                events.splice(index, 1);
                renderEvents();
            }
        }
    }
});

// Save new event or update existing event
eventForm.addEventListener("submit", event => {
    event.preventDefault();
    formError.textContent = "";

    const title = document.getElementById("eventTitle").value.trim();
    const category = document.getElementById("eventCategory").value;
    const date = document.getElementById("eventDate").value;
    const venue = document.getElementById("eventVenue").value.trim();
    const capacity = Number(document.getElementById("eventCapacity").value);
    const seats = Number(document.getElementById("eventSeats").value);
    const image = document.getElementById("eventImage").value.trim();
    const description = document.getElementById("eventDescription").value.trim();

    if (!title || !category || !date || !venue || !description) {
        formError.textContent = "Please complete all required fields.";
        return;
    }

    if (!Number.isInteger(capacity) || capacity < 1 || capacity > 10000) {
        formError.textContent = "Capacity must be a whole number between 1 and 10,000.";
        return;
    }

    if (!Number.isInteger(seats) || seats < 0 || seats > capacity) {
        formError.textContent = "Available seats must be between 0 and total capacity.";
        return;
    }

    const eventData = {
        title,
        category,
        date,
        venue,
        capacity,
        seats,
        image,
        description
    };

    if (editingEventId !== null) {
        const existingEvent = events.find(item => item.id === editingEventId);

        if (existingEvent) {
            Object.assign(existingEvent, eventData);
        }
    } else {
        const newId = events.length
            ? Math.max(...events.map(item => item.id)) + 1
            : 1;

        events.push({
            id: newId,
            ...eventData
        });
    }

    closeModal();
    renderEvents();
});

// Mobile sidebar
document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});

// Initial page render
renderEvents();
