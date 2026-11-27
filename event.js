
// =====================================
// EVENTSPHERE - EVENT EXPLORER
// Demo data until backend integration
// =====================================

const events = [
    {
        id: 1,
        title: "Code & Conquer",
        category: "Technical",
        date: "December 10, 2026",
        venue: "Computer Science Block",
        seats: 45,
        capacity: 100,
        description: "Put your programming skills to the test in an exciting coding competition. Solve problems, compete with talented developers, and win exciting prizes.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 2,
        title: "Rhythm & Vibes",
        category: "Cultural",
        date: "December 12, 2026",
        venue: "Main Auditorium",
        seats: 0,
        capacity: 150,
        description: "Celebrate music, dance, creativity, and campus culture in an unforgettable cultural experience.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 3,
        title: "Future Minds",
        category: "Seminar",
        date: "December 15, 2026",
        venue: "Seminar Hall",
        seats: 65,
        capacity: 100,
        description: "Listen to inspiring speakers, explore emerging technologies, and learn about the future of innovation and careers.",
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 4,
        title: "AI Innovation Workshop",
        category: "Workshop",
        date: "December 17, 2026",
        venue: "Innovation Lab",
        seats: 20,
        capacity: 50,
        description: "Explore artificial intelligence through practical activities, demonstrations, and collaborative problem-solving.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 5,
        title: "Campus Sports League",
        category: "Sports",
        date: "December 19, 2026",
        venue: "College Sports Ground",
        seats: 30,
        capacity: 80,
        description: "Bring your team spirit and compete in exciting campus sporting activities with fellow students.",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 6,
        title: "Designathon 2026",
        category: "Technical",
        date: "December 22, 2026",
        venue: "Design Studio",
        seats: 12,
        capacity: 40,
        description: "Turn creative ideas into meaningful designs. Collaborate, innovate, and present solutions to real-world challenges.",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=85"
    }
    {
    id: 7,
    title: "Campus Hackathon",
    category: "Competition",
    date: "December 24, 2026",
    venue: "Innovation Lab",
    seats: 35,
    capacity: 50,
    description: "Build innovative solutions, collaborate with talented students, and compete to win exciting prizes.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85"
    }
];

const eventsGrid = document.getElementById("eventsGrid");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const categoryFilters = document.getElementById("categoryFilters");
const availabilityFilter = document.getElementById("availabilityFilter");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

let selectedCategory = "All";

// Render event cards
function displayEvents(eventList) {
    eventsGrid.innerHTML = "";

    resultsCount.textContent =
        `${eventList.length} event${eventList.length !== 1 ? "s" : ""} found`;

    document.getElementById("totalEvents").textContent =
        String(events.length).padStart(2, "0");

    if (eventList.length === 0) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    eventList.forEach(event => {
        const isFull = event.seats === 0;

        const card = document.createElement("article");
        card.className = "event-card";

        card.innerHTML = `
            <div class="event-card-image"
                 style="background-image: url('${event.image}')">
                <span class="event-tag">${event.category}</span>
            </div>

            <div class="event-card-body">
                <div class="event-date">📅 ${event.date}</div>

                <h3>${event.title}</h3>

                <p class="event-card-description">
                    ${event.description}
                </p>

                <div class="event-meta">
                    <span>📍 ${event.venue}</span>
                    <span class="seat-status ${isFull ? "full" : ""}">
                        ${isFull ? "Fully Booked" : `${event.seats} seats left`}
                    </span>
                </div>

                <div class="event-card-actions">
                    <button class="details-btn" data-id="${event.id}">
                        View Details
                    </button>

                    <button class="register-btn"
                            data-id="${event.id}"
                            ${isFull ? "disabled" : ""}>
                        ${isFull ? "Unavailable" : "Register"}
                    </button>
                </div>
            </div>
        `;

        eventsGrid.appendChild(card);
    });
}

// Search and filter events
function filterEvents() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const availability = availabilityFilter.value;

    const filteredEvents = events.filter(event => {
        const matchesSearch =
            event.title.toLowerCase().includes(searchTerm) ||
            event.category.toLowerCase().includes(searchTerm) ||
            event.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;

        const isFull = event.seats === 0;

        const matchesAvailability =
            availability === "all" ||
            (availability === "available" && !isFull) ||
            (availability === "full" && isFull);

        return matchesSearch && matchesCategory && matchesAvailability;
    });

    displayEvents(filteredEvents);
}

// Category filter buttons
categoryFilters.addEventListener("click", function (e) {
    const button = e.target.closest(".filter-btn");

    if (!button) return;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    filterEvents();
});

// Search events
searchInput.addEventListener("input", filterEvents);
searchButton.addEventListener("click", filterEvents);
availabilityFilter.addEventListener("change", filterEvents);

// Reset filters
document.getElementById("resetFilters").addEventListener("click", function () {
    searchInput.value = "";
    availabilityFilter.value = "all";
    selectedCategory = "All";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.querySelector('[data-category="All"]').classList.add("active");

    filterEvents();
});

// Event details modal
const eventModal = document.getElementById("eventModal");

function openEventModal(eventId) {
    const event = events.find(item => item.id === Number(eventId));

    if (!event) return;

    document.getElementById("modalImage").style.backgroundImage =
        `url('${event.image}')`;

    document.getElementById("modalCategory").textContent = event.category;
    document.getElementById("modalTitle").textContent = event.title;
    document.getElementById("modalDescription").textContent = event.description;
    document.getElementById("modalDate").textContent = event.date;
    document.getElementById("modalVenue").textContent = event.venue;

    document.getElementById("modalSeats").textContent =
        event.seats === 0
            ? "Fully booked"
            : `${event.seats} seats available`;

    const registerLink = document.getElementById("modalRegister");

    registerLink.textContent =
        event.seats === 0 ? "Registration Full" : "Login to Register →";

    registerLink.href =
        event.seats === 0 ? "#" : "login.html";

    registerLink.style.pointerEvents =
        event.seats === 0 ? "none" : "auto";

    registerLink.style.opacity =
        event.seats === 0 ? "0.5" : "1";

    eventModal.classList.add("show");
    eventModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeEventModal() {
    eventModal.classList.remove("show");
    eventModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

// Event card buttons
eventsGrid.addEventListener("click", function (e) {
    const detailsButton = e.target.closest(".details-btn");
    const registerButton = e.target.closest(".register-btn");

    if (detailsButton) {
        openEventModal(detailsButton.dataset.id);
    }

    if (registerButton && !registerButton.disabled) {
        window.location.href = "login.html";
    }
});

// Close modal
document.getElementById("modalClose").addEventListener("click", closeEventModal);
document.getElementById("modalOverlay").addEventListener("click", closeEventModal);

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeEventModal();
});

// Read category from URL, e.g. events.html?category=Technical
const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get("category");

if (requestedCategory) {
    const matchingButton = [...document.querySelectorAll(".filter-btn")]
        .find(button =>
            button.dataset.category.toLowerCase() === requestedCategory.toLowerCase()
        );

    if (matchingButton) {
        document.querySelectorAll(".filter-btn").forEach(button => {
            button.classList.remove("active");
        });

        matchingButton.classList.add("active");
        selectedCategory = matchingButton.dataset.category;
    }
}

// Initial render
filterEvents();

// Footer year
document.getElementById("currentYear").textContent =
    new Date().getFullYear();
