// Load data on page load
document.addEventListener('DOMContentLoaded', () => {
    loadStatistics();
    loadEvents();
    loadRegistrations();
});

// Load statistics
function loadStatistics() {
    try {
        const events = window.eventManager.getAllEvents();
        const registrations = window.eventManager.getAllRegistrations();

        const totalEvents = events.length;
        const totalRegistrations = registrations.length;

        // Count upcoming events
        const today = new Date().toISOString().split('T')[0];
        const upcomingEvents = events.filter(event => event.date >= today).length;

        document.getElementById('totalEvents').textContent = totalEvents;
        document.getElementById('totalRegistrations').textContent = totalRegistrations;
        document.getElementById('upcomingEvents').textContent = upcomingEvents;
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Load all events
function loadEvents() {
    try {
        const events = window.eventManager.getAllEvents();

        const tableBody = document.getElementById('eventsTableBody');
        tableBody.innerHTML = '';

        if (events && events.length > 0) {
            events.forEach(event => {
                const registrations = window.eventManager.getEventRegistrations(event.id);
                const regCount = registrations.length;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${event.title}</td>
                    <td>${formatDate(event.date)}</td>
                    <td>${event.venue}</td>
                    <td><span class="event-category">${event.category}</span></td>
                    <td>${regCount} / ${event.max_participants}</td>
                    <td class="action-buttons">
                        <button class="btn btn-small btn-outline" onclick="editEvent(${event.id})">Edit</button>
                        <button class="btn btn-small btn-secondary" onclick="deleteEvent(${event.id})">Delete</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        } else {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No events found</td></tr>';
        }
    } catch (error) {
        console.error('Error loading events:', error);
    }
}

// Load all registrations
function loadRegistrations() {
    try {
        const registrations = window.eventManager.getAllRegistrations();

        const tableBody = document.getElementById('registrationsTableBody');
        tableBody.innerHTML = '';

        if (registrations && registrations.length > 0) {
            registrations.slice(0, 20).forEach(reg => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${reg.student_name}</td>
                    <td>${reg.email}</td>
                    <td>${reg.event_title}</td>
                    <td>${reg.department}</td>
                    <td>${formatDateTime(reg.registration_date)}</td>
                    <td class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="deleteRegistration(${reg.id})">Delete</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        } else {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No registrations found</td></tr>';
        }
    } catch (error) {
        console.error('Error loading registrations:', error);
    }
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Format date and time
function formatDateTime(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return date.toLocaleDateString('en-US', options);
}

// Open event modal for creating
function openEventModal() {
    document.getElementById('modalTitle').textContent = 'Create New Event';
    document.getElementById('eventIdInput').value = '';
    document.getElementById('eventForm').reset();
    document.getElementById('eventModal').classList.add('active');
    document.getElementById('eventAlertContainer').innerHTML = '';
}

// Close event modal
function closeEventModal() {
    document.getElementById('eventModal').classList.remove('active');
}

// Edit event
function editEvent(eventId) {
    try {
        const event = window.eventManager.getEvent(eventId);

        document.getElementById('modalTitle').textContent = 'Edit Event';
        document.getElementById('eventIdInput').value = event.id;
        document.getElementById('eventTitle').value = event.title;
        document.getElementById('eventDescription').value = event.description;
        document.getElementById('eventDate').value = event.date;

        // Convert 12-hour time to 24-hour format for input
        const time24 = convertTo24Hour(event.time);
        document.getElementById('eventTime').value = time24;

        document.getElementById('eventVenue').value = event.venue;
        document.getElementById('eventCategory').value = event.category;
        document.getElementById('eventMaxParticipants').value = event.max_participants;
        document.getElementById('eventImageUrl').value = event.image_url || '';

        document.getElementById('eventModal').classList.add('active');
        document.getElementById('eventAlertContainer').innerHTML = '';
    } catch (error) {
        console.error('Error loading event:', error);
        alert('Failed to load event details');
    }
}

// Convert 12-hour time to 24-hour format
function convertTo24Hour(time12h) {
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');

    if (hours === '12') {
        hours = '00';
    }

    if (modifier === 'PM') {
        hours = parseInt(hours, 10) + 12;
    }

    return `${hours}:${minutes}`;
}

// Convert 24-hour time to 12-hour format
function convertTo12Hour(time24h) {
    const [hours, minutes] = time24h.split(':');
    const hour = parseInt(hours, 10);
    const modifier = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;

    return `${hour12.toString().padStart(2, '0')}:${minutes} ${modifier}`;
}

// Delete event
function deleteEvent(eventId) {
    if (!confirm('Are you sure you want to delete this event? All registrations will also be deleted.')) {
        return;
    }

    try {
        window.eventManager.deleteEvent(eventId);
        alert('Event deleted successfully');
        loadStatistics();
        loadEvents();
        loadRegistrations();
    } catch (error) {
        console.error('Error deleting event:', error);
        alert('An error occurred while deleting the event');
    }
}

// Delete registration
function deleteRegistration(regId) {
    if (!confirm('Are you sure you want to delete this registration?')) {
        return;
    }

    try {
        window.eventManager.deleteRegistration(regId);
        alert('Registration deleted successfully');
        loadStatistics();
        loadRegistrations();
    } catch (error) {
        console.error('Error deleting registration:', error);
        alert('An error occurred while deleting the registration');
    }
}

// Handle event form submission
document.getElementById('eventForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const eventId = document.getElementById('eventIdInput').value;
    const time24 = document.getElementById('eventTime').value;
    const time12 = convertTo12Hour(time24);

    const formData = {
        title: document.getElementById('eventTitle').value,
        description: document.getElementById('eventDescription').value,
        date: document.getElementById('eventDate').value,
        time: time12,
        venue: document.getElementById('eventVenue').value,
        category: document.getElementById('eventCategory').value,
        max_participants: parseInt(document.getElementById('eventMaxParticipants').value),
        image_url: document.getElementById('eventImageUrl').value || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
    };

    try {
        if (eventId) {
            // Update existing event
            window.eventManager.updateEvent(eventId, formData);
            showEventAlert('Event updated successfully!', 'success');
        } else {
            // Create new event
            window.eventManager.createEvent(formData);
            showEventAlert('Event created successfully!', 'success');
        }

        setTimeout(() => {
            closeEventModal();
            loadStatistics();
            loadEvents();
        }, 1500);
    } catch (error) {
        console.error('Error:', error);
        showEventAlert('Operation failed. Please try again.', 'error');
    }
});

// Show alert in event modal
function showEventAlert(message, type) {
    const alertContainer = document.getElementById('eventAlertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alert);
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('eventModal');
    if (event.target === modal) {
        closeEventModal();
    }
}
