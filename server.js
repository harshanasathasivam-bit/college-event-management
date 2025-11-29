const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// API Routes

// Get all events
app.get('/api/events', (req, res) => {
    db.all('SELECT * FROM events ORDER BY date ASC', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ events: rows });
    });
});

// Get single event
app.get('/api/events/:id', (req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM events WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Event not found' });
            return;
        }
        res.json({ event: row });
    });
});

// Get registrations for an event
app.get('/api/events/:id/registrations', (req, res) => {
    const { id } = req.params;
    db.all('SELECT * FROM registrations WHERE event_id = ?', [id], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ registrations: rows });
    });
});

// Create new event (admin)
app.post('/api/events', (req, res) => {
    const { title, description, date, time, venue, category, max_participants, image_url } = req.body;

    db.run(
        `INSERT INTO events (title, description, date, time, venue, category, max_participants, image_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [title, description, date, time, venue, category, max_participants, image_url],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ id: this.lastID, message: 'Event created successfully' });
        }
    );
});

// Update event (admin)
app.put('/api/events/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, date, time, venue, category, max_participants, image_url } = req.body;

    db.run(
        `UPDATE events 
         SET title = ?, description = ?, date = ?, time = ?, venue = ?, category = ?, max_participants = ?, image_url = ?
         WHERE id = ?`,
        [title, description, date, time, venue, category, max_participants, image_url, id],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ message: 'Event updated successfully' });
        }
    );
});

// Delete event (admin)
app.delete('/api/events/:id', (req, res) => {
    const { id } = req.params;

    db.run('DELETE FROM events WHERE id = ?', [id], function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Event deleted successfully' });
    });
});

// Register for event
app.post('/api/registrations', (req, res) => {
    const { event_id, student_name, email, phone, department, year } = req.body;

    // Check if event exists and has capacity
    db.get('SELECT * FROM events WHERE id = ?', [event_id], (err, event) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!event) {
            res.status(404).json({ error: 'Event not found' });
            return;
        }

        // Check current registrations
        db.get('SELECT COUNT(*) as count FROM registrations WHERE event_id = ?', [event_id], (err, result) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            if (result.count >= event.max_participants) {
                res.status(400).json({ error: 'Event is full' });
                return;
            }

            // Check if already registered
            db.get('SELECT * FROM registrations WHERE event_id = ? AND email = ?', [event_id, email], (err, existing) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                if (existing) {
                    res.status(400).json({ error: 'Already registered for this event' });
                    return;
                }

                // Register
                db.run(
                    `INSERT INTO registrations (event_id, student_name, email, phone, department, year)
                     VALUES (?, ?, ?, ?, ?, ?)`,
                    [event_id, student_name, email, phone, department, year],
                    function (err) {
                        if (err) {
                            res.status(500).json({ error: err.message });
                            return;
                        }
                        res.json({ id: this.lastID, message: 'Registration successful' });
                    }
                );
            });
        });
    });
});

// Get all registrations (admin)
app.get('/api/registrations', (req, res) => {
    db.all(`
        SELECT r.*, e.title as event_title, e.date as event_date
        FROM registrations r
        JOIN events e ON r.event_id = e.id
        ORDER BY r.registration_date DESC
    `, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ registrations: rows });
    });
});

// Delete registration (admin)
app.delete('/api/registrations/:id', (req, res) => {
    const { id } = req.params;

    db.run('DELETE FROM registrations WHERE id = ?', [id], function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Registration deleted successfully' });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
});
