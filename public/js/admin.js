// Admin Dashboard JavaScript for CampusConnect

let selectedEventForParticipants = null;

document.addEventListener('DOMContentLoaded', () => {
    // Check Admin Authentication Guard
    if (window.eventManager) {
        const admin = window.eventManager.getCurrentAdmin();
        if (!admin) {
            window.location.href = 'admin-login.html';
            return;
        }
    }

    // Setup Mobile Navigation
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    updateAdminProfileUI();
    loadStatistics();
    loadEvents();
    loadRegistrations();

    // Event Search in Admin Panel
    const adminEventSearch = document.getElementById('adminEventSearch');
    if (adminEventSearch) {
        adminEventSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            filterAdminEvents(query);
        });
    }

    // Participant Search inside modal
    const participantSearch = document.getElementById('participantSearchInput');
    if (participantSearch) {
        participantSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            filterParticipantRows(query);
        });
    }
});

// Update Admin Profile in Dashboard Hero
function updateAdminProfileUI() {
    if (!window.eventManager) return;
    const admin = window.eventManager.getCurrentAdmin();
    if (!admin) return;

    const badgesContainer = document.querySelector('.user-badges');
    if (badgesContainer) {
        const designation = admin.designation || 'Faculty Administrator';
        const dept = admin.department ? ` • ${admin.department}` : '';
        badgesContainer.innerHTML = `
            <span class="user-badge" style="background: rgba(236, 72, 153, 0.15); border-color: rgba(236, 72, 153, 0.3); color: #f472b6;">
                ${escapeHTML(admin.name || 'Administrator')} (${escapeHTML(designation)})
            </span>
            <span class="user-badge">${escapeHTML(admin.email || 'admin@college.edu')}${escapeHTML(dept)}</span>
        `;
    }
}

// Load summary statistics
function loadStatistics() {
    try {
        const events = window.eventManager.getAllEvents();
        const registrations = window.eventManager.getAllRegistrations();
        const students = window.eventManager.getAllStudents();

        const totalEvents = events.length;
        const totalRegistrations = registrations.length;
        const totalStudents = students.length || totalRegistrations;

        const totalEventsEl = document.getElementById('totalEvents');
        const totalRegistrationsEl = document.getElementById('totalRegistrations');
        const totalStudentsEl = document.getElementById('totalStudents');

        if (totalEventsEl) totalEventsEl.textContent = totalEvents;
        if (totalRegistrationsEl) totalRegistrationsEl.textContent = totalRegistrations;
        if (totalStudentsEl) totalStudentsEl.textContent = totalStudents;
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Load events table
function loadEvents() {
    try {
        const events = window.eventManager.getAllEvents();
        const tableBody = document.getElementById('eventsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        if (events && events.length > 0) {
            events.forEach(event => {
                const registrations = window.eventManager.getEventRegistrations(event.id);
                const regCount = registrations.length;
                const isFull = regCount >= event.max_participants;

                const row = document.createElement('tr');
                row.className = 'admin-event-row';
                row.setAttribute('data-search', `${event.title} ${event.venue} ${event.category}`.toLowerCase());
                row.innerHTML = `
                    <td>
                        <strong style="color: var(--text-primary); font-size: 0.95rem;">${escapeHTML(event.title)}</strong>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">${event.time || ''}</div>
                    </td>
                    <td>${formatDisplayDate(event.date)}</td>
                    <td>${escapeHTML(event.venue)}</td>
                    <td><span class="category-pill" style="padding: 0.25rem 0.65rem; font-size: 0.75rem;">${escapeHTML(event.category)}</span></td>
                    <td>
                        <span style="font-weight: 600; color: ${isFull ? 'var(--danger)' : 'var(--accent)'};">
                            ${regCount} / ${event.max_participants}
                        </span>
                    </td>
                    <td class="action-buttons">
                        <button class="btn btn-small btn-accent" onclick="viewParticipants(${event.id})" title="View Registered Students">
                            👥 Participants (${regCount})
                        </button>
                        <button class="btn btn-small btn-outline" onclick="editEvent(${event.id})" title="Edit Event Details">
                            ✏️ Edit
                        </button>
                        <button class="btn btn-small btn-danger" onclick="deleteEvent(${event.id})" title="Delete Event">
                            🗑️ Delete
                        </button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        } else {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 2rem;">No events found in database.</td></tr>';
        }
    } catch (error) {
        console.error('Error loading events:', error);
    }
}

// Filter events in admin table
function filterAdminEvents(query) {
    const rows = document.querySelectorAll('.admin-event-row');
    rows.forEach(row => {
        const text = row.getAttribute('data-search') || '';
        row.style.display = text.includes(query) ? '' : 'none';
    });
}

// Load recent registrations table
function loadRegistrations() {
    try {
        const registrations = window.eventManager.getAllRegistrations();
        const tableBody = document.getElementById('registrationsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        if (registrations && registrations.length > 0) {
            registrations.slice(0, 25).forEach(reg => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td><strong>${escapeHTML(reg.student_name)}</strong></td>
                    <td>${escapeHTML(reg.email)}</td>
                    <td><span style="color: var(--primary-light);">${escapeHTML(reg.event_title)}</span></td>
                    <td>${escapeHTML(reg.department || 'General')} (${escapeHTML(reg.year || '1st Year')})</td>
                    <td>${formatDisplayDate(reg.registration_date)}</td>
                    <td class="action-buttons">
                        <button class="btn btn-small btn-danger" onclick="deleteRegistration(${reg.id})">
                            Remove
                        </button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        } else {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 2rem;">No registrations recorded yet.</td></tr>';
        }
    } catch (error) {
        console.error('Error loading registrations:', error);
    }
}

// Open modal to Create New Event
function openEventModal() {
    document.getElementById('modalTitle').textContent = 'Create New Event';
    document.getElementById('eventIdInput').value = '';
    document.getElementById('eventForm').reset();
    document.getElementById('eventAlertContainer').innerHTML = '';
    document.getElementById('eventModal').classList.add('active');
}

// Close event modal
function closeEventModal() {
    const modal = document.getElementById('eventModal');
    if (modal) modal.classList.remove('active');
}

// Edit existing event
function editEvent(eventId) {
    try {
        const event = window.eventManager.getEvent(eventId);
        if (!event) return;

        document.getElementById('modalTitle').textContent = 'Edit Event';
        document.getElementById('eventIdInput').value = event.id;
        document.getElementById('eventTitle').value = event.title;
        document.getElementById('eventDescription').value = event.description;
        document.getElementById('eventDate').value = event.date;
        document.getElementById('eventTime').value = event.time || '10:00 AM';
        document.getElementById('eventVenue').value = event.venue;
        document.getElementById('eventCategory').value = event.category;
        document.getElementById('eventMaxParticipants').value = event.max_participants;
        document.getElementById('eventImageUrl').value = event.image_url || '';
        document.getElementById('eventEligibility').value = event.eligibility || '';
        document.getElementById('eventRules').value = event.rules || '';
        document.getElementById('eventCoordinator').value = event.coordinator || '';

        document.getElementById('eventAlertContainer').innerHTML = '';
        document.getElementById('eventModal').classList.add('active');
    } catch (error) {
        console.error('Error loading event:', error);
        alert('Failed to load event details.');
    }
}

// Delete Event
function deleteEvent(eventId) {
    if (!confirm('Are you sure you want to delete this event? All associated registrations will also be removed.')) {
        return;
    }

    try {
        window.eventManager.deleteEvent(eventId);
        if (typeof showToast === 'function') {
            showToast('Event deleted successfully.', 'success');
        }
        loadStatistics();
        loadEvents();
        loadRegistrations();
    } catch (error) {
        console.error('Error deleting event:', error);
        alert('An error occurred while deleting the event.');
    }
}

// Delete Registration
function deleteRegistration(regId) {
    if (!confirm('Are you sure you want to remove this registration?')) {
        return;
    }

    try {
        window.eventManager.deleteRegistration(regId);
        if (typeof showToast === 'function') {
            showToast('Registration removed.', 'success');
        }
        loadStatistics();
        loadEvents();
        loadRegistrations();
        if (selectedEventForParticipants) {
            renderParticipantsTable(selectedEventForParticipants);
        }
    } catch (error) {
        console.error('Error deleting registration:', error);
    }
}

// View Participants Modal
function viewParticipants(eventId) {
    const event = window.eventManager.getEvent(eventId);
    if (!event) return;

    selectedEventForParticipants = event;
    document.getElementById('participantsModalTitle').textContent = `Participants: ${event.title}`;
    renderParticipantsTable(event);
    document.getElementById('participantsModal').classList.add('active');
}

function closeParticipantsModal() {
    const modal = document.getElementById('participantsModal');
    if (modal) modal.classList.remove('active');
    selectedEventForParticipants = null;
}

function renderParticipantsTable(event) {
    const registrations = window.eventManager.getEventRegistrations(event.id);
    const tableBody = document.getElementById('participantsModalTableBody');
    const countBadge = document.getElementById('participantsCountBadge');

    if (countBadge) {
        countBadge.textContent = `${registrations.length} / ${event.max_participants} Enrolled`;
    }

    if (!tableBody) return;
    tableBody.innerHTML = '';

    if (registrations.length > 0) {
        registrations.forEach((reg, index) => {
            const row = document.createElement('tr');
            row.className = 'participant-row';
            row.setAttribute('data-search', `${reg.student_name} ${reg.email} ${reg.department}`.toLowerCase());
            row.innerHTML = `
                <td>${index + 1}</td>
                <td><strong>${escapeHTML(reg.student_name)}</strong></td>
                <td>${escapeHTML(reg.email)}</td>
                <td>${escapeHTML(reg.phone || 'N/A')}</td>
                <td>${escapeHTML(reg.department)} (${escapeHTML(reg.year)})</td>
                <td>${formatDisplayDate(reg.registration_date)}</td>
                <td>
                    <button class="btn btn-small btn-danger" onclick="deleteRegistration(${reg.id})">
                        Remove
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } else {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">
                    No students have registered for this event yet.
                </td>
            </tr>
        `;
    }
}

function filterParticipantRows(query) {
    const rows = document.querySelectorAll('.participant-row');
    rows.forEach(row => {
        const text = row.getAttribute('data-search') || '';
        row.style.display = text.includes(query) ? '' : 'none';
    });
}

// Export Participants list as CSV
function exportParticipantsCSV() {
    if (!selectedEventForParticipants) return;
    const registrations = window.eventManager.getEventRegistrations(selectedEventForParticipants.id);

    if (registrations.length === 0) {
        alert('No participants to export for this event.');
        return;
    }

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Index,Student Name,Email,Phone,Department,Year,Registration Date\n';

    registrations.forEach((reg, index) => {
        const row = [
            index + 1,
            `"${reg.student_name}"`,
            `"${reg.email}"`,
            `"${reg.phone || ''}"`,
            `"${reg.department}"`,
            `"${reg.year}"`,
            `"${formatDisplayDate(reg.registration_date)}"`
        ].join(',');
        csvContent += row + '\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${selectedEventForParticipants.title.replace(/\s+/g, '_')}_Participants.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Handle Event Form Submission (Create or Update)
document.getElementById('eventForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const eventId = document.getElementById('eventIdInput').value;

    const formData = {
        title: document.getElementById('eventTitle').value.trim(),
        description: document.getElementById('eventDescription').value.trim(),
        date: document.getElementById('eventDate').value,
        time: document.getElementById('eventTime').value.trim(),
        venue: document.getElementById('eventVenue').value.trim(),
        category: document.getElementById('eventCategory').value,
        max_participants: parseInt(document.getElementById('eventMaxParticipants').value),
        image_url: document.getElementById('eventImageUrl').value.trim() || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
        eligibility: document.getElementById('eventEligibility').value.trim(),
        rules: document.getElementById('eventRules').value.trim(),
        coordinator: document.getElementById('eventCoordinator').value.trim()
    };

    try {
        if (eventId) {
            window.eventManager.updateEvent(eventId, formData);
            showEventAlert('Event updated successfully!', 'success');
        } else {
            window.eventManager.createEvent(formData);
            showEventAlert('Event created successfully!', 'success');
        }

        setTimeout(() => {
            closeEventModal();
            loadStatistics();
            loadEvents();
        }, 1200);
    } catch (error) {
        console.error('Error saving event:', error);
        showEventAlert(error.message || 'Operation failed. Please try again.', 'error');
    }
});

function showEventAlert(message, type) {
    const alertContainer = document.getElementById('eventAlertContainer');
    if (!alertContainer) return;
    alertContainer.innerHTML = `
        <div class="alert alert-${type}">
            <span>${type === 'success' ? '✓' : '✕'}</span>
            <span>${message}</span>
        </div>
    `;
}

function adminLogout() {
    if (window.eventManager) {
        window.eventManager.logoutAdmin();
    }
    window.location.href = 'admin-login.html';
}

function escapeHTML(str) {
    if (!str) return '';
    return str.toString().replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    const eventModal = document.getElementById('eventModal');
    const participantsModal = document.getElementById('participantsModal');
    if (event.target === eventModal) closeEventModal();
    if (event.target === participantsModal) closeParticipantsModal();
});
