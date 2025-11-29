// Load events on page load
document.addEventListener('DOMContentLoaded', () => {
    loadEvents();
});

// Load all events
function loadEvents() {
    try {
        const events = window.eventManager.getAllEvents();

        if (events && events.length > 0) {
            displayEvents(events);
        } else {
            document.getElementById('eventsContainer').innerHTML =
                '<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">No events available at the moment.</p>';
        }
    } catch (error) {
        console.error('Error loading events:', error);
        showAlert('Failed to load events. Please refresh the page.', 'error');
    }
}

// Display events in grid
function displayEvents(events) {
    const container = document.getElementById('eventsContainer');
    container.innerHTML = '';

    events.forEach(event => {
        const eventCard = createEventCard(event);
        container.appendChild(eventCard);
    });
}

// Create event card element
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';

    // Get registration count
    const registrations = window.eventManager.getEventRegistrations(event.id);
    const registrationCount = registrations.length;
    const spotsLeft = event.max_participants - registrationCount;

    card.innerHTML = `
        <img src="${event.image_url}" alt="${event.title}" class="event-image" onerror="this.src='https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'">
        <div class="event-content">
            <span class="event-category">${event.category}</span>
            <h3 class="event-title">${event.title}</h3>
            <p class="event-description">${event.description}</p>
            <div class="event-details">
                <div class="event-detail date">${formatDate(event.date)}</div>
                <div class="event-detail time">${event.time}</div>
                <div class="event-detail venue">${event.venue}</div>
                <div class="event-detail capacity">${spotsLeft} spots left</div>
            </div>
            <button class="btn" onclick="openRegistrationModal(${event.id}, '${event.title}')" ${spotsLeft <= 0 ? 'disabled' : ''}>
                ${spotsLeft <= 0 ? 'Event Full' : 'Register Now'}
            </button>
        </div>
    `;

    return card;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Open registration modal
function openRegistrationModal(eventId, eventTitle) {
    document.getElementById('eventId').value = eventId;
    document.getElementById('registrationModal').classList.add('active');
    document.getElementById('alertContainer').innerHTML = '';
    document.getElementById('registrationForm').reset();
}

// Close registration modal
function closeRegistrationModal() {
    document.getElementById('registrationModal').classList.remove('active');
}

// Handle registration form submission
document.getElementById('registrationForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
        event_id: parseInt(document.getElementById('eventId').value),
        student_name: document.getElementById('studentName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        department: document.getElementById('department').value,
        year: document.getElementById('year').value
    };

    try {
        window.eventManager.createRegistration(formData);
        showAlert('Registration successful! Check your email for confirmation.', 'success');
        setTimeout(() => {
            closeRegistrationModal();
            loadEvents(); // Reload events to update spots
        }, 2000);
    } catch (error) {
        showAlert(error.message || 'Registration failed. Please try again.', 'error');
    }
});

// Show alert message
function showAlert(message, type) {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alert);
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('registrationModal');
    if (event.target === modal) {
        closeRegistrationModal();
    }
}
