// Mock Data Manager for GitHub Pages Static Demo
// This replaces the backend API with localStorage-based data management

class EventManager {
    constructor() {
        this.initializeData();
    }

    initializeData() {
        // Check if data exists in localStorage
        if (!localStorage.getItem('events')) {
            // Initialize with sample events
            const sampleEvents = [
                {
                    id: 1,
                    title: 'Tech Fest 2024',
                    description: 'Annual technical festival featuring coding competitions, robotics, and tech talks',
                    date: '2024-12-15',
                    time: '09:00 AM',
                    venue: 'Main Auditorium',
                    category: 'Technical',
                    max_participants: 500,
                    image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
                },
                {
                    id: 2,
                    title: 'Cultural Night',
                    description: 'Celebrate diversity with music, dance, and cultural performances',
                    date: '2024-12-20',
                    time: '06:00 PM',
                    venue: 'Open Air Theatre',
                    category: 'Cultural',
                    max_participants: 1000,
                    image_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800'
                },
                {
                    id: 3,
                    title: 'Sports Day',
                    description: 'Inter-department sports competition including cricket, football, and athletics',
                    date: '2024-12-25',
                    time: '07:00 AM',
                    venue: 'Sports Complex',
                    category: 'Sports',
                    max_participants: 300,
                    image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800'
                },
                {
                    id: 4,
                    title: 'Hackathon 2024',
                    description: '24-hour coding marathon to build innovative solutions',
                    date: '2024-12-28',
                    time: '10:00 AM',
                    venue: 'Computer Lab',
                    category: 'Technical',
                    max_participants: 100,
                    image_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800'
                },
                {
                    id: 5,
                    title: 'Workshop on AI & ML',
                    description: 'Hands-on workshop covering fundamentals of Artificial Intelligence and Machine Learning',
                    date: '2025-01-05',
                    time: '02:00 PM',
                    venue: 'Seminar Hall',
                    category: 'Workshop',
                    max_participants: 150,
                    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800'
                }
            ];

            localStorage.setItem('events', JSON.stringify(sampleEvents));
            localStorage.setItem('registrations', JSON.stringify([]));
            localStorage.setItem('nextEventId', '6');
            localStorage.setItem('nextRegistrationId', '1');
        }
    }

    // Get all events
    getAllEvents() {
        return JSON.parse(localStorage.getItem('events') || '[]');
    }

    // Get single event
    getEvent(id) {
        const events = this.getAllEvents();
        return events.find(e => e.id === parseInt(id));
    }

    // Create event
    createEvent(eventData) {
        const events = this.getAllEvents();
        const nextId = parseInt(localStorage.getItem('nextEventId') || '1');

        const newEvent = {
            id: nextId,
            ...eventData,
            created_at: new Date().toISOString()
        };

        events.push(newEvent);
        localStorage.setItem('events', JSON.stringify(events));
        localStorage.setItem('nextEventId', (nextId + 1).toString());

        return newEvent;
    }

    // Update event
    updateEvent(id, eventData) {
        const events = this.getAllEvents();
        const index = events.findIndex(e => e.id === parseInt(id));

        if (index !== -1) {
            events[index] = { ...events[index], ...eventData };
            localStorage.setItem('events', JSON.stringify(events));
            return events[index];
        }
        return null;
    }

    // Delete event
    deleteEvent(id) {
        const events = this.getAllEvents();
        const filteredEvents = events.filter(e => e.id !== parseInt(id));
        localStorage.setItem('events', JSON.stringify(filteredEvents));

        // Also delete related registrations
        const registrations = this.getAllRegistrations();
        const filteredRegs = registrations.filter(r => r.event_id !== parseInt(id));
        localStorage.setItem('registrations', JSON.stringify(filteredRegs));

        return true;
    }

    // Get all registrations
    getAllRegistrations() {
        return JSON.parse(localStorage.getItem('registrations') || '[]');
    }

    // Get registrations for an event
    getEventRegistrations(eventId) {
        const registrations = this.getAllRegistrations();
        return registrations.filter(r => r.event_id === parseInt(eventId));
    }

    // Create registration
    createRegistration(regData) {
        const registrations = this.getAllRegistrations();
        const nextId = parseInt(localStorage.getItem('nextRegistrationId') || '1');

        // Check if already registered
        const existing = registrations.find(
            r => r.event_id === regData.event_id && r.email === regData.email
        );
        if (existing) {
            throw new Error('Already registered for this event');
        }

        // Check event capacity
        const event = this.getEvent(regData.event_id);
        const eventRegs = this.getEventRegistrations(regData.event_id);
        if (eventRegs.length >= event.max_participants) {
            throw new Error('Event is full');
        }

        const newRegistration = {
            id: nextId,
            ...regData,
            registration_date: new Date().toISOString(),
            event_title: event.title,
            event_date: event.date
        };

        registrations.push(newRegistration);
        localStorage.setItem('registrations', JSON.stringify(registrations));
        localStorage.setItem('nextRegistrationId', (nextId + 1).toString());

        return newRegistration;
    }

    // Delete registration
    deleteRegistration(id) {
        const registrations = this.getAllRegistrations();
        const filteredRegs = registrations.filter(r => r.id !== parseInt(id));
        localStorage.setItem('registrations', JSON.stringify(filteredRegs));
        return true;
    }
}

// Create global instance
window.eventManager = new EventManager();
