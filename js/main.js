// Main JavaScript for Student Portal & Event Browsing (events.html)

let currentCategory = 'All';
let currentSearchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // Initialize events catalog
    loadAndFilterEvents();

    // Setup Search Listener
    const searchInput = document.getElementById('eventSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value.toLowerCase().trim();
            loadAndFilterEvents();
        });
    }

    // Setup Category Pills Listener
    const categoryContainer = document.getElementById('categoryFilterContainer');
    if (categoryContainer) {
        categoryContainer.addEventListener('click', (e) => {
            const pill = e.target.closest('.category-pill');
            if (!pill) return;

            categoryContainer.querySelectorAll('.category-pill').forEach(btn => btn.classList.remove('active'));
            pill.classList.add('active');

            currentCategory = pill.getAttribute('data-category') || 'All';
            loadAndFilterEvents();
        });
    }

    // Check if user is already logged in and prefill registration modal
    prefillStudentInfo();

    // Check if coming from login with a pending registration
    const urlParams = new URLSearchParams(window.location.search);
    const openModalId = urlParams.get('openModal') || sessionStorage.getItem('pendingEventId');
    if (openModalId && window.eventManager && window.eventManager.getCurrentStudent()) {
        sessionStorage.removeItem('pendingEventId');
        sessionStorage.removeItem('pendingEventTitle');
        const ev = window.eventManager.getEvent(openModalId);
        if (ev) {
            setTimeout(() => {
                openRegistrationModal(ev.id, ev.title);
            }, 300);
        }
    }
});

// Load & Filter Events
function loadAndFilterEvents() {
    const container = document.getElementById('eventsContainer');
    if (!container || !window.eventManager) return;

    try {
        let events = window.eventManager.getAllEvents();

        // Apply Category Filter
        if (currentCategory !== 'All') {
            events = events.filter(e => e.category && e.category.toLowerCase() === currentCategory.toLowerCase());
        }

        // Apply Search Filter
        if (currentSearchQuery) {
            events = events.filter(e => 
                (e.title && e.title.toLowerCase().includes(currentSearchQuery)) ||
                (e.description && e.description.toLowerCase().includes(currentSearchQuery)) ||
                (e.venue && e.venue.toLowerCase().includes(currentSearchQuery)) ||
                (e.category && e.category.toLowerCase().includes(currentSearchQuery))
            );
        }

        if (events && events.length > 0) {
            container.innerHTML = events.map(event => createEventCardHTML(event)).join('');
        } else {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">🔍</span>
                    <h3>No Events Found</h3>
                    <p>We couldn't find any events matching your search or category criteria.</p>
                    <button class="btn btn-outline btn-small" onclick="resetFilters()">Reset All Filters</button>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading events:', error);
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-icon">⚠️</span>
                <h3>Failed to load events</h3>
                <p>Please refresh the page or check back later.</p>
            </div>
        `;
    }
}

// Reset search and filters
function resetFilters() {
    currentCategory = 'All';
    currentSearchQuery = '';

    const searchInput = document.getElementById('eventSearchInput');
    if (searchInput) searchInput.value = '';

    const categoryContainer = document.getElementById('categoryFilterContainer');
    if (categoryContainer) {
        categoryContainer.querySelectorAll('.category-pill').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-category') === 'All');
        });
    }

    loadAndFilterEvents();
}

// Generate Event Card HTML
function createEventCardHTML(event) {
    const registrations = window.eventManager.getEventRegistrations(event.id);
    const registrationCount = registrations.length;
    const spotsLeft = event.max_participants - registrationCount;
    const isFull = spotsLeft <= 0;

    return `
        <div class="event-card">
            <div class="event-image-wrapper">
                <img src="${event.image_url}" alt="${escapeHTML(event.title)}" class="event-image" onerror="this.src='https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'">
                <span class="event-badge-overlay">${escapeHTML(event.category)}</span>
            </div>
            <div class="event-content">
                <h3 class="event-title">${escapeHTML(event.title)}</h3>
                <p class="event-description">${escapeHTML(event.description)}</p>
                <div class="event-details">
                    <div class="event-detail">
                        <span class="event-detail-icon">📅</span>
                        <span>${formatDisplayDate(event.date)}</span>
                    </div>
                    <div class="event-detail">
                        <span class="event-detail-icon">🕐</span>
                        <span>${escapeHTML(event.time)}</span>
                    </div>
                    <div class="event-detail">
                        <span class="event-detail-icon">📍</span>
                        <span>${escapeHTML(event.venue)}</span>
                    </div>
                    <div class="event-detail">
                        <span class="event-detail-icon">👥</span>
                        <span class="capacity-pill ${isFull ? 'full' : spotsLeft < 20 ? 'low' : ''}">
                            ${isFull ? 'Event Full' : `${spotsLeft} spots available`}
                        </span>
                    </div>
                </div>
                <div class="event-card-actions">
                    <a href="event-details.html?id=${event.id}" class="btn btn-outline">View Details</a>
                    <button class="btn ${isFull ? 'btn-outline' : ''}" onclick="openRegistrationModal(${event.id}, '${escapeHTML(event.title)}')" ${isFull ? 'disabled' : ''}>
                        ${isFull ? 'Sold Out' : 'Register Now'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Helper to escape HTML characters safely
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// Prefill student details if logged in
function prefillStudentInfo() {
    if (!window.eventManager) return;
    const currentStudent = window.eventManager.getCurrentStudent();
    if (currentStudent) {
        const nameInput = document.getElementById('studentName');
        const emailInput = document.getElementById('email');
        const deptInput = document.getElementById('department');
        const yearInput = document.getElementById('year');
        const phoneInput = document.getElementById('phone');

        if (nameInput && !nameInput.value) nameInput.value = currentStudent.name || '';
        if (emailInput && !emailInput.value) emailInput.value = currentStudent.email || '';
        if (deptInput && currentStudent.department) deptInput.value = currentStudent.department;
        if (yearInput && currentStudent.year) yearInput.value = currentStudent.year;
        if (phoneInput && currentStudent.phone) phoneInput.value = currentStudent.phone;
    }
}

// Open registration modal (Requires Student Login)
function openRegistrationModal(eventId, eventTitle) {
    if (!window.eventManager) return;

    const currentStudent = window.eventManager.getCurrentStudent();
    if (!currentStudent) {
        sessionStorage.setItem('pendingEventId', eventId);
        sessionStorage.setItem('pendingEventTitle', eventTitle);
        window.location.href = `student-login.html?redirect=events.html&eventId=${eventId}`;
        return;
    }

    const modal = document.getElementById('registrationModal');
    if (!modal) return;

    document.getElementById('eventId').value = eventId;
    const titleEl = document.getElementById('modalEventTitle');
    if (titleEl) {
        titleEl.textContent = `Register for ${eventTitle}`;
    }

    const alertContainer = document.getElementById('alertContainer');
    if (alertContainer) alertContainer.innerHTML = '';

    prefillStudentInfo();
    modal.classList.add('active');
}

// Close registration modal
function closeRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    if (modal) modal.classList.remove('active');
}

// Close modal when clicking on backdrop
window.addEventListener('click', (event) => {
    const modal = document.getElementById('registrationModal');
    if (event.target === modal) {
        closeRegistrationModal();
    }
});

// Handle registration form submission (Strict Login Guard)
document.getElementById('registrationForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const currentStudent = window.eventManager ? window.eventManager.getCurrentStudent() : null;
    if (!currentStudent) {
        alert('You must be logged in as a student to register for events.');
        window.location.href = 'student-login.html';
        return;
    }

    const eventId = parseInt(document.getElementById('eventId').value);
    const studentName = document.getElementById('studentName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const department = document.getElementById('department').value;
    const year = document.getElementById('year').value;

    const formData = {
        event_id: eventId,
        student_name: studentName,
        email: email,
        phone: phone,
        department: department,
        year: year
    };

    try {
        window.eventManager.createRegistration(formData);
        showModalAlert('Registration successful! You are now enrolled for this event.', 'success');
        if (typeof showToast === 'function') {
            showToast('Registration confirmed successfully!', 'success');
        }

        setTimeout(() => {
            closeRegistrationModal();
            loadAndFilterEvents(); // Reload to update available spots count
        }, 1600);
    } catch (error) {
        showModalAlert(error.message || 'Registration failed. Please try again.', 'error');
    }
});

// Show alert inside modal
function showModalAlert(message, type) {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) return;
    alertContainer.innerHTML = `
        <div class="alert alert-${type}">
            <span>${type === 'success' ? '✓' : '✕'}</span>
            <span>${message}</span>
        </div>
    `;
}
